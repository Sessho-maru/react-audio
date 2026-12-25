import type { GridSize } from '@/components/parts/Grid';
import GridSizeSelect from '@/components/composites/GridSizeSelect';
import { css } from '@styled-system/css';

type Props = {
  onUpdateGridSize: (size: GridSize) => void;
};

const Aside = ({ onUpdateGridSize }: Props) => (
  <div className={styles.root}>
    <GridSizeSelect onUpdateGridSize={onUpdateGridSize} />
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
