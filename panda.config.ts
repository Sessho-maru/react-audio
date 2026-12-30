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
  globalCss: {
    html: {
      // 체크박스·스크롤바·검색창 지우기 버튼 같은 브라우저 기본 UI도 테마에 맞춤
      colorScheme: 'light',
      '&.dark': {
        colorScheme: 'dark',
      },
    },
    body: {
      backgroundColor: 'background.page',
      color: 'app.text',
    },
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
            claude: { value: '#D77757' },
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
            xl: {
              value: '32px',
            },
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
            primary: { value: { base: '{colors.orange}', _dark: '{colors.orange.claude}' } },
            secondary: { value: { base: '{colors.indigo}', _dark: '#5C6BC0' } },
            tertiary: { value: '{colors.blue}' },
            accent: { value: '{colors.amber}' },
            destructive: { value: '{colors.red}' },
            icon: { value: '{colors.lightGrey}' },
            label: { value: { base: '{colors.darkGrey}', _dark: '#9D9D9D' } },
            text: { value: { base: '#000000', _dark: '#CCCCCC' } },
          },
          background: {
            page: { value: { base: '#FFFFFF', _dark: '#1F1F1F' } },
            aside: { value: { base: '{colors.lightIndigo}', _dark: '#181818' } },
            card: { value: { base: '#FFFFFF', _dark: '#3C3C3C' } },
          },
        },
        shadows: {
          card: {
            value: {
              base: '0 2px 2px 0 rgba(0,0,0,0.14), 0 3px 1px -2px rgba(0,0,0,0.12), 0 1px 5px 0 rgba(0,0,0,0.2)',
              _dark:
                'inset 0 1px 0 0 rgba(255,255,255,0.06), 0 2px 4px 0 rgba(0,0,0,0.5), 0 1px 2px 0 rgba(0,0,0,0.6)',
            },
          },
          cardHover: {
            value: {
              base: '0 8px 17px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)',
              _dark:
                'inset 0 1px 0 0 rgba(255,255,255,0.1), 0 8px 20px 0 rgba(0,0,0,0.6), 0 4px 10px 0 rgba(0,0,0,0.5)',
            },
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
