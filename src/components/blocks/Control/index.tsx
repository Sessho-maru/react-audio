import { css } from '@styled-system/css';
import { useAudioCue } from '@/contexts/AudioCue/useAudioCue';
import PlaybackButton from '@/components/composites/PlaybackButton';

const Control = () => {
  const { togglePlayback } = useAudioCue();

  return (
    <div className={styles.root}>
      <PlaybackButton
        onTogglePlayback={() => {
          togglePlayback();
        }}
      />
    </div>
  );
};

const styles = {
  root: css({
    borderBottom: 'border.default',
    paddingInline: 'inset.md',
    paddingBlock: '0',
    display: 'flex',
    alignItems: 'center',
    height: 'full',
  }),
};

export default Control;
