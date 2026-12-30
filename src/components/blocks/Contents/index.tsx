import { useEffect, useLayoutEffect, useRef, type Ref } from 'react';
import { css } from '@styled-system/css';
import { Route, Routes, useLocation } from 'react-router';
import AudioDetail from '@/components/blocks/AudioDetail';
import Curation, { type CurationHandle, type CurationSnapshot } from '@/components/blocks/Curation';
import MusicLibraryButton from '@/components/composites/MusicLibraryButton';
import DotScrollbar from '@/components/parts/DotScrollbar';
import type { GridSize } from '@/components/parts/Grid';
import type { SearchField } from '@/hooks/useTrackSearch';

type Props = {
  curationRef: Ref<CurationHandle>;
  gridSize: GridSize;
  searchKeyword: string;
  searchFields: SearchField[];
};

const Contents = ({ curationRef, gridSize, searchKeyword, searchFields }: Props) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const curationSnapshotRef = useRef<CurationSnapshot>({ scrollTop: 0, rowHeight: null });
  const { pathname } = useLocation();

  const SCROLL_SPEED_DIVISOR = 3;

  useEffect(() => {
    const scrollElement = scrollRef.current;

    if (!scrollElement) return;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.deltaY === 0) return;

      event.preventDefault();

      const unit =
        event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? scrollElement.clientHeight : 1;
      scrollElement.scrollTop += (event.deltaY * unit) / SCROLL_SPEED_DIVISOR;
    };

    scrollElement.addEventListener('wheel', onWheel, { passive: false });
    return () => scrollElement.removeEventListener('wheel', onWheel);
  }, [scrollRef]);

  return (
    <div className={styles.root}>
      <div ref={scrollRef} className={styles.body}>
        <div ref={contentRef}>
          <Routes>
            <Route
              path='/'
              element={
                <Curation
                  ref={curationRef}
                  gridSize={gridSize}
                  scrollRef={scrollRef}
                  snapshotRef={curationSnapshotRef}
                  searchKeyword={searchKeyword}
                  searchFields={searchFields}
                />
              }
            />
            <Route path='/:cardIndex' element={<AudioDetail />} />
          </Routes>
        </div>
        <MusicLibraryButton />
      </div>
      <DotScrollbar scrollRef={scrollRef} contentRef={contentRef} />
    </div>
  );
};

const styles = {
  root: css({
    position: 'relative',
    height: 'full',
  }),
  body: css({
    paddingInline: 'inset.2xl',
    paddingBlock: 'inset.md',
    display: 'block',
    overflow: 'auto',
    height: 'full',
    scrollbarWidth: 'none',
    '&::-webkit-scrollbar': {
      display: 'none',
    },
  }),
};

export default Contents;
