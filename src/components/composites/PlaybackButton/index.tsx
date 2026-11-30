import '@/waves.css';
import { css } from '@styled-system/css';
import Button from '@/components/parts/Button';
import PlaybackIcon from '@/components/parts/Icons/PlaybackIcon';

const PlaybackButton = () => (
  <Button
    priority='first'
    shape='circle'
    size='lg'
    css={styles.root}
    className='waves-effect waves-light'
    icon={(props) => <PlaybackIcon {...props} />}
    aria-label='toggle playback'
  />
);

const styles = {
  root: css.raw({
    marginLeft: '15px',
  }),
};

export default PlaybackButton;
