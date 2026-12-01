import { createContext } from 'react';

export type Cue = {
  now: number;
  next: number;
};

export type PlayerContextValue = {
  currentCue: Cue;
  isNowPlaying: boolean;
  togglePlayback: () => void;
  updateCue: (cue: Cue) => void;
  openAdd: () => void;
  openNew: () => void;
};

export const PlayerContext = createContext<PlayerContextValue | null>(null);
