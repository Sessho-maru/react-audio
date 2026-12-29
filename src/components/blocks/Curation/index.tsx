import { useCallback, useLayoutEffect, useState, type RefObject } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { css } from '@styled-system/css';
import Grid, { type GridSize } from '@/components/parts/Grid';
import AudioCard from '@/components/composites/AudioCard';
import { usePlayer } from '@/hooks/usePlayer';

const INITIAL_ROW_HEIGHT = 300;
const OVERSCAN_ROWS = 1;

type Props = {
  gridSize: GridSize;
  scrollRef: RefObject<HTMLDivElement | null>;
};

const Curation = ({ gridSize, scrollRef }: Props) => {
  const { tracks, nowIndex, play, stop } = usePlayer();

  const [rowHeight, setRowHeight] = useState(INITIAL_ROW_HEIGHT);

  const rowCount = Math.ceil(tracks.length / gridSize);

  const virtualizer = useVirtualizer({
    count: rowCount,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => rowHeight,
    overscan: OVERSCAN_ROWS,
  });

  useLayoutEffect(() => {
    virtualizer.measure();
  }, [rowHeight, virtualizer]);

  const observeRowHeight = useCallback((row: HTMLDivElement | null) => {
    if (!row) return;

    const observer = new ResizeObserver(([entry]) => {
      setRowHeight(entry.borderBoxSize[0].blockSize);
    });

    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.list} style={{ height: virtualizer.getTotalSize() }}>
      {virtualizer.getVirtualItems().map((row, i) => {
        const firstIndex = row.index * gridSize;
        const rowTracks = tracks.slice(firstIndex, firstIndex + gridSize);

        return (
          <div
            key={row.key}
            ref={i === 0 ? observeRowHeight : undefined}
            className={styles.row}
            style={{ transform: `translateY(${row.start}px)` }}
          >
            <Grid gridSize={gridSize}>
              {rowTracks.map(({ id, metadata, coverUrl }, j) => (
                <AudioCard
                  key={id}
                  cueIndex={firstIndex + j}
                  isCurrent={nowIndex === firstIndex + j}
                  onPlay={play}
                  onStop={stop}
                  metadata={metadata.common}
                  coverUrl={coverUrl}
                  gridSize={gridSize}
                />
              ))}
            </Grid>
          </div>
        );
      })}
    </div>
  );
};

const styles = {
  list: css({
    position: 'relative',
  }),
  row: css({
    position: 'absolute',
    top: '0',
    left: '0',
    width: 'full',
  }),
};

export default Curation;
