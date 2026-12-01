import type { Meta, StoryObj } from '@storybook/react-vite';
import { withPlayerContext } from '../../../../.storybook/decorators';
import Control from '.';

const meta = {
  title: 'components/blocks/Control',
  component: Control,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    withPlayerContext,
    (Story) => (
      <div style={{ height: '110px' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Control>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
