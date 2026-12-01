import type { Meta, StoryObj } from '@storybook/react-vite';
import MusicLibraryIcon from '.';

const meta = {
  title: 'components/parts/Icons/MusicLibraryIcon',
  component: MusicLibraryIcon,
  args: {
    className: '',
    viewBox: '0 0 24 24',
    fill: '#3f51b5',
    style: { width: '64px', height: '64px' },
    'aria-label': 'Music library',
    role: 'img',
  },
  argTypes: {
    fill: { control: 'color' },
    style: { control: false },
  },
} satisfies Meta<typeof MusicLibraryIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
