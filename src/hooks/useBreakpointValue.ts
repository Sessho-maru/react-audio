import { useSyncExternalStore } from 'react';
import { token } from '@styled-system/tokens';

type BreakpointValues<T> = {
  base: T;
  lgDown: T;
};

const query = `(width < ${token('breakpoints.lg')})`;

const getSnapshot = () => window.matchMedia(query).matches;

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(query);

  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

export const useBreakpointValue = <const T>({ base, lgDown }: BreakpointValues<T>): T => {
  const isLgDown = useSyncExternalStore(subscribe, getSnapshot);

  return isLgDown ? lgDown : base;
};
