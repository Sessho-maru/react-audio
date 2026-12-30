import Stack from '@/components/parts/Stack';
import Text from '@/components/parts/Text';
import { css } from '@styled-system/css';
import type { IAudioMetadata } from 'music-metadata';

type Props = {
  metadata: IAudioMetadata | null;
  onTitleClick: () => void;
};

const NowPlaying = ({ metadata, onTitleClick }: Props) =>
  metadata ? (
    <Stack gap='xs'>
      <Text css={styles.artist}>{metadata.common.artist}</Text>
      <Text size='xl'>
        <button
          type='button'
          className={styles.title}
          onClick={onTitleClick}
          title='Scroll to now playing'
        >
          {metadata.common.title?.trim() || 'Untitled'}
        </button>
      </Text>
    </Stack>
  ) : (
    <Text>No Entity</Text>
  );

const styles = {
  artist: css.raw({
    color: 'app.label',
  }),
  title: css({
    cursor: 'pointer',
    transition: 'color 150ms',
    _hover: {
      color: 'app.tertiary',
    },
    _focusVisible: {
      color: 'app.tertiary',
      outline: 'border.focus.button',
      outlineOffset: '2px',
    },
  }),
};

export default NowPlaying;
