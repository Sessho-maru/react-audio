import { css } from "@styled-system/css";
import Button from '@/components/parts/Button';
import PlayRepeatIcon from '@/components/parts/Icons/PlayRepeatIcon';
import Text from '@/components/parts/Text';
import { usePlayer } from '@/hooks/usePlayer';

type Props = {
  title: string;
  current: boolean;
}

const AlbumTitle = ({ title, current }: Props) => {
  const { isRepeat, updateIsRepeat } = usePlayer();

  return (
    <div className={styles.root} data-current={current}>
      <Text type='link' size='sm' ellipsis>{title}</Text>
      {current && (
        <Button
          priority='ghost'
          size='sm'
          css={styles.repeat}
          icon={(props) => <PlayRepeatIcon {...props} />}
          onClick={() => updateIsRepeat(!isRepeat)}
          aria-label='repeat one'
          aria-pressed={isRepeat}
        />
      )}
    </div>
  );
}

const styles = {
  root: css({
    position: 'relative',
    padding: 'inset.md',
    '&[data-current="true"]': {
      paddingRight: 'inset.lg',
    },
  }),
  repeat: css.raw({
    position: 'absolute',
    right: '4px',
    bottom: '4px',
    width: '40px',
    height: '40px',
    minWidth: '40px',
    minHeight: '40px',
    '& svg': {
      width: '24px',
      height: '24px',
    },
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
}

export default AlbumTitle;
