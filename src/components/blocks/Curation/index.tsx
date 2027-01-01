import {
  useCallback,
  useDeferredValue,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type Ref,
  type RefObject,
} from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { css } from '@styled-system/css';
import Grid, { type GridSize } from '@/components/parts/Grid';
import AudioCard from '@/components/composites/AudioCard';
import { usePlayer } from '@/hooks/usePlayer';
import Text from '@/components/parts/Text';
import { useTrackSearch, type SearchField } from '@/hooks/useTrackSearch';

const INITIAL_ROW_HEIGHT = 300;
const OVERSCAN_ROWS = 1;

export type CurationHandle = {
  revealNowPlaying: () => void;
};

export type CurationSnapshot = {
  scrollTop: number;
  rowHeight: number | null;
};

type Props = {
  ref?: Ref<CurationHandle>;
  gridSize: GridSize;
  scrollRef: RefObject<HTMLDivElement | null>;
  snapshotRef: RefObject<CurationSnapshot>;
  searchKeyword: string;
  searchFields: SearchField[];
};

const Curation = ({
  ref,
  gridSize,
  scrollRef,
  snapshotRef,
  searchKeyword,
  searchFields,
}: Props) => {
  const { tracks, nowIndex, queue, play, stop, toggleQueue } = usePlayer();

  const deferredSearchKeyword = useDeferredValue(searchKeyword);
  const results = useTrackSearch(tracks, deferredSearchKeyword, searchFields);

  const [rowHeight, setRowHeight] = useState(
    () => snapshotRef.current.rowHeight ?? INITIAL_ROW_HEIGHT,
  );
  const firstRowRef = useRef<HTMLDivElement | null>(null);

  const rowCount = Math.ceil(results.length / gridSize);

  const virtualizer = useVirtualizer({
    count: rowCount,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => rowHeight,
    initialOffset: () => snapshotRef.current.scrollTop,
    overscan: OVERSCAN_ROWS,
  });

  useLayoutEffect(() => {
    const snapshot = snapshotRef.current;

    virtualizer.scrollToOffset(snapshot.scrollTop);

    return () => {
      snapshot.scrollTop = virtualizer.scrollOffset ?? 0;
    };
  }, [snapshotRef, virtualizer]);

  useLayoutEffect(() => {
    const row = firstRowRef.current;

    if (row) {
      setRowHeight(row.getBoundingClientRect().height);
    }
  }, [gridSize]);

  useLayoutEffect(() => {
    snapshotRef.current.rowHeight = rowHeight;
    virtualizer.measure();
  }, [rowHeight, snapshotRef, virtualizer]);

  useImperativeHandle(
    ref,
    () => ({
      revealNowPlaying: () => {
        const position = results.findIndex(({ index }) => index === nowIndex);

        if (position < 0) return;

        virtualizer.scrollToIndex(Math.floor(position / gridSize), { align: 'center' });
      },
    }),
    [results, nowIndex, gridSize, virtualizer],
  );

  const observeRowHeight = useCallback((row: HTMLDivElement | null) => {
    if (!row) return;

    firstRowRef.current = row;

    const observer = new ResizeObserver(([entry]) => {
      setRowHeight(entry.borderBoxSize[0].blockSize);
    });

    observer.observe(row);
    return () => {
      observer.disconnect();
      firstRowRef.current = null;
    };
  }, []);

  if (tracks.length > 0 && results.length === 0) {
    return (
      <Text role='status' css={styles.empty}>
        No results
      </Text>
    );
  }

  return (
    <div className={styles.list} style={{ height: virtualizer.getTotalSize() }}>
      {virtualizer.getVirtualItems().map((row, i) => {
        const firstIndex = row.index * gridSize;
        const rowResults = results.slice(firstIndex, firstIndex + gridSize);

        return (
          <div
            key={row.key}
            ref={i === 0 ? observeRowHeight : undefined}
            className={styles.row}
            style={{ transform: `translateY(${row.start}px)` }}
          >
            <Grid gridSize={gridSize}>
              {rowResults.map(({ track: { id, metadata, coverUrl }, index }) => (
                <AudioCard
                  key={id}
                  cueIndex={index}
                  isCurrent={nowIndex === index}
                  onPlay={play}
                  onStop={stop}
                  queuePosition={queue.indexOf(index)}
                  onToggleQueue={toggleQueue}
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
  empty: css.raw({
    paddingBlock: 'inset.lg',
    textAlign: 'center',
    color: 'app.label',
  }),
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
