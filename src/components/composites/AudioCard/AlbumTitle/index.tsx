import { css } from "@styled-system/css";
import Text from '@/components/parts/Text';

type Props = {
  title: string;
}

const AlbumTitle = ({ title }: Props) => {
  return (
    <div className={styles.root}>
      <Text type='link' ellipsis>{title}</Text>
    </div>
  );
}

const styles = {
  root: css({
    padding: 'inset.md',
  }),
}

export default AlbumTitle;