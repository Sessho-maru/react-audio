import { css } from '@styled-system/css';
import PlayRepeatButton from '@/components/composites/PlayRepeatButton';
import Text from '@/components/parts/Text';

type Props = {
  title: string;
  current: boolean;
};

const AlbumTitle = ({ title, current }: Props) => (
  <div className={styles.root} data-current={current}>
    <Text type='link' size='sm' ellipsis>
      {title}
    </Text>
    {current && (
      <div className={styles.repeat}>
        <PlayRepeatButton />
      </div>
    )}
  </div>
);

const styles = {
  root: css({
    position: 'relative',
    padding: 'inset.md',
    '&[data-current="true"]': {
      paddingRight: 'inset.lg',
    },
  }),
  repeat: css({
    position: 'absolute',
    right: '4px',
    bottom: '4px',
  }),
};

export default AlbumTitle;
