import { defineConfig } from '@pandacss/dev';

export default defineConfig({
  presets: ['@pandacss/preset-base', '@pandacss/preset-panda'],
  preflight: true,
  include: ['./src/**/*.{js,jsx,ts,tsx}'],
  exclude: [],
  globalFontface: {
    Codetta: [
      {
        src: 'url("/fonts/Codetta/Codetta-Regular.ttf") format("truetype")',
        fontWeight: '400',
        fontStyle: 'normal',
        fontDisplay: 'swap',
      },
      {
        src: 'url("/fonts/Codetta/Codetta-Italic.ttf") format("truetype")',
        fontWeight: '400',
        fontStyle: 'italic',
        fontDisplay: 'swap',
      },
      {
        src: 'url("/fonts/Codetta/Codetta-Bold.ttf") format("truetype")',
        fontWeight: '700',
        fontStyle: 'normal',
        fontDisplay: 'swap',
      },
      {
        src: 'url("/fonts/Codetta/Codetta-BoldItalic.ttf") format("truetype")',
        fontWeight: '700',
        fontStyle: 'italic',
        fontDisplay: 'swap',
      },
    ],
    Hahmlet: Object.entries({
      Thin: '100',
      ExtraLight: '200',
      Light: '300',
      Regular: '400',
      Medium: '500',
      SemiBold: '600',
      Bold: '700',
      ExtraBold: '800',
      Black: '900',
    }).map(([name, fontWeight]) => ({
      src: `url("/fonts/Hahmlet/static/Hahmlet-${name}.ttf") format("truetype")`,
      fontWeight,
      fontStyle: 'normal',
      fontDisplay: 'swap' as const,
    })),
  },
  theme: {
    extend: {
      tokens: {
        fonts: {
          default: { value: 'Codetta, Hahmlet, ui-monospace, monospace' },
          label: { value: 'ui-monospace' },
        },
        colors: {
          orange: {
            DEFAULT: { value: '#f4511c' },
          },
          amber: {
            DEFAULT: { value: '#ffab40' },
          },
          blue: {
            DEFAULT: { value: '#039be5' },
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
          darkGrey: {
            DEFAULT: { value: '#4A5565' },
          },
        },
        spacing: {
          inset: {
            '2xl': {
              value: '72px',
            },
            lg: {
              value: '48px',
            },
            md: {
              value: '24px',
            },
            sm: {
              value: '12px',
            },
            xs: {
              value: '8px',
            },
          },
          gap: {
            lg: {
              value: '18px',
            },
            sm: {
              value: '8px',
            },
            xs: {
              value: '4px',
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
            value: '999px',
          },
          rect: {
            value: '0px',
          },
          amulet: {
            value: '15px',
          },
        },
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
            label: { value: '{colors.darkGrey}' },
          },
          background: {
            aside: { value: '{colors.lightIndigo}' },
          },
        },
      },
      keyframes: {
        loadingDot: {
          '0%, 50%, 100%': { opacity: 0.3 },
          '15%': { opacity: 1 },
        },
      },
    },
  },
  outdir: 'styled-system',
});
