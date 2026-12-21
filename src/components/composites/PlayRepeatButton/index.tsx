import { css } from '@styled-system/css';
import Button from '@/components/parts/Button';
import PlayRepeatIcon from '@/components/parts/Icons/PlayRepeatIcon';
import { usePlayer } from '@/hooks/usePlayer';

const PlayRepeatButton = () => {
  const { isRepeat, updateIsRepeat } = usePlayer();

  return (
    <Button
      priority='ghost'
      size='sm'
      css={styles.root}
      icon={(props) => <PlayRepeatIcon {...props} />}
      onClick={() => updateIsRepeat(!isRepeat)}
      aria-label='repeat one'
      aria-pressed={isRepeat}
    />
  );
};

const styles = {
  root: css.raw({
    '&:hover svg': {
      stroke: 'app.accent',
    },
    '&[aria-pressed="true"] svg': {
      stroke: 'app.primary',
    },
    '&[aria-pressed="true"]:hover svg': {
      stroke: 'app.primary',
    },
  }),
};

export default PlayRepeatButton;
