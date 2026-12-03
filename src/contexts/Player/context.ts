import type { IAudioMetadata } from 'music-metadata';
import { createContext } from 'react';

export type Cue = {
  now: number;
  next: number;
};

export type PlayerContextValue = {
  currentCue: Cue;
  isNowPlaying: boolean;
  nowMetadata: IAudioMetadata | null;
  metadataList: IAudioMetadata[]; 
  togglePlayback: () => void;
  updateCue: (cue: Cue) => void;
  add: () => void;
  reset: () => void;
};

export const PlayerContext = createContext<PlayerContextValue | null>(null);
