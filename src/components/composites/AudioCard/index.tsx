import { useCallback } from 'react';
import type { ICommonTagsResult } from 'music-metadata';
import { css } from '@styled-system/css';
import Button from '@/components/parts/Button';

type Props = {
  metadata: ICommonTagsResult;
};

const AudioCard = ({ metadata  }: Props) => {
  const picture = metadata.picture?.[0];
  const title = metadata.title?.trim() || 'Untitled';
  const setArtworkRef = useCallback(
    (image: HTMLImageElement | null) => {
      if (!image || !picture) return;

      const blob = new Blob([new Uint8Array(picture.data)], { type: picture.format });
      const url = URL.createObjectURL(blob);
      image.src = url;

      return () => URL.revokeObjectURL(url);
    },
    [picture],
  );

  return (
    <article className={styles.root}>
      <div>
        {picture ? (
          <img ref={setArtworkRef} className={styles.artwork} alt={`${title} album cover`} />
        ) : (
          <div className={styles.placeholder}>No artwork</div>
        )}
      </div>
      <div className={styles.title}>
        <p>{title}</p>
      </div>
      <div className={styles.action}>
        <Button 
          priority='third'
          size='lg'
        >
          Play
        </Button>
      </div>
    </article>
  );
};

const styles = {
  root: css({
    position: 'relative',
    margin: '0.5rem 0 1rem',
    minWidth: '0',
    backgroundColor: 'white',
    borderRadius: '2px',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif',
    fontSize: '15px',
    boxShadow:
      '0 2px 2px 0 rgba(0,0,0,0.14), 0 3px 1px -2px rgba(0,0,0,0.12), 0 1px 5px 0 rgba(0,0,0,0.2)',
    transition: 'box-shadow 0.25s',
    _hover: {
      boxShadow: '0 8px 17px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)',
    },
  }),
  artwork: css({
    display: 'block',
    width: 'full',
    height: 'auto',
    borderRadius: '2px 2px 0 0',
  }),
  placeholder: css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    aspectRatio: 'square',
    backgroundColor: '#f5f5f5',
    color: '#757575',
    borderRadius: '2px 2px 0 0',
  }),
  title: css({
    padding: 'inset.md',
  }),
  action: css({
    position: 'relative',
    paddingBlock: '8px',
    borderTop: '1px solid rgba(160,160,160,0.2)',
    borderImage:
      'linear-gradient(to right, transparent 0%, rgba(160,160,160,0.2) 10%, rgba(160,160,160,0.2) 90%, transparent 100%) 1',
    backgroundColor: 'inherit',
    '&[data-current="true"]': {
      backgroundColor: 'app.secondary',
    },
  }),
};

export default AudioCard;
