import { css } from '@styled-system/css';
import Button from '@/components/parts/Button';
import Flex from '@/components/parts/Flex';
import type { GridSize } from '@/components/parts/Grid';

type Props = {
  updateGridSize: (size: GridSize) => void;
};

const GridSizeSelect = ({ updateGridSize }: Props) => (
  <div className={styles.root}>
    <span>Change Grid Size</span>
    <Flex as='ul' justify='space-around'>
      <li>
        <Button
          size='sm'
          priority='ghost'
          type='amulet'
          css={styles.item}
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
          type='amulet'
          css={styles.item}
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
          type='amulet'
          css={styles.item}
          aria-label={`show curation on 6 columns`}
          onClick={() => updateGridSize(6)}
        >
          6
        </Button>
      </li>
    </Flex>
  </div>
);

const styles = {
  root: css({
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    paddingTop: 'inset.md',
  }),
  item: css.raw({
    color: 'lightGrey',
    fontSize: '20px',
    backgroundColor: 'darkIndigo',
    _hover: {
      backgroundColor: 'app.accent',
    },
  }),
};

export default GridSizeSelect;
