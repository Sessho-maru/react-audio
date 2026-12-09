import { css } from "@styled-system/css";

type Props = {
  title: string;
}

const AlbumTitle = ({ title }: Props) => {
  return (
    <div className={styles.root}>
      <p>{title}</p>
    </div>
  );
}

const styles = {
  root: css({
    color: '#039be5',
    padding: 'inset.md',
    '& > p': {
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    },
  }),
}

export default AlbumTitle;