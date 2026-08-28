/** @type {import('tailwindcss').Config} */
const rgb = (v) => `rgb(var(${v}) / <alpha-value>)`;

module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: rgb('--bg'),
        elev: rgb('--bg-elev'),
        sunken: rgb('--bg-sunken'),
        ink: rgb('--text'),
        muted: rgb('--text-muted'),
        faint: rgb('--text-faint'),
        line: rgb('--border'),
        'line-strong': rgb('--border-strong'),
        accent: rgb('--accent'),
        'accent-hover': rgb('--accent-hover'),
        'accent-soft': rgb('--accent-soft'),
        'accent-solid': rgb('--accent-solid'),
        'accent-solid-hover': rgb('--accent-solid-hover'),
        warm: rgb('--warm'),
        encode: rgb('--encode'),
        correspond: rgb('--correspond'),
        siren: rgb('--siren'),
        svf: rgb('--svf'),
        warp: rgb('--warp'),
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        page: 'var(--maxw)',
        prose: '68ch',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
      },
      borderRadius: {
        DEFAULT: 'var(--radius)',
      },
      screens: {
        xs: '420px',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        drift: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.2, 0.7, 0.3, 1) both',
        'fade-in': 'fade-in 0.5s ease both',
        blink: 'blink 1.1s step-end infinite',
        drift: 'drift 6s ease-in-out infinite',
      },
      typography: null,
    },
  },
  plugins: [require('tailwind-scrollbar')],
};
