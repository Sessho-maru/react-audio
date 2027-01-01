import type { IAudioMetadata } from 'music-metadata';
import { createContext } from 'react';

export type Track = {
  id: string;
  file: File;
  metadata: IAudioMetadata;
  coverUrl: string | null;
};

export type PlayerContextValue = {
  nowIndex: number;
  isNowPlaying: boolean;
  isRepeat: boolean;
  tracks: Track[];
  nowTrack: Track | null;
  queue: number[];
  isLibraryLoading: boolean;
  updateIsNowPlaying: (boolean: boolean) => void;
  updateIsRepeat: (boolean: boolean) => void;
  togglePlayback: () => void;
  play: (cardIndex: number) => void;
  stop: () => void;
  toggleQueue: (cardIndex: number) => void;
  add: () => void;
  reset: () => void;
};

export const PlayerContext = createContext<PlayerContextValue | null>(null);
