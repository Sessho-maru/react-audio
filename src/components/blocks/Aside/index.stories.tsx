import type { Meta, StoryObj } from '@storybook/react-vite';
import Aside from '.';

const meta = {
  title: 'components/blocks/Aside',
  component: Aside,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '240px', height: '100vh' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Aside>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
