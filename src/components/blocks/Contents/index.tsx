import { css } from '@styled-system/css';
import MusicLibraryButton from '@/components/composites/MusicLibraryButton';
import { usePlayer } from '@/hooks/usePlayer';

const Contents = () => {
  const { openAdd, openNew } = usePlayer();

  return (
    <div className={styles.root}>
      <MusicLibraryButton onAdd={openAdd} onNew={openNew} />
    </div>
  );
};

const styles = {
  root: css({
    paddingInline: 'inset.xs',
    paddingBlock: 'inset.xs',
    display: 'block',
    overflow: 'auto',
    height: 'full',
  }),
};

export default Contents;
