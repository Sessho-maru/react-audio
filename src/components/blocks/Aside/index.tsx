import type { GridSize } from '@/components/parts/Grid';
import GridSizeSelect from '@/components/composites/GridSizeSelect';
import { css } from '@styled-system/css';

type Props = {
  updateGridSize: (size: GridSize) => void;
};

const Aside = ({ updateGridSize }: Props) => (
  <div className={styles.root}>
    <GridSizeSelect updateGridSize={updateGridSize} />
  </div>
);

const styles = {
  root: css({
    borderRight: 'border.default',
    backgroundColor: 'background.aside',
    paddingBlock: 'inset.md',
    paddingInline: 'inset.md',
    height: 'full',
  }),
};

export default Aside;
