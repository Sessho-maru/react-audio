# 파일 로딩 · 썸네일 최적화: Web Worker 파싱과 앨범아트 썸네일로 메인 스레드와 이미지 디코드 부담 줄이기

<!-- TODO: 두 줄 요약 (작업 끝나고 확정) -->
- 음악 파일 파싱을 Web Worker로 옮기고 나눠서(배치) 메인 스레드에 전달 → 파싱 중에도 화면이 멈추지 않고, 파싱된 카드부터 바로 표시
- 원본 앨범아트 대신 표시 크기에 맞춘 썸네일을 만들어 사용 → 스크롤할 때의 이미지 디코드 비용과 메모리 사용량 감소

## 최적화 1 - 파일 로딩

> 커밋 [5d0386f5](https://github.com/Sessho-maru/react-audio/commit/5d0386f50d78b0c078afd470252fb81b047015b2), [2a930402](https://github.com/Sessho-maru/react-audio/commit/2a9304022ed6f8c50c1923e70b2db941d929d6ea) 에서 진행된 최적화에 대해 설명합니다

### 문제상황

- 파일을 추가하면 선택한 파일 전체를 메인 스레드에서 `parseBlob`으로 한꺼번에 파싱 (`Promise.all`)
- 파싱이 전부 끝난 뒤 state를 한 번 갱신 → 그때까지 카드가 하나도 표시되지 않고, 끝나는 순간 카드 1,940장이 한 번에 마운트됨
- **파싱하는 동안 메인 스레드가 점유되어 화면이 멈춘 것처럼 보이고, 클릭에도 반응하지 않음**

### 최적화 내용

<!-- TODO: 구현 후 작성 -->

*1단계 - 파싱을 Web Worker로 옮겨 메인스레드에 여유를 확보* [commit 5d0386f5](https://github.com/Sessho-maru/react-audio/commit/5d0386f50d78b0c078afd470252fb81b047015b2) **_실패_**

- `parseBlob`을 메인 스레드가 아닌 Worker 스레드(`metadataParser.worker.ts`)에서 실행
- 메인은 `parseFilesInWorker(files)`로 요청만 보내고 결과를 기다림. `postMessage`/`onmessage`를 Promise로 감싸서 기존 `await parseBlob` 자리에 그대로 사용
  - `requestId`로 요청과 응답을 짝지음 (파일을 연달아 추가해도 응답이 섞이지 않음)
  - `File`은 내용이 아니라 참조만 전달되므로 요청을 보내는 비용은 작음
- Worker는 전체 파일을 파싱한 뒤 결과를 **한 번에** `postMessage`로 전달
- **결과: 1,940곡에서 결과를 메인으로 보내지 못하고 실패**
  - Worker 안의 파싱은 끝까지 완료됐지만, `postMessage`에서 `DataCloneError: Data cannot be cloned, out of memory` 발생 → 카드가 하나도 추가되지 않음
  - 메인 스레드와 Worker는 JS heap을 공유하지 않아 `postMessage`는 structured clone으로 복사본을 만듦. 이때 결과 전체를 **하나의 버퍼로 직렬화**하는데, 이 버퍼를 확보하지 못함

  ![1단계: Worker 트랙에서 약 15초 파싱 후, 마지막 긴 작업(1,623.5ms)의 postMessage에서 DataCloneError (Performance 패널, 콘솔)](./parsing-webworker/step1_performance.png)

  - Performance 패널로 본 흐름
    - **약 4.5s–19.5s: Worker 트랙에서 1,940곡 `parseBlob`** (콘솔 로그 기준 14,422ms). 이 동안 Main 트랙은 거의 비어 있고 Screenshots도 계속 찍힘 → **파싱이 메인 스레드를 점유하지 않는다는 목표는 달성**. 화면이 빈 것은 멈춰서가 아니라 그릴 카드가 없어서
    - **약 19.6s–21.2s: Worker의 긴 작업 하나 (1,623.5ms)**. `self.onmessage`에서 `postMessage`를 호출해 결과를 직렬화하다 `DataCloneError`로 끝남
      - Bottom-up에서 `self.onmessage`의 self time이 1,422ms로 대부분. 이 함수에는 무거운 JS 코드가 없으므로 `postMessage` 안의 직렬화(브라우저 내부 작업) 시간이 이 프레임으로 잡힌 것으로 보임 (추정)
  <!-- TODO: Worker 파싱이 메인보다 느림 (녹화 없이 약 10.7초, 녹화 중 14.4초 / 최적화 전 메인 약 3.2초). 원인 확인 후 기록 -->

*2단계 - 결과를 나눠서 전달* [commit 2a930402](https://github.com/Sessho-maru/react-audio/commit/2a9304022ed6f8c50c1923e70b2db941d929d6ea)

- Worker가 파일을 **10개씩(`BATCH_SIZE`) 배치로 파싱**하고, 배치 하나가 끝날 때마다 바로 `postMessage`로 전달
  - 응답은 `type`으로 구분: `batch`(배치 결과) → … → `done`(전부 끝남), 예외가 나면 `error`
  - `postMessage` 한 번에 직렬화하는 양이 곡 10개 분량으로 작아져서 1단계의 `DataCloneError`가 사라짐
- 메인은 `parseFilesInWorker(files, onBatch)`로 요청하고, 배치가 도착할 때마다 `onBatch`에서 카드를 추가
  - `startTransition(() => setTracks((prev) => [...prev, ...added]))`: 카드 렌더링을 급하지 않은 업데이트로 표시 → 렌더링 도중에도 클릭·스크롤 같은 입력을 먼저 처리
  - `done`이 오면 Promise가 resolve, `error`가 오면 reject

<!-- TODO: 2단계 결과 (배치 크기 10, 프로덕션 빌드, 3회 중앙값): 첫 카드 표시까지 / 전체 카드 표시까지 / 가장 긴 프레임 / 로딩 중 카드 클릭 반응 -->
<!-- TODO: 캡처 ① 로딩 전체 (Main은 거의 비어 있고 Worker만 꽉 참, Screenshots에서 카드가 점점 늘어남) ② 배치 하나 도착 구간 확대 (onmessage Task → startTransition 렌더링 → 프레임 그려짐) -->

### 성능 비교

> **프로덕션 빌드** (`vite build` → `vite preview`), Chrome 시크릿 창, 실제 음악 파일 1,940곡 기준

#### 1,940곡의 음악 파일을 한 번에 앱에 추가 (CPU 감속 없음)

<!-- 지표: 첫 카드 표시까지 / 전체 카드 표시까지 / 가장 긴 프레임(화면 멈춤) -->

#### 최적화 전

![최적화 전: 파일 추가부터 첫 카드 표시까지 (Range 2.96s–8.38s) Performance 패널](./parsing-webworker/before_preformance.png)

[before_rec.webm](https://github.com/user-attachments/assets/927f3888-1a6e-43a6-9ed4-1980299998b1)

> 녹화본: 파일 선택 → 약 5.7초 동안 빈 화면 → 카드 1,940장이 한 번에 표시 (webm, 8초)

<!-- TODO: GitHub README는 레포 안 webm을 인라인 재생하지 않음. 웹 편집기에 mp4를 드래그해서 받은 user-attachments URL로 교체 -->

- 파일 선택(`<input>`에 FileList가 들어온 시점)부터 첫 카드가 화면에 그려질 때까지 **약 5.4초 동안 빈 화면** (Range 2.96s–8.38s, 5,412ms)
  - 녹화본에서도 파일 선택 창이 닫힌 뒤(0.7s) 카드가 나타날 때까지(6.37s) 약 5.7초 동안 화면에 아무것도 표시되지 않음
  - 이 구간의 메인 스레드: Scripting 3,095ms, System 1,760ms, Rendering 81ms, Painting 5ms
- 이 5.4초는 크게 두 덩어리로 나뉨 (시각은 플레임 차트에서 읽은 대략값)
  - **약 3.3s–6.5s (약 3.2초): 1,940곡 `parseBlob`**. 짧은 작업이 빈틈없이 이어지면서 메인 스레드를 계속 차지함. 결과는 `Promise.all`이 전부 끝날 때까지 화면에 반영되지 않음
  - **약 6.5s–7.65s (약 1.1초): 하나의 긴 작업**. `Function call` 약 1초와 Run microtasks로 이루어짐. 파싱이 끝난 뒤 `setTracks` 한 번으로 카드 1,940장을 렌더·커밋하는 구간으로 보임 (프로덕션 빌드라 함수 이름이 축약되어 있어 추정)
  - 그 뒤 앨범아트 `blob:` 요청(약 7.5s–8.2s)을 거쳐 약 8.3s에 첫 카드가 그려짐
- Frames 트랙의 프레임 길이는 2,249.1ms, 716.3ms, **2,865.5ms**. 각 프레임 동안 화면이 한 번도 갱신되지 않아 앱 반응이 보이지 않음

#### 최적화 후

![2단계: 로딩 전체의 Worker 트랙 (Range 3.21s–13.91s). 약 3.7s–13.2s 동안 배치 단위로 파싱](./parsing-webworker/step2_worker.png)

![2단계: 로딩 전체의 Main 트랙 (Range 3.21s–13.91s). 배치가 도착할 때마다 렌더링 작업이 반복됨](./parsing-webworker/step2_main.png)

[after_rec.webm](https://github.com/user-attachments/assets/90b928a9-3540-4d25-af75-97fa14b902eb)

> 녹화본: 파일 선택 직후부터 카드가 배치 단위로 늘어나고, 약 12초에 1,940장 모두 표시 (webm, 18초)

<!-- TODO: GitHub README는 레포 안 webm을 인라인 재생하지 않음. 웹 편집기에 mp4를 드래그해서 받은 user-attachments URL로 교체 -->

- **첫 카드가 0.8초 안에 표시됨** (최적화 전 약 5.4초)
  - 녹화본의 콘솔 로그(파일 선택 시점부터 0.8초마다 `<article>` 개수 출력) 기준, 첫 로그(0.8s)에 이미 130장
  - 이후 약 0.8–1.0초마다 100–180장씩 늘어남
  <!-- TODO: Performance 패널에서 첫 카드가 그려진 정확한 시각 확인 -->
- **전체 1,940장이 표시되기까지는 약 12초로 오히려 늘어남** (최적화 전 약 5.4초)
  - 콘솔 로그: 11.3s 1,920장 → 12.0s 1,940장
- **가장 긴 프레임은 533.1ms** (최적화 전 2,865.5ms)
  - Frames 트랙에서 300ms가 넘는 프레임(349.8ms, 449.8ms, 366.5ms, 533.1ms)은 로딩 후반(약 10s 이후)에만 나타남 → 카드가 많아질수록 배치 하나를 화면에 반영하는 비용이 커짐
- 로딩 구간(Range 3.21s–13.91s, 10,708ms)의 스레드별 작업
  - **Worker**: Scripting 3,705ms, System 2,345ms. 약 3.7s–13.2s 동안 10곡씩 파싱
  - **Main**: Scripting 5,668ms, System 2,276ms, Rendering 1,515ms, Painting 581ms → **합계 약 10.0초로 구간의 약 94%**
    - 파싱은 Worker로 옮겼지만, 메인 스레드는 배치가 도착할 때마다 카드를 렌더링하느라 계속 바쁨
    - Scripting만 봐도 최적화 전(3,095ms, 파싱 포함)보다 큼
- 첫 배치들이 도착하는 구간 확대 (약 3.64s–3.74s)

  ![2단계: 첫 배치 구간의 Worker 트랙 (Range 3.64s–3.72s). 짧은 parseBlob 작업이 반복되고, Thread pool에서 앨범아트 Image decode](./parsing-webworker/step2_first_batch_worker.png)

  ![2단계: 첫 배치 구간의 Main 트랙 (Range 3.66s–3.74s). 배치마다 Function call(렌더링) → Recalculate style → Layout → Paint](./parsing-webworker/step2_first_batch_main.png)

  - Worker: 배치 하나의 `parseBlob` 작업이 짧게 반복됨. 같은 시간에 Thread pool worker 1–4에서 `Image decode`가 실행되는데, 메인에 추가된 카드의 앨범아트를 디코드하는 작업
  - Main: 배치가 도착할 때마다 `Function call` 작업이 생기고, 이어서 Recalculate style → Layout → Paint. 프로덕션 빌드라 함수 이름이 축약되어 있지만 React의 렌더·커밋으로 보임 (추정)
  - 이 구간의 작업은 하나에 수십 ms 수준이라 화면이 계속 갱신됨 (Range 3.66s–3.74s 동안 Scripting 52ms, Rendering 6ms, Painting 2ms)
- **남은 문제**: 첫 카드는 빨라졌지만 전체 표시 시간과 메인 스레드 점유가 늘어남. 배치가 194번 도착할 때마다 카드 수에 비례하는 작업이 반복되기 때문으로 보임 (추정)
  - React: `Curation`이 늘어난 카드 목록 전체를 다시 `map`하고, 카드마다 이전 props와 비교. 기존 카드는 `memo`로 다시 그리지 않지만, 비교하는 수는 카드 수만큼 늘어남 (Scripting 5,668ms)
  - 브라우저: DOM이 계속 커져서, 카드가 추가될 때마다 그리드 전체의 스타일 계산·레이아웃·페인트를 다시 함 (Rendering 1,515ms, Painting 581ms)
  - **가상화로 해결**: 화면에 보이는 카드만 DOM에 두면, React가 비교하는 수와 브라우저가 계산하는 DOM 크기가 전체 카드 수가 아니라 화면에 보이는 수로 고정됨. 화면 밖에 추가되는 카드는 DOM에 생기지 않으므로 배치가 도착해도 할 일이 거의 없음
  <!-- TODO: 가상화 적용 후 같은 조건으로 측정해서 비교 (전체 표시까지 / Main 작업 합계 / 가장 긴 프레임) -->

#### 요약

|                            | 최적화 전          | 최적화 후 (Worker + 배치) | 효과 |
| -------------------------- | ------------------ | ------------------------- | ---- |
| 첫 카드 표시까지           | 약 5.4초 (5,412ms) | 0.8초 이내                | 약 85% 이상 단축 |
| 전체 카드 표시까지         | 약 5.4초 (5,412ms) | 약 12초                   | 약 2.2배 늘어남 |
| 가장 긴 프레임 (화면 멈춤) | 2,865.5ms          | 533.1ms                   | 약 81% 감소 |


## 최적화 2 - 앨범아트
> 커밋 [2a930402](https://github.com/Sessho-maru/react-audio/commit/2a9304022ed6f8c50c1923e70b2db941d929d6ea) 에서 진행된 최적화에 대해 설명합니다

### 최적화 전

- 파싱 결과에 포함된 원본 이미지 바이트(`picture.data`, 수 MB · 최대 3000px 정도)를 그대로 Blob URL로 만들어 `<img>`에 사용
- 화면에는 수백 px로 표시되지만 브라우저는 원본 해상도로 디코드하고, 스크롤로 카드가 화면에 다시 들어올 때마다 디코드를 반복
- 모든 곡의 원본 이미지 바이트를 메모리(JS heap)에 계속 보관

### 최적화 후

*원본 대신 표시 크기에 맞춘 썸네일 사용* <!-- TODO: [commit xxxxxxxx](https://github.com/Sessho-maru/react-audio/commit/...) -->

- 파싱이 끝난 곡마다 원본 앨범아트(`picture.data`)로 **썸네일을 한 번 만들어** 원본 대신 사용
  - `createImageBitmap`으로 원본 이미지를 디코드
  - 가운데를 정사각형으로 잘라 `OffscreenCanvas`에 **최대 700px**(`THUMBNAIL_SIZE`)로 줄여 그림 (`imageSmoothingQuality: 'high'`). 원본이 700px보다 작으면 원본 크기 그대로 사용
  - `convertToBlob`으로 JPEG(품질 0.85)로 인코딩
  - 다 쓴 `ImageBitmap`은 `close()`로 바로 해제
  - 썸네일을 만들지 못한 곡(이미지가 깨진 경우 등)은 앨범아트 없이 기본 아이콘으로 표시
  <!-- TODO: 700px로 정한 이유 (카드가 가장 크게 표시될 때의 크기 × devicePixelRatio 등) -->
- 썸네일을 만든 뒤에는 metadata에서 **원본 앨범아트를 지움**
  - `metadata.common.picture`를 삭제하고 `metadata.native`도 비움 (native 태그에도 같은 앨범아트가 들어 있음)
  - 원본 바이트를 더 이상 곡마다 들고 있지 않음
- 썸네일로 Blob URL을 **한 번만** 만들어 `Track.coverUrl`에 저장하고, `AlbumCover`는 `<img src={coverUrl}>`로 표시
  - 이전에는 `AlbumCover`가 마운트될 때마다 원본 바이트를 복사해 Blob을 만들고 Blob URL을 새로 만들었음
  - reset할 때 만들어 둔 Blob URL을 모두 `revokeObjectURL`로 해제


### 성능 비교

> **프로덕션 빌드** (`vite build` → `vite preview`), Chrome 시크릿 창, 실제 음악 파일 1,940곡 기준

#### 카드 1,940장이 있는 상태에서 아래로 5초 → 위로 5초 스크롤 (CPU 감속 없음)

#### 최적화 전

**시간비용**

![최적화 전: 스크롤 10초 동안 Thread pool worker 1에서 Rasterize paint 153.7ms(52.1%), Image decode 141.1ms(47.9%)](./scroll-decode/before-scroll-decode.png)

- 스크롤 10초 동안 **Image decode 합계 543ms** (Thread pool worker 1~5)
- 이미지 디코드는 메인 스레드가 아니라 **Thread pool worker(래스터 작업용 별도 스레드)**에서 처리됨. Bottom-up은 선택한 트랙만 보여 주므로 worker를 각각 선택해 `Image decode`를 더한 값을 합계로 기록
- 543ms는 "사용자가 기다린 시간"이 아니라 **디코드에 쓴 CPU 시간의 합** (여러 스레드가 동시에 처리). 10초 동안 평균적으로 CPU 코어 하나의 약 5%를 디코드에 사용한 셈

**메모리비용**

| 항목 | 값 |
|---|---|
| **JS heap** | **624MB** (Total JS heap size) |
| **탭 메모리 사용량** (Memory footprint) | **1,378,128K (약 1.3GB)** |
| 탭 GPU memory | 8,563K (약 8MB) |

![최적화 전: 브라우저 작업 관리자, React Audio 탭 Memory footprint 1,378,128K](./scroll-decode/memory-task-manager.png)

- JS heap(624MB)에는 각 곡 metadata 안의 **원본 앨범아트 바이트**(`picture.data`)가 포함됨
- 탭 전체(약 1.3GB)와 JS heap의 차이 약 0.7GB는 JS heap 밖의 메모리: `AlbumCover`가 원본을 복사해 만든 앨범아트 Blob, 화면에 그리려고 디코드한 이미지, DOM 등
- 탭의 GPU memory는 약 8MB로 작음 → 디코드된 이미지는 GPU 쪽이 아니라 탭 프로세스 메모리에 주로 잡혀 있는 것으로 보임 (추정)

#### 최적화 후

**시간비용**

![최적화 후: 스크롤 10초 동안 Thread pool worker 1에서 Rasterize paint 157.5ms(89.3%), Image decode 18.8ms(10.7%)](./scroll-decode/after-scroll-decode.png)

- 스크롤 10초 동안 **Image decode 합계 95ms** (Thread pool worker 1~7, 최적화 전 543ms → **약 83% 감소**)
- 최적화 전에는 worker 1 작업의 47.9%가 Image decode였지만, 최적화 후에는 10.7%. 래스터 스레드의 작업 대부분이 디코드가 아니라 일반적인 그리기(Rasterize paint)로 바뀜
- 카드가 화면에 다시 들어올 때마다 디코드하는 구조는 그대로지만, 디코드하는 이미지가 원본(최대 3000px 정도)에서 최대 700px 썸네일로 작아져서 한 번 디코드하는 비용이 거의 없어짐

**메모리비용**

| 항목 | 값 |
|---|---|
| **JS heap** | **130MB** (Main) + 1.6MB (Worker)|
| **탭 메모리 사용량** (Memory footprint) | **409,580K (약 400MB)** |
| 탭 GPU memory | 8,563K (약 8MB) |


![최적화 후: 브라우저 작업 관리자, React Audio 탭 Memory footprint 409,580K](./scroll-decode/after-memory-task-manager.png)

- **JS heap: 624MB → 약 132MB (약 79% 감소)**
  - 썸네일을 만든 뒤 원본 `picture.data`는 메인 스레드로 보내지 않고 썸네일만 보냄 → 메인 JS heap에 원본 앨범아트가 남지 않음
  - Worker 쪽 원본도 썸네일을 만든 뒤 참조가 끊겨 GC가 회수 (Worker heap 1.6MB)
- **탭 메모리 사용량: 약 1.3GB → 약 400MB (약 70% 감소)**
  - JS heap 밖에서도 줄어든 것: `AlbumCover`가 원본을 복사해 만들던 앨범아트 Blob이 없어지고 작은 썸네일 Blob만 남음. 화면에 그리려고 디코드한 이미지도 원본 해상도가 아니라 최대 700px 크기
- 탭 GPU memory는 최적화 전과 같은 약 8MB

#### 요약

|                                   | 최적화 전 | 최적화 후 | 효과 |
| --------------------------------- | --------- | --------- | ---- |
| Image decode 합계 (스크롤 10초)   | 543ms     | 95ms      | 약 83% 감소 |
| JS heap (1,940곡 추가 후)         | 624MB     | 약 132MB (Main 130MB + Worker 1.6MB) | 약 79% 감소 |
| 탭 메모리 사용량 (Memory footprint) | 약 1.3GB (1,378,128K) | 약 400MB (409,580K) | 약 70% 감소 |



## 결론

수백~수천 개의 파일을 읽어 화면에 보여 주는 기능은 다음 두 가지를 지키도록 설계한다.

**1. 메인 스레드를 오래 점유하는 작업은 Worker로 옮기고, 결과는 나눠서 받는다**

- 파싱처럼 DOM이 필요 없는 무거운 계산은 Worker로 옮긴다. 메인 스레드는 입력 처리와 화면 갱신을 위해 비워 둔다. (가장 긴 프레임 2,865.5ms → 533.1ms)
- Worker와 메인 스레드는 JS heap을 공유하지 않아서, 결과는 `postMessage`로 **복사**되어 전달된다. 결과를 한 번에 보내면 복사본도 한 번에 만들어야 하므로, 데이터가 크면 시간보다 메모리 한계에 먼저 부딪힌다. (1단계: 1,940곡에서 `DataCloneError`)
- 결과는 작은 배치로 나눠서 보낸다. 한 번에 복사하는 양이 작아지고, 도착한 배치부터 바로 화면에 보여 줄 수 있다. (첫 카드 약 5.4초 → 0.8초 이내)
- 단, 나눠서 받으면 화면에 반영하는 횟수가 늘어난다. 반영할 때마다 **목록 전체 크기에 비례하는 비용**이 들면 전체 시간은 오히려 늘어난다. (전체 표시 약 5.4초 → 약 12초, 로딩 중 메인 스레드 점유 약 94%) 배치 크기와 목록 렌더링 구조(가상화)를 함께 설계한다.

**2. 이미지는 표시 크기에 맞춰 준비한다**

- 브라우저는 작게 표시하는 이미지도 원본 해상도로 디코드하고, 스크롤로 화면에 다시 들어오면 다시 디코드할 수 있다. 원본을 그대로 쓰면 이 반복 디코드가 매번 원본 크기만큼 비싸진다.
- 표시 크기에 맞춘 썸네일을 **한 번 만들어 두고** 그것을 쓴다. 반복 디코드 자체는 남아도 한 번의 비용이 작아진다. (스크롤 10초 동안 Image decode 543ms → 95ms)
- 원본은 썸네일을 만든 뒤 바로 버린다. 원본을 어딘가에서 계속 참조하는 한 메모리는 줄지 않는다. (JS heap 624MB → 약 132MB, 탭 메모리 약 1.3GB → 약 400MB)
- Blob URL은 렌더링할 때마다 만들지 않고 한 번만 만든다. 필요 없어지면 `revokeObjectURL`로 해제한다.

**이번 최적화에서 함께 얻은 교훈**

- **무거운 작업을 옮기면, 메인 스레드에 남은 "결과를 받아 반영하는 작업"이 다음 병목이 된다.**
  - 1단계에서는 파싱을 Worker로 옮겼지만 결과를 보내는 단계에서 실패했고, 2단계에서는 첫 카드가 빨라졌지만 메인 스레드가 카드 렌더링으로 계속 바빴다.
  - 한 단계를 끝낼 때마다 같은 조건으로 측정했기 때문에 다음 병목을 찾을 수 있었다. 예상한 개선(메인 스레드가 비어 있음)과 실제 측정(메인 스레드 점유 약 94%)이 달랐던 것이 가장 큰 발견이었다.
- **스레드를 나누면 결과를 복사하는 비용이 새로 생긴다. 그래도 메인 스레드를 비우는 이득이 더 컸다.**
  - 복사 비용은 보내는 데이터 크기에 비례한다. 파싱 결과에 원본 앨범아트가 들어 있을 때가 가장 컸고, 썸네일을 적용한 뒤에는 원본을 보내지 않으므로 전송하는 데이터 자체가 작아졌다. 썸네일 크기를 더 줄이면 이 비용도 더 줄일 수 있다.
  - 화면이 2.8초 동안 멈추는 일(가장 긴 프레임 2,865.5ms)이 없어지고 첫 카드가 0.8초 안에 표시된 것에 비하면, 복사 비용은 감수할 만한 수준이었다.
- **검토했지만 고르지 않은 방법**
  - `loading='lazy'`: 처음 로딩을 늦출 뿐, 화면에 다시 들어올 때의 재디코드는 막지 못한다.
  - `decoding='async'`: 디코드를 비동기로 바꿀 뿐, 반복 디코드의 양은 그대로다.
<!-- TODO: 가상화 적용 후 측정값으로 단계별 기여도 추가 (Worker + 배치만 했을 때 / 가상화까지 했을 때) -->
