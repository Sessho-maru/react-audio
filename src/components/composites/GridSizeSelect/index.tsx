import { css } from '@styled-system/css';
import Button from '@/components/parts/Button';
import Flex from '@/components/parts/Flex';
import Text from '@/components/parts/Text';
import type { GridSize } from '@/components/parts/Grid';
import Stack from '@/components/parts/Stack';

type Props = {
  gridSize: GridSize;
  onUpdateGridSize: (size: GridSize) => void;
};

const GridSizeSelect = ({ gridSize, onUpdateGridSize }: Props) => (
  <Stack gap={'sm'}>
    <Text type='label' size='sm'>
      Grid Size
    </Text>
    <Flex as='ul' justify='space-around'>
      <li>
        <Button
          size='sm'
          priority='ghost'
          type='amulet'
          css={styles.item}
          aria-label='show curation on 3 columns'
          aria-pressed={gridSize === 3}
          onClick={() => onUpdateGridSize(3)}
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
          aria-label='show curation on 4 columns'
          aria-pressed={gridSize === 4}
          onClick={() => onUpdateGridSize(4)}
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
          aria-label='show curation on 6 columns'
          aria-pressed={gridSize === 6}
          onClick={() => onUpdateGridSize(6)}
        >
          6
        </Button>
      </li>
    </Flex>
  </Stack>
);

const styles = {
  item: css.raw({
    color: 'lightGrey',
    fontSize: '20px',
    backgroundColor: 'darkIndigo',
    _hover: {
      backgroundColor: 'app.accent',
    },
    _pressed: {
      backgroundColor: 'app.accent/30',
      cursor: 'default',
      _hover: {
        backgroundColor: 'app.accent/30',
      },
    },
  }),
};

export default GridSizeSelect;
