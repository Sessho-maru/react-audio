import type { Meta, StoryObj } from '@storybook/react-vite';
import { withPlayerContext } from '../../../../.storybook/decorators';
import AppTemplate from '.';

const meta = {
  title: 'components/templates/AppTemplate',
  component: AppTemplate,
  decorators: [withPlayerContext],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof AppTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
