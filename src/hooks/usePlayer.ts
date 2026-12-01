import { useContext } from 'react';
import { PlayerContext } from '@/contexts/Player/context';

export const usePlayer = () => {
  const context = useContext(PlayerContext);

  if (context === null) {
    throw new Error('Out of Context');
  }

  return context;
};
