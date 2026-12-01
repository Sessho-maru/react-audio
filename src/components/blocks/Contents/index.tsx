import { css } from '@styled-system/css';
import MusicLibraryButton from '@/components/composites/MusicLibraryButton';
import { useAudioCue } from '@/contexts/AudioCue/useAudioCue';

const Contents = () => {
  const { openAdd, openNew } = useAudioCue();

  return (
    <div className={styles.root}>
      <MusicLibraryButton onAdd={openAdd} onNew={openNew} />
    </div>
  );
};

const styles = {
  root: css({
    paddingInline: 'inset.md',
    paddingBlock: 'inset.md',
    display: 'block',
    overflow: 'auto',
    height: 'full',
  }),
};

export default Contents;
