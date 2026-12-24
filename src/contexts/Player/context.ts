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
  updateCue: (cue: Cue) => void;
  updateIsNowPlaying: (boolean: boolean) => void;
  updateIsRepeat: (boolean: boolean) => void;
  togglePlayback: () => void;
  play: (cardIndex: number) => void;
  stop: () => void;
  add: () => void;
  reset: () => void;
};

export const PlayerContext = createContext<PlayerContextValue | null>(null);
