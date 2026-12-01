import type { Preview } from '@storybook/react-vite';
import '../src/index.css';
import '../src/waves.css';

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: {
      matchers: {
        color: /(background|color|fill)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      story: {
        inline: false,
      },
    },
    options: {
      storySort: {
        method: 'alphabetical',
      },
    },
  },
};

export default preview;
