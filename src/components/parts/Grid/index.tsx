import { type ReactNode } from 'react';
import { cva } from '@styled-system/css';
import Flex from '@/components/parts/Flex';

export type GridSize = 3 | 4 | 6;

type Props = {
  children: ReactNode[];
  gridSize: GridSize;
};

const Grid = ({ children, gridSize }: Props) => {
  return (
    !!children && (
      <Flex as='ul' align='flex-start' wrap>
        {children.map(item => (
          <li className={styles.item({ gridSize })}>{item}</li>
        ))}
      </Flex>
    )
  );
};

const styles = {
  item: cva({
    base: {
      boxSizing: 'border-box',
      minWidth: '0',
      flexShrink: 0,
      paddingInline: 'inset.sm',
    },
    variants: {
      gridSize: {
        3: { width: '1/3' },
        4: { width: '1/4' },
        6: { width: '1/6' },
      },
    },
  }),
};

export default Grid;
