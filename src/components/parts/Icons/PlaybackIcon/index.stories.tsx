import type { Meta, StoryObj } from '@storybook/react-vite';
import PlaybackIcon from '.';

const meta = {
  title: 'components/parts/Icons/PlaybackIcon',
  component: PlaybackIcon,
  args: {
    className: '',
    viewBox: '0 0 24 24',
    fill: '#3f51b5',
    style: { width: '64px', height: '64px' },
    'aria-label': 'Playback',
    role: 'img',
  },
  argTypes: {
    fill: { control: 'color' },
    style: { control: false },
  },
} satisfies Meta<typeof PlaybackIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
