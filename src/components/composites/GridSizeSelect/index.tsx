import { css } from '@styled-system/css';
import Button from '@/components/parts/Button';
import Flex from '@/components/parts/Flex';
import Text from '@/components/parts/Text';
import type { GridSize } from '@/components/parts/Grid';
import Stack from '@/components/parts/Stack';

type Props = {
  updateGridSize: (size: GridSize) => void;
};

const GridSizeSelect = ({ updateGridSize }: Props) => (
  <Stack gap={'sm'} className={styles.root}>
    <Text type='label' size='sm'>Change Grid Size</Text>
    <Flex as='ul' justify='space-around'>
      <li>
        <Button
          size='sm'
          priority='ghost'
          type='amulet'
          css={styles.item}
          aria-label='show curation on 3 columns'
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
          aria-label='show curation on 4 columns'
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
          aria-label='show curation on 6 columns'
          onClick={() => updateGridSize(6)}
        >
          6
        </Button>
      </li>
    </Flex>
  </Stack>
);

const styles = {
  root: css({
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
