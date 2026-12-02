import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./components/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'Menlo', 'monospace'],
      },
      colors: {
        // Brand emerald (see DESIGN.md): the only chromatic colour. Overrides Tailwind's emerald scale.
        emerald: {
          50: '#f0fdf6',
          100: '#d6f5e6',
          200: '#b4e8cf',
          300: '#6edcaa',
          400: '#3ecf8e',
          500: '#24b47e',
          600: '#1a9c6c',
          700: '#0f6e56',
        },
        ink: {
          DEFAULT: '#171717',
          soft: '#404040',
          mute: '#707070',
          faint: '#9a9a9a',
        },
        night: {
          DEFAULT: '#0d1a12', // deep green-black from the brand guidelines
          raised: '#13241a',
          line: '#1f3327',
        },
        hairline: {
          DEFAULT: '#e6e6e6',
          strong: '#cfcfcf',
        },
        canvas: { soft: '#fafafa' },
      },
      borderRadius: { sm: '6px', lg: '12px' },
      letterSpacing: { display: '-0.035em', tight2: '-0.02em' },
      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(6px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: { 'fade-up': 'fade-up 0.3s ease both' },
      boxShadow: {
        pane: '0 1px 2px rgba(0,0,0,0.04), 0 12px 32px rgba(13,26,18,0.10), 0 32px 64px rgba(13,26,18,0.08)',
        lift: '0 8px 24px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
}
export default config
