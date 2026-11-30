import { css } from '@styled-system/css';
import MusicLibraryButton from '@/components/composites/MusicLibraryButton';

const Contents = () => (
  <div className={styles.root}>
    <MusicLibraryButton />
  </div>
);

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
