import Grid, { type GridSize } from '@/components/parts/Grid';
import AudioCard from '@/components/composites/AudioCard';
import { usePlayer } from '@/hooks/usePlayer';

type Props = {
  gridSize: GridSize;
};

const Curation = ({ gridSize }: Props) => {
  const { metadataList, currentCue, play, stop } = usePlayer();

  if (metadataList.length === 0) return null;

  return (
    <Grid gridSize={gridSize}>
      {metadataList.map(({ common }, index) => (
        <AudioCard
          key={index}
          cueIndex={index}
          isCurrent={currentCue.now === index}
          onPlay={play}
          onStop={stop}
          metadata={common}
          gridSize={gridSize}
        />
      ))}
    </Grid>
  );
};

export default Curation;
