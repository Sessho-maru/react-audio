import { css } from '@styled-system/css';
import { Route, Routes } from 'react-router';
import Curation from '@/components/blocks/Curation';
import MusicLibraryButton from '@/components/composites/MusicLibraryButton';
import type { GridSize } from '@/components/parts/Grid';

type Props = {
  gridSize: GridSize;
};

const Contents = ({ gridSize }: Props) => (
  <div className={styles.root}>
    <Routes>
      <Route
        path='/'
        element={<Curation gridSize={gridSize} />}
      />
    </Routes>
    <MusicLibraryButton />
  </div>
);

const styles = {
  root: css({
    paddingInline: 'inset.2xl',
    paddingBlock: 'inset.md',
    display: 'block',
    overflow: 'auto',
    height: 'full',
  }),
};

export default Contents;
