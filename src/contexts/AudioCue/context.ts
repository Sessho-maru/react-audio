import { createContext } from 'react';

export type Cue = {
  now: number;
  next: number;
};

export type AudioCueContextValue = {
  currentCue: Cue;
  isNowPlaying: boolean;
  togglePlayback: () => void;
  updateCue: (cue: Cue) => void;
  openAdd: () => void;
  openNew: () => void;
};

export const AudioCueContext = createContext<AudioCueContextValue | null>(null);
