import Aside from '@/components/blocks/Aside';
import Control from '@/components/blocks/Control';
import Contents from '@/components/blocks/Contents';
import { css } from '@styled-system/css';
import { useEffect, useRef, useState } from 'react';
import GridLayoutUnderLg from '@/components/parts/Grid/GridLayoutUnderLg';
import type { GridSize } from '@/components/parts/Grid';
import type { SearchField } from '@/hooks/useTrackSearch';
import type { CurationHandle } from '@/components/blocks/Curation';

const AppTemplate = () => {
  const [gridSize, setGridSize] = useState<GridSize>(4);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [searchFields, setSearchFields] = useState<SearchField[]>(['title']);

  const curationRef = useRef<CurationHandle>(null);

  const updateGridSize = (size: GridSize) => setGridSize(size);

  useEffect(() => {
    curationRef.current?.revealNowPlaying();
  }, [gridSize])

  return (
    <GridLayoutUnderLg current={gridSize} force={6}>
      {(computedSize) => (
        <div className={styles.root}>
          <aside aria-label='aside menu' className={styles.aside}>
            <Aside gridSize={gridSize} onUpdateGridSize={updateGridSize} />
          </aside>
          <section aria-label='playback controller' className={styles.control}>
            <Control
              keyword={searchKeyword}
              fields={searchFields}
              onKeywordChange={setSearchKeyword}
              onFieldsChange={setSearchFields}
              onRevealNowPlaying={() => curationRef.current?.revealNowPlaying()}
            />
          </section>
          <main className={styles.contents}>
            <Contents
              curationRef={curationRef}
              gridSize={computedSize}
              searchKeyword={searchKeyword}
              searchFields={searchFields}
            />
          </main>
        </div>
      )}
    </GridLayoutUnderLg>
  );
};

const styles = {
  root: css({
    display: 'grid',
    gridTemplateColumns: '1fr 5fr',
    gridTemplateRows: '110px minmax(0, 1fr)',
    gridTemplateAreas: `
      "aside control"
      "aside contents"
    `,
    height: 'screen',
    lgDown: {
      gridTemplateColumns: '1fr',
      gridTemplateAreas: `
        "control"
        "contents"
      `,
    },
  }),
  aside: css({
    gridArea: 'aside',
    minWidth: '0',
    minHeight: '0',
    lgDown: {
      display: 'none',
    },
  }),
  control: css({
    gridArea: 'control',
    minWidth: '0',
    minHeight: '0',
  }),
  contents: css({
    gridArea: 'contents',
    minWidth: '0',
    minHeight: '0',
  }),
};

export default AppTemplate;
