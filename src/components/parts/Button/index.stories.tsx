import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import PlaybackIcon from '@/components/parts/Icons/PlaybackIcon';
import Button from '.';

const meta = {
  title: 'components/parts/Button',
  component: Button,
  args: {
    children: 'Button',
    size: 'md',
    priority: 'first',
    shape: 'rect',
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    size: { control: 'select', options: ['lg', 'md', 'sm'] },
    priority: { control: 'select', options: ['first', 'second', 'third'] },
    shape: { control: 'select', options: ['circle', 'rect'] },
    icon: { control: false },
    css: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithIcon: Story = {
  args: {
    children: undefined,
    shape: 'circle',
    icon: (props) => <PlaybackIcon {...props} />,
    'aria-label': 'Play',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};
