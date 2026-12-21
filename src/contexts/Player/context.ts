import type { IAudioMetadata } from 'music-metadata';
import { createContext } from 'react';

export type Cue = {
  now: number;
  next: number;
};

export type PlayerContextValue = {
  currentCue: Cue;
  isNowPlaying: boolean;
  isRepeat: boolean;
  nowMetadata: IAudioMetadata | null;
  metadataList: IAudioMetadata[]; 
  updateIsNowPlaying: (boolean: boolean) => void;
  updateIsRepeat: (boolean: boolean) => void;
  togglePlayback: () => void;
  updateCue: (cue: Cue) => void;
  Stop: () => void;
  add: () => void;
  reset: () => void;
};

export const PlayerContext = createContext<PlayerContextValue | null>(null);
