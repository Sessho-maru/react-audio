import { css } from '@styled-system/css';
import PlaybackButton from '@/components/composites/PlaybackButton';

const Control = () => (
  <div className={styles.root}>
    <PlaybackButton />
  </div>
);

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
