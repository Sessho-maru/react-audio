import type { ICommonTagsResult } from 'music-metadata';
import Grid, { type GridSize } from '@/components/parts/Grid';
import AudioCard from '@/components/composites/AudioCard';

type Props = {
  metadataList: ICommonTagsResult[];
  gridSize: GridSize;
};

const Curation = ({ metadataList, gridSize }: Props) => (
  <Grid gridSize={gridSize}>
    {metadataList.map((metadata, index) => (
      <AudioCard cueIndex={index} metadata={metadata} gridSize={gridSize} />
    ))}
  </Grid>
);

export default Curation;
