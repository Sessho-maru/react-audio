import { useNavigate } from 'react-router';
import { css } from '@styled-system/css';
import PlayRepeatButton from '@/components/composites/PlayRepeatButton';
import Text from '@/components/parts/Text';

type Props = {
  cueIndex: number;
  title: string;
  current: boolean;
};

const AlbumTitle = ({ cueIndex, title, current }: Props) => {
  const navigate = useNavigate();
  const path = `/${cueIndex}`;

  return (
    <div className={styles.root} data-current={current}>
      <Text
        type='link'
        size='sm'
        ellipsis
        href={path}
        onClick={(event) => {
          event.preventDefault();
          navigate(path);
        }}
      >
        {title}
      </Text>
      {current && (
        <div className={styles.repeat}>
          <PlayRepeatButton />
        </div>
      )}
    </div>
  );
};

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
