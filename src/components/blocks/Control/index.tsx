import { css } from '@styled-system/css';
import { usePlayer } from '@/hooks/usePlayer';
import PlaybackButton from '@/components/composites/PlaybackButton';
import Flex from '@/components/parts/Flex';
import NowPlaying from '@/components/composites/NowPlaying';

const Control = () => {
  const { togglePlayback, nowMetadata } = usePlayer();

  return (
    <Flex css={styles.root} align='center' gap='lg'>
      <PlaybackButton
        onTogglePlayback={() => {
          togglePlayback();
        }}
      />
      <NowPlaying metadata={nowMetadata} />
    </Flex>
  );
};

const styles = {
  root: css.raw({
    borderBottom: 'border.default',
    paddingInline: 'inset.xs',
    height: 'full',
  }),
};

export default Control;
