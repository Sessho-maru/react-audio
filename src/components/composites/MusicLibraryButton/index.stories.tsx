import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import MusicLibraryButton from '.';

const meta = {
  title: 'components/composites/MusicLibraryButton',
  component: MusicLibraryButton,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    onAdd: fn().mockName('onAdd'),
    onNew: fn().mockName('onNew'),
  },
} satisfies Meta<typeof MusicLibraryButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
