import { useSyncExternalStore, type ReactNode } from 'react';
import { token } from '@styled-system/tokens';
import type { GridSize } from '@/components/parts/Grid';

const query = `(width < ${token('breakpoints.lg')})`;

const getSnapshot = () => window.matchMedia(query).matches;

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(query);

  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

type Props = {
  current: GridSize;
  force: GridSize;
  children: (gridSize: GridSize) => ReactNode;
};

const GridLayoutUnderLg = ({ current, force, children }: Props) => {
  const isLgDown = useSyncExternalStore(subscribe, getSnapshot);

  return children(isLgDown ? force : current);
};

export default GridLayoutUnderLg;
