import { useEffect, useRef } from 'react';
import { css } from '@styled-system/css';
import { Route, Routes } from 'react-router';
import Curation from '@/components/blocks/Curation';
import MusicLibraryButton from '@/components/composites/MusicLibraryButton';
import type { GridSize } from '@/components/parts/Grid';

type Props = {
  gridSize: GridSize;
};

const Contents = ({ gridSize }: Props) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const SCROLL_SPEED_DIVISOR = 3;

  useEffect(() => {
    const scrollElement = scrollRef.current;

    if (!scrollElement) return;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.deltaY === 0) return;

      event.preventDefault();

      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? scrollElement.clientHeight : 1;
      scrollElement.scrollTop += (event.deltaY * unit) / SCROLL_SPEED_DIVISOR;
    };

    scrollElement.addEventListener('wheel', onWheel, { passive: false });
    return () => scrollElement.removeEventListener('wheel', onWheel);
  }, [scrollRef]);

  return (
    <div ref={scrollRef} className={styles.root}>
      <Routes>
        <Route path='/' element={<Curation gridSize={gridSize} scrollRef={scrollRef} />} />
      </Routes>
      <MusicLibraryButton />
    </div>
  );
};

const styles = {
  root: css({
    paddingInline: 'inset.2xl',
    paddingBlock: 'inset.md',
    display: 'block',
    overflow: 'auto',
    height: 'full',
  }),
};

export default Contents;
