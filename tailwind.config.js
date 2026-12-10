/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:           'var(--bg)',
        surface:      'var(--surface)',
        'surface-card': 'var(--surface-card)',
        border:       'var(--border)',
        'border-subtle': 'var(--border-subtle)',
        text:         'var(--text)',
        muted:        'var(--muted)',
        accent:       'var(--accent)',
      },
      fontFamily: {
        sans: ['Inter', '"Inter Fallback"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"JetBrains Mono Fallback"', '"Space Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: {
        container: '1100px',
      },
      screens: {
        xs: '375px',
      },
    },
  },
  plugins: [],
};
