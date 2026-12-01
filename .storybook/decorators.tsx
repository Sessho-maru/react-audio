import type { Decorator } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { PlayerContext, type PlayerContextValue } from '../src/contexts/Player/context';

const player: PlayerContextValue = {
  currentCue: { now: 0, next: 0 },
  isNowPlaying: false,
  togglePlayback: fn().mockName('togglePlayback'),
  updateCue: fn().mockName('updateCue'),
  openAdd: fn().mockName('openAdd'),
  openNew: fn().mockName('openNew'),
};

export const withPlayerContext: Decorator = (Story) => (
  <PlayerContext value={player}>
    <Story />
  </PlayerContext>
);
