/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        surface: '#ffffff',
        'surface-variant': '#e2e8f0',
        background: '#f8fafc',
        primary: '#0d1b3e',
        secondary: '#f36c21',
        'on-background': '#0f172a',
        'on-surface-variant': '#475569',
        'outline-variant': '#cbd5e1',
      },
      spacing: {
        'margin-desktop': '2rem',
        'stack-lg': '3rem',
      },
      maxWidth: {
        'container-max': '1280px',
      },
      fontSize: {
        'label-md': ['0.875rem', { lineHeight: '1.25rem' }],
        'body-md': ['1rem', { lineHeight: '1.5rem' }],
        'headline-md': ['1.5rem', { lineHeight: '2rem' }],
        'headline-lg': ['2rem', { lineHeight: '2.5rem' }],
      },
    },
  },
  plugins: [],
};
