import type { ICommonTagsResult } from 'music-metadata';
import { css } from '@styled-system/css';
import AlbumCover from '@/components/composites/AudioCard/AlbumCover';
import Text from '@/components/parts/Text';
import Button from '@/components/parts/Button';
import type { GridSize } from '@/components/parts/Grid';
import AlbumTitle from './AlbumTitle';
import { memo } from 'react';
import Flex from '@/components/parts/Flex';
// import HotCueButtons from '@/components/composites/HotCueButtons';

type Props = {
  isCurrent: boolean;
  cueIndex: number;
  onPlay: (cardIndex: number) => void;
  onStop: () => void;
  metadata: ICommonTagsResult;
  coverUrl: string | null;
  gridSize: GridSize;
};

const AudioCard = ({ isCurrent, cueIndex, metadata, coverUrl, onPlay, onStop, gridSize }: Props) => {
  const title = metadata.title?.trim() || 'Untitled';

  const isCompact = gridSize === 6;

  return (
    <article className={styles.root}>
      <AlbumCover src={coverUrl} alt={`${title} album cover`} />
      {!isCompact && <AlbumTitle title={title} current={isCurrent} />}
      <div className={styles.interruptPanel} data-current={isCurrent}>
        <Flex justify='space-between' align='center'>
          <Button
            priority='ghost'
            size='md'
            css={styles.button}
            onClick={() => (isCurrent ? onStop() : onPlay(cueIndex))}
          >
            <Text bold>
              {isCurrent ? 'STOP' : 'PLAY'}
            </Text>
          </Button>
          {/* {!isCompact && <HotCueButtons />} */}
        </Flex>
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
