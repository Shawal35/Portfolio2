// Every color is a CSS variable (see src/index.css) so the dark and light
// themes stay in sync and Tailwind's opacity modifiers keep working.
const color = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: color('bg'),
        surface: color('surface'),
        raised: color('raised'),
        line: color('line'),
        ink: color('ink'),
        muted: color('muted'),
        accent: color('accent'),
        accent2: color('accent-2'),
        warm: color('warm'),
        'on-accent': color('on-accent'),
      },
      fontFamily: {
        display: ['"Sora Variable"', 'Sora', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', '"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        hero: ['clamp(2.5rem, 1.4rem + 5.2vw, 5rem)', { lineHeight: '1.04', letterSpacing: '-0.035em' }],
        title: ['clamp(1.875rem, 1.4rem + 2.2vw, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.03em' }],
        lead: ['clamp(1.0625rem, 1rem + 0.35vw, 1.25rem)', { lineHeight: '1.65' }],
      },
      maxWidth: {
        content: '75rem',
      },
      backgroundImage: {
        'accent-gradient':
          'linear-gradient(120deg, rgb(var(--c-accent)), rgb(var(--c-accent-2)))',
      },
      boxShadow: {
        glass:
          '0 1px 0 0 rgb(255 255 255 / 0.04) inset, 0 12px 32px -16px rgb(var(--c-shadow) / 0.55), 0 2px 6px -2px rgb(var(--c-shadow) / 0.35)',
        glow: '0 0 0 1px rgb(var(--c-accent) / 0.25), 0 18px 48px -18px rgb(var(--c-accent) / 0.45)',
        button: '0 10px 30px -10px rgb(var(--c-accent-2) / 0.6)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'blob-a': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(6%, 8%, 0) scale(1.12)' },
        },
        'blob-b': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1.08)' },
          '50%': { transform: 'translate3d(-8%, -6%, 0) scale(0.95)' },
        },
        marquee: {
          from: { transform: 'translate3d(0, 0, 0)' },
          to: { transform: 'translate3d(-50%, 0, 0)' },
        },
        'gradient-pan': {
          from: { backgroundPosition: '0% 50%' },
          to: { backgroundPosition: '200% 50%' },
        },
        caret: {
          '0%, 45%': { opacity: '1' },
          '50%, 95%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(0, -12px, 0) rotate(8deg)' },
        },
        'scroll-dot': {
          '0%': { transform: 'translate3d(0, 0, 0)', opacity: '0' },
          '30%': { opacity: '1' },
          '100%': { transform: 'translate3d(0, 12px, 0)', opacity: '0' },
        },
        shimmer: {
          from: { transform: 'translate3d(-100%, 0, 0)' },
          to: { transform: 'translate3d(100%, 0, 0)' },
        },
      },
      animation: {
        'blob-a': 'blob-a 22s ease-in-out infinite',
        'blob-b': 'blob-b 28s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
        'gradient-pan': 'gradient-pan 9s linear infinite',
        caret: 'caret 1s steps(1) infinite',
        float: 'float 7s ease-in-out infinite',
        'scroll-dot': 'scroll-dot 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        shimmer: 'shimmer 1.6s linear infinite',
      },
    },
  },
  plugins: [],
};
