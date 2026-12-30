import type { GridSize } from '@/components/parts/Grid';
import GridSizeSelect from '@/components/composites/GridSizeSelect';
import ThemeToggle from '@/components/composites/ThemeToggle';
import { css } from '@styled-system/css';

type Props = {
  onUpdateGridSize: (size: GridSize) => void;
};

const Aside = ({ onUpdateGridSize }: Props) => (
  <div className={styles.root}>
    <GridSizeSelect onUpdateGridSize={onUpdateGridSize} />
    <div className={styles.themeToggle}>
      <ThemeToggle />
    </div>
  </div>
);

const styles = {
  root: css({
    position: 'relative',
    borderRight: 'border.default',
    backgroundColor: 'background.aside',
    paddingBlock: 'inset.md',
    paddingInline: 'inset.md',
    height: 'full',
  }),
  themeToggle: css({
    position: 'absolute',
    bottom: '50px',
    left: 'inset.md',
  }),
};

export default Aside;
