import type { ICommonTagsResult } from 'music-metadata';
import { css } from '@styled-system/css';
import AlbumCover from '@/components/composites/AudioCard/AlbumCover';
import Text from '@/components/parts/Text';
import Button from '@/components/parts/Button';
import type { GridSize } from '@/components/parts/Grid';
import { usePlayer } from '@/hooks/usePlayer';
import AlbumTitle from './AlbumTitle';

type Props = {
  cueIndex: number;
  metadata: ICommonTagsResult;
  gridSize: GridSize;
};

const AudioCard = ({ cueIndex, metadata, gridSize }: Props) => {
  const { currentCue, updateCue, Stop, updateIsNowPlaying, isNowPlaying } = usePlayer();

  const title = metadata.title?.trim() || 'Untitled';

  const isCuePlaying = () => cueIndex === currentCue.now;

  const handleCueInterrupt = () => {
    if (isCuePlaying()) {
      Stop();
      return;
    }

    if (!isNowPlaying) {
      updateIsNowPlaying(true);
    }

    updateCue({ now: cueIndex, next: cueIndex + 1 });
  }

  return (
    <article className={styles.root}>
      <AlbumCover pictures={metadata.picture} alt={`${title} album cover`} />
      {gridSize !== 6 && <AlbumTitle title={title} current={isCuePlaying()}/>}
      <div className={styles.cueInterrupt} data-current={isCuePlaying()}>
        <Button
          priority='ghost'
          size='md'
          onClick={() => handleCueInterrupt()}
        >
          <Text bold>{currentCue.now === cueIndex ? 'STOP' : 'PLAY'}</Text>
        </Button>
      </div>
    </article>
  );
};

const styles = {
  root: css({
    cursor: 'pointer',
    margin: '0.5rem 0 1rem',
    boxShadow:
      '0 2px 2px 0 rgba(0,0,0,0.14), 0 3px 1px -2px rgba(0,0,0,0.12), 0 1px 5px 0 rgba(0,0,0,0.2)',
    transition: 'box-shadow 0.25s',
    _hover: {
      boxShadow: '0 8px 17px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)',
    },
  }),
  cueInterrupt: css({
    position: 'relative',
    paddingInline: 'inset.sm',
    borderTop: '1px solid rgba(160,160,160,0.2)',
    borderImage:
      'linear-gradient(to right, transparent 0%, rgba(160,160,160,0.2) 10%, rgba(160,160,160,0.2) 90%, transparent 100%) 1',
    '&[data-current="true"]': {
      backgroundColor: 'app.secondary',
    },
    color: 'app.accent',
  }),
};

export default AudioCard;
