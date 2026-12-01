import { css } from '@styled-system/css';
import { usePlayer } from '@/hooks/usePlayer';
import PlaybackButton from '@/components/composites/PlaybackButton';

const Control = () => {
  const { togglePlayback } = usePlayer();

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
    paddingInline: 'inset.xs',
    paddingBlock: '0',
    display: 'flex',
    alignItems: 'center',
    height: 'full',
  }),
};

export default Control;
