import type { Meta, StoryObj } from '@storybook/react-vite';
import { withPlayerContext } from '../../../../.storybook/decorators';
import Contents from '.';

const meta = {
  title: 'components/blocks/Contents',
  component: Contents,
  decorators: [withPlayerContext],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Contents>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
