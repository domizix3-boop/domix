/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)',
        panel: 'var(--panel)',
        paper: 'var(--paper)',
        stone: 'var(--stone)',
        line: 'var(--line)',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        h1: ['clamp(36px, 5.4vw, 64px)', { lineHeight: '1.04', letterSpacing: '-0.025em' }],
        h2: ['clamp(26px, 3.6vw, 40px)', { lineHeight: '1.12', letterSpacing: '-0.02em' }],
      },
      borderRadius: {
        card: '18px',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
      maxWidth: {
        wrap: '1200px',
      },
    },
  },
  plugins: [],
};
