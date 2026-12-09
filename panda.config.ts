import { defineConfig } from '@pandacss/dev';

export default defineConfig({
  presets: ['@pandacss/preset-base', '@pandacss/preset-panda'],
  preflight: true,
  include: ['./src/**/*.{js,jsx,ts,tsx}'],
  exclude: [],
  theme: {
    extend: {
      tokens: {
        colors: {
          orange: {
            DEFAULT: { value: '#f4511c' },
          },
          amber: {
            DEFAULT: { value: '#ffab40' },
          },
          blue: {
            DEFAULT: { value: '#2196f3' }
          },
          red: {
            DEFAULT: { value: '#EF3E2F' },
          },
          indigo: {
            DEFAULT: { value: '#3f51b5' },
          },
          lightIndigo: {
            DEFAULT: { value: '#e8eaf6' },
          },
          darkIndigo: {
            DEFAULT: { value: '#5F75F166' },
          },
          lightGrey: {
            DEFAULT: { value: '#E8E8E8' },
          },
        },
        spacing: {
          inset: {
            lg: {
              value: '72px',
            },
            md: {
              value: '24px',
            },
            sm: {
              value: '12px',
            },
            xs: {
              value: '6px',
            },
          },
        },
        borders: {
          border: {
            default: {
              value: '1.3px solid {colors.app.primary}',
            },
            focus: {
              button: {
                value: '3px solid {colors.app.secondary}',
              },
            },
          },
        },
        radii: {
          circle: {
            value: '999px'
          },
          rect: {
            value: '0px',
          },
          amulet: {
            value: '15px'
          }
        }
      },
      semanticTokens: {
        colors: {
          app: {
            primary: { value: '{colors.orange}' },
            secondary: { value: '{colors.indigo}' },
            tertiary: { value: '{colors.blue}' },
            accent: { value: '{colors.amber}' },
            destructive: { value: '{colors.red}' },
            icon: { value: '{colors.lightGrey}' },
          },
          background: {
            aside: { value: '{colors.lightIndigo}' },
          },
        },
      },
    },
  },
  outdir: 'styled-system',
});
