import Aside from '@/components/blocks/Aside';
import Control from '@/components/blocks/Control';
import Contents from '@/components/blocks/Contents';
import { css } from '@styled-system/css';
import { useState } from 'react';
import { useBreakpointValue } from '@/hooks/useBreakpointValue';
import type { GridSize } from '@/components/parts/Grid';

const AppTemplate = () => {
  const [ gridSize, setGridSize ] = useState<GridSize>(3);
  const computedSize = useBreakpointValue<GridSize>({
    base: gridSize,
    lgDown: 6,
  });

  const updateGridSize = (size: GridSize) => setGridSize(size);

  return (
    <div className={styles.root}>
      <aside aria-label='aside menu' className={styles.aside}>
        <Aside updateGridSize={updateGridSize} />
      </aside>
      <section aria-label='playback controller' className={styles.control}>
        <Control />
      </section>
      <main className={styles.contents}>
        <Contents gridSize={computedSize} />
      </main>
    </div>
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
