import { Link, useParams } from 'react-router';
import { css } from '@styled-system/css';
import { usePlayer } from '@/hooks/usePlayer';
import AudioInfo from '@/components/composites/AudioInfo';
import Stack from '@/components/parts/Stack';
import Text from '@/components/parts/Text';

const AudioDetail = () => {
  const { cardIndex } = useParams();
  const { tracks } = usePlayer();

  const track = tracks[Number(cardIndex)];

  if (!track) {
    return (
      <Stack gap='sm' align='center' css={styles.notFound}>
        <Text>Track not found</Text>
        <Link to='/' className={styles.back}>
          Back to library
        </Link>
      </Stack>
    );
  }

  return <AudioInfo metadata={track.metadata.common} coverUrl={track.coverUrl} />;
};

const styles = {
  notFound: css.raw({
    paddingBlock: 'inset.lg',
    color: 'app.label',
  }),
  back: css({
    color: 'app.tertiary',
    _hover: {
      textDecoration: 'underline',
    },
  }),
};

export default AudioDetail;
