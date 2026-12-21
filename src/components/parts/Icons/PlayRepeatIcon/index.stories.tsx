import type { Meta, StoryObj } from '@storybook/react-vite';
import PlayRepeatIcon from '.';

const meta = {
  title: 'components/parts/Icons/PlayRepeatIcon',
  component: PlayRepeatIcon,
  args: {
    className: '',
    viewBox: '0 0 24 24',
    fill: '#3f51b5',
    style: { width: '64px', height: '64px' },
    'aria-label': 'Repeat one',
    role: 'img',
  },
  argTypes: {
    fill: { control: 'color' },
    style: { control: false },
  },
} satisfies Meta<typeof PlayRepeatIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
