import type { ICommonTagsResult } from 'music-metadata';
import { css } from '@styled-system/css';
import AlbumCover from '@/components/composites/AudioCard/AlbumCover';
import Text from '@/components/parts/Text';
import Button from '@/components/parts/Button';
import type { GridSize } from '@/components/parts/Grid';
import AlbumTitle from './AlbumTitle';
import { memo } from 'react';
import { Link } from 'react-router';
import Flex from '@/components/parts/Flex';
import { useAltHeld } from '@/hooks/useAltHeld';
// import HotCueButtons from '@/components/composites/HotCueButtons';

type Props = {
  isCurrent: boolean;
  cueIndex: number;
  onPlay: (cardIndex: number) => void;
  onStop: () => void;
  queuePosition: number;
  onToggleQueue: (cardIndex: number) => void;
  metadata: ICommonTagsResult;
  coverUrl: string | null;
  gridSize: GridSize;
};

const AudioCard = ({
  isCurrent,
  cueIndex,
  metadata,
  coverUrl,
  onPlay,
  onStop,
  queuePosition,
  onToggleQueue,
  gridSize,
}: Props) => {
  const title = metadata.title?.trim() || 'Untitled';

  const isCompact = gridSize === 6;

  const isAltHeld = useAltHeld();
  const isQueued = queuePosition >= 0;
  const queueNumber = queuePosition + 1;

  const label = isAltHeld
    ? isQueued
      ? String(queueNumber)
      : 'ENQUEUE'
    : isCurrent
      ? 'STOP'
      : 'PLAY';

  const handleClick = () => {
    if (isAltHeld) {
      onToggleQueue(cueIndex);
    } else if (isCurrent) {
      onStop();
    } else {
      onPlay(cueIndex);
    }
  };

  const removeHint = isAltHeld && isQueued ? 'Remove from queue' : undefined;

  return (
    <article className={styles.root}>
      {isCompact ? (
        <Link to={`/${cueIndex}`} className={styles.coverLink} aria-label={`${title} details`}>
          <AlbumCover src={coverUrl} alt={`${title} album cover`} />
        </Link>
      ) : (
        <AlbumCover src={coverUrl} alt={`${title} album cover`} />
      )}
      {!isCompact && <AlbumTitle cueIndex={cueIndex} title={title} current={isCurrent} />}
      <div className={styles.interruptPanel} data-current={isCurrent}>
        <Flex justify='space-between' align='center'>
          <Button
            priority='ghost'
            size='md'
            css={styles.button}
            onClick={handleClick}
            title={removeHint}
            aria-label={removeHint}
          >
            <Text bold>{label}</Text>
          </Button>
          {/* {!isCompact && <HotCueButtons />} */}
        </Flex>
      </div>
    </article>
  );
};

const styles = {
  root: css({
    margin: '0.5rem 0 1rem',
    backgroundColor: 'background.card',
    boxShadow: 'card',
    transition: 'box-shadow 0.25s',
    _hover: {
      boxShadow: 'cardHover',
    },
  }),
  coverLink: css({
    display: 'block',
  }),
  interruptPanel: css({
    paddingInline: 'inset.sm',
    borderTop: '1px solid rgba(160,160,160,0.2)',
    borderImage:
      'linear-gradient(to right, transparent 0%, rgba(160,160,160,0.2) 10%, rgba(160,160,160,0.2) 90%, transparent 100%) 1',
    '&[data-current="true"]': {
      backgroundColor: 'app.secondary',
    },
  }),
  button: css.raw({
    color: 'app.accent',
  }),
};

export default memo(AudioCard);
