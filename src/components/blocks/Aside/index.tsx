import type { GridSize } from '@/components/parts/Grid';
import Button from '@/components/parts/Button';
import Flex from '@/components/parts/Flex';
import { css } from '@styled-system/css';

type Props = {
  updateGridSize: (size: GridSize) => void;
}

const Aside = ({ updateGridSize }: Props) => (
  <div className={styles.root}>
    <div className={styles.gridSize}>
      <span>Change Grid Size</span>
      <Flex as='ul' justify='space-around'>
        <li>
          <Button
            size='sm'
            priority='ghost'
            css={styles.gridSizeItem}
            aria-label={`show curation on 3 columns`}
            onClick={() => updateGridSize(3)}
          >
            3
          </Button>
        </li>
        <li>
          <Button
            size='sm'
            priority='ghost'
            css={styles.gridSizeItem}
            aria-label={`show curation on 4 columns`}
            onClick={() => updateGridSize(4)}
          >
            4
          </Button>
        </li>
        <li>
          <Button
            size='sm'
            priority='ghost'
            css={styles.gridSizeItem}
            aria-label={`show curation on 6 columns`}
            onClick={() => updateGridSize(6)}
          >
            6
          </Button>
        </li>
      </Flex>
    </div>
    
  </div>
);

const styles = {
  root: css({
    borderRight: 'border.default',
    backgroundColor: 'background.aside',
    paddingInline: 'inset.md',
    height: 'full',
  }),
  gridSize: css({
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    paddingTop: 'inset.md'
  }),
  gridSizeItem: css.raw({
    minWidth: '0',
    borderRadius: '15px',
    backgroundColor: 'darkIndigo',
    color: 'lightGrey',
  }),
};

export default Aside;
