import Stack from '@/components/parts/Stack';
import Text from '@/components/parts/Text';
import { css } from '@styled-system/css';
import type { IAudioMetadata } from 'music-metadata';

type Props = {
  metadata: IAudioMetadata | null;
};

const NowPlaying = ({ metadata }: Props) =>
  metadata ? (
    <Stack gap='xs'>
      <Text css={styles.artist}>{metadata.common.artist}</Text>
      <Text size='xl'>{metadata.common.title}</Text>
    </Stack>
  ) : (
    <Text>No Entity</Text>
  );

const styles = {
  artist: css.raw({
    color: 'app.label',
  }),
};

export default NowPlaying;
