import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/components/**/index.stories.tsx'],
  addons: ['@storybook/addon-docs'],
  framework: '@storybook/react-vite',
  typescript: {
    docgenSpecifier: 'typescript-docgen',
  },
  core: {
    disableTelemetry: true,
  },
};

export default config;
