import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ICommonTagsResult } from 'music-metadata';
import AudioCard from '.';

const metadata: ICommonTagsResult = {
  title: 'Sample track',
  artist: 'Sample artist',
  album: 'Sample album',
  track: { no: 1, of: 1 },
  disk: { no: 1, of: 1 },
  movementIndex: { no: null, of: null },
};

const picture = {
  format: 'image/svg+xml',
  data: new TextEncoder().encode(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320"><rect width="320" height="320" fill="#3f51b5"/><circle cx="160" cy="160" r="96" fill="#ffab40"/><circle cx="160" cy="160" r="24" fill="#f4511c"/></svg>',
  ),
};

const meta = {
  title: 'components/composites/AudioCard',
  component: AudioCard,
  args: {
    metadata,
  },
  decorators: [
    (Story) => (
      <div style={{ width: '320px', maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <AudioCard {...args} metadata={{ ...args.metadata, picture: [picture] }} />
  ),
} satisfies Meta<typeof AudioCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};