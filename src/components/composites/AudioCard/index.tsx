import type { ICommonTagsResult } from 'music-metadata';
import { css } from '@styled-system/css';
import AlbumCover from '@/components/composites/AudioCard/AlbumCover';
import Button from '@/components/parts/Button';
import type { GridSize } from '@/components/parts/Grid';

type Props = {
  metadata: ICommonTagsResult;
  gridSize: GridSize;
};

const AudioCard = ({ metadata, gridSize  }: Props) => {
  const title = metadata.title?.trim() || 'Untitled';

  return (
    <article className={styles.root}>
      <AlbumCover pictures={metadata.picture} alt={`${title} album cover`} />
      {gridSize !== 6 && <div className={styles.title}>
        <p>{title}</p>
      </div>}
      <div className={styles.action}>
        <Button
          priority='ghost'
          size='md'
        >
          PLAY
        </Button>
      </div>
    </article>
  );
};

const styles = {
  root: css({
    cursor: 'pointer',
    margin: '0.5rem 0 1rem',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif',
    fontSize: '17px',
    boxShadow:
      '0 2px 2px 0 rgba(0,0,0,0.14), 0 3px 1px -2px rgba(0,0,0,0.12), 0 1px 5px 0 rgba(0,0,0,0.2)',
    transition: 'box-shadow 0.25s',
    _hover: {
      boxShadow: '0 8px 17px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)',
    },
  }),
  title: css({
    color: '#039be5',
    padding: 'inset.md',
    '& > p': {
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    },
  }),
  action: css({
    position: 'relative',
    paddingInline: 'inset.sm',
    borderTop: '1px solid rgba(160,160,160,0.2)',
    borderImage:
      'linear-gradient(to right, transparent 0%, rgba(160,160,160,0.2) 10%, rgba(160,160,160,0.2) 90%, transparent 100%) 1',
    backgroundColor: 'inherit',
    '&[data-current="true"]': {
      backgroundColor: 'app.secondary',
    },
    color: 'app.accent',
  }),
};

export default AudioCard;
