import Grid, { type GridSize } from '@/components/parts/Grid';
import AudioCard from '@/components/composites/AudioCard';
import { usePlayer } from '@/hooks/usePlayer';

type Props = {
  gridSize: GridSize;
};

const Curation = ({ gridSize }: Props) => {
  const { tracks, nowIndex, play, stop } = usePlayer();

  if (tracks.length === 0) return null;

  return (
    <Grid gridSize={gridSize}>
      {tracks.map(({ metadata, coverUrl }, index) => (
        <AudioCard
          key={index}
          cueIndex={index}
          isCurrent={nowIndex === index}
          onPlay={play}
          onStop={stop}
          metadata={metadata.common}
          coverUrl={coverUrl}
          gridSize={gridSize}
        />
      ))}
    </Grid>
  );
};

export default Curation;
