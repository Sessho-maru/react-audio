import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import PlaybackButton from '.';

const meta = {
  title: 'components/composites/PlaybackButton',
  component: PlaybackButton,
  args: {
    onTogglePlayback: fn(),
  },
} satisfies Meta<typeof PlaybackButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
