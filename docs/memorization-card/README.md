# React.memo로 AudioCard를 메모이제이션해서 카드 n,000장의 리렌더링 비용 줄이기

- 카드는 context를 구독하지 않고, 부모(`Curation`)가 한 번 구독한 값을 props로 받는 구조로 변경
- props 참조를 안정적으로 유지(`isCurrent`는 boolean, `onPlay`/`onStop`은 `useCallback`) → `memo`로 감싸서 props가 바뀐 카드만 선택적으로 리렌더

## 최적화 상세

> [commit 4829d20c](https://github.com/Sessho-maru/react-audio/commit/4829d20cca1f0e9e41a60af6dfa1a2f5693c9553) 에서 진행된 최적화에 대해 설명합니다

### 최적화 전

- 카드마다 `usePlayer()`로 context를 구독 → 재생 상태가 바뀔 때마다 모든 카드가 리렌더
- 컨텍스트에서 가져온 재생/정지 상태를(`currentCue`, `isNowPlaying`)을 카드 안에서 사용

### 최적화 후

- context 구독은 `Curation` 한 곳, 카드는 참조가 고정된 props만 받음
- 재생/정지 상태를 변화시키는 코드를 프로바이더의 `play`/`stop`으로 이동
- `play`/`stop`의 참조를 `useCallback`으로 고정해서 `memo`의 얕은 비교가 통과되게 함

## 성능 비교

시나리오 - 1,940 곡의 음악을 앱에 올려 1,940 개의 카드가 있는 상태에서 PLAY/STOP 버튼으로 재생중인 곡을 변경

### 개발 빌드 (CPU 감속 없음)

#### 최적화 전

![최적화 전: Curation 아래 AudioCard 전체가 다시 렌더링됨 (Curation Duration 1.50s)](./before.png)

- `AudioCard` **1,940장 전부가 재렌더링** (`Curation` Duration 1.50s)
- 이 1.5초 가량의 렌더링이 처리되어 끝날 때까지 메인 스레드가 점유되어 화면이 멈춘 것 처럼 보임

#### 최적화 후

![최적화 후: Grid·Flex 아래 AudioCard 2장만 렌더링됨 (Curation Duration 161ms)](./after.png)

- **`isCurrent`가 바뀐 카드 2장(이전 곡, 새 곡)만 재렌더링**. 나머지 1,938장은 memo의 props 비교만 하고 건너뜀
- `Curation` Duration 161ms는 DOM에 엘리먼트 1,940개 생성 + memo 비교 비용 (프로덕션 빌드에서는 21ms)

#### 요약

|                               | 최적화 전         | 최적화 후                |
| ----------------------------- | ----------------- | ------------------------ |
| 리렌더된 `AudioCard`          | 1,940장           | 2장                      |
| `Curation` 렌더링에 걸린 시간 | 1.5s              | 161ms                    |
| 클릭 → 화면 반영까지          | 약 3초(2.9~3.3초) | 약 0.2~0.25초(200~250ms) |

### 프로덕션 빌드 (CPU 감속 없음)

#### 최적화 전

![최적화 전 (프로덕션): Event: click Task 약 310ms, Interactions에 Long interaction 경고](./before_prod.png)

- `Event: click` Task가 **약 310ms**. 압축된 React 내부 함수(`Zd`, `hl`, `Jc` …)가 같은 모양으로 빽빽하게 반복되는 부분이 카드 1,940장을 하나씩 렌더링하는 작업. 선택 구간(1.20~1.61s)의 Scripting이 300ms로 대부분을 차지
- Interactions 막대 뒷부분이 빨간 빗금(Long interaction 경고)이고, 클릭부터 화면 반영까지 **365.85ms**

#### 최적화 후

![최적화 후 (프로덕션): Event: click Task 약 21ms, 이후는 브라우저 그리기 작업](./after_prod.png)

- `Event: click` Task가 **약 21ms**로 줄어 Long interaction 경고가 사라짐. 클릭부터 화면 반영까지 **83.05ms**
- 이제는 JS보다 그 뒤의 Pre-paint(약 15ms), Hit test(약 10ms), Paint 같은 브라우저 작업이 더 큼. 이 구간은 최적화 전과 거의 같은 길이 → DOM 크기에 비례하는 비용이라 memo로는 줄지 않음

> 두 캡처 모두 React DevTools 확장 프로그램이 켜진 상태에서 녹화 (확장 프로그램 부담: 최적화 전 24.4ms, 최적화 후 8.4ms 포함)

#### 요약

|                                               | 최적화 전    | 최적화 후   | 효과                |
| --------------------------------------------- | ------------ | ----------- | ------------------- |
| **Interaction (합계)**                        | **365.85ms** | **83.05ms** | 약 77% 감소 (4.4배) |
| ├ Input delay                                 | 9ms          | 10ms        | 변화 없음           |
| ├ Processing duration (JS, React 렌더링)      | 304ms        | 21ms        | 약 93% 감소 (14배)  |
| └ Presentation delay (스타일·레이아웃·페인트) | 53ms         | 52ms        | 변화 없음           |

- 줄어든 것은 거의 전부 **Processing duration**(카드 1,940장 렌더링 → 2장). memo가 줄이는 것은 JS 렌더링 비용이기 때문.
- Google INP 기준(200ms 이하 "양호", 500ms 이하 "개선 필요")으로 **개선 필요 → 양호**.
- **Presentation delay는 그대로:** 렌더링되는 카드가 2장이어도 DOM에는 카드 1,940장이 모두 있어, 브라우저가 그리기 전 처리(Pre-paint, Hit test)가 DOM 크기에 비례해 남음 → **가상화**(화면에 보이는 카드만 DOM에 두기) 최적화로 줄이기 가능.

## 결론

카드처럼 앱 안에서 대량으로 반복 렌더링되는 컴포넌트는 다음 두 가지를 지키도록 설계한다.

**1. 자주 바뀌는 context를 컴포넌트 안에서 직접 구독하지 않는다**

- `React.memo`는 **props만 비교**한다. 컴포넌트 안에서 `useContext`(`usePlayer()`)를 호출하면 memo로 감싸도 context 값이 바뀔 때마다 다시 렌더링된다. context 구독은 memo를 우회한다.
- context는 일부 값만 골라 구독할 수 없어서, 카드와 무관한 값(`isNowPlaying`, `isRepeat`)이 바뀌어도 구독한 카드 전체가 다시 렌더링된다.
- 구독은 부모(`Curation`) 한 곳에서 하고, 부모가 **각 카드에 필요한 값만 계산해서** 내린다. 공유 상태(`currentCue`)를 통째로 넘기지 않고 `isCurrent: boolean`처럼 그 카드에 대한 결과만 넘기면, 값이 실제로 바뀐 카드만 다시 렌더링된다.
- context 자체가 문제인 것은 아니다. 거의 바뀌지 않는 값(테마, 언어 등)은 반복 컴포넌트에서 구독해도 괜찮다. 문제는 **대량 반복 × 자주 바뀌는 넓은 context**의 조합이다.

**2. props의 참조가 고정된 구조로 설계하고 `React.memo`로 감싼다**

- memo의 비교는 얕은 비교(참조 비교)라서 props가 하나라도 참조가 변하면 다시 렌더링된다.
  - 모든 prop가 원시값 또는 참조가 고정된 개체인지 주의한다
  - 콜백 함수는 `useCallback`으로 고정. 이때 **핸들러가 state를 읽지 않고 setter와 ref만 쓰게** 하면 의존성 배열이 비어 항상 같은 참조가 보장된다.

**이번 최적화에서 함께 얻은 교훈**

- **memo가 줄이는 것은 JS 렌더링 비용뿐이다.** Presentation delay(약 52ms)는 DOM 크기에 비례하므로, 카드의 수가 충분히 크다면 DOM가상화를 고려할 수 있다.
- **상태 관리 라이브러리 없이 해결했다.** Zustand 같은 selector 기반 store를 도입하지 않고, Provider 구조를 유지한 채 구독 위치와 props 설계만 바꿔 다시 렌더링되는 카드를 1,940장 → 2장으로 줄였다. 핵심은 도구가 아니라 **어떻게 사용하냐**였다.
