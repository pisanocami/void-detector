/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0a0a0f',
        surface: { DEFAULT: '#12121a', light: '#1a1a25', elevated: '#222230' },
        border: { subtle: '#2a2a3a', default: '#3a3a4a', accent: '#6366f1' },
        text: { primary: '#f0f0f5', secondary: '#a0a0b0', muted: '#606070' },
        brand: '#6366f1',
        success: '#22c55e',
        warning: '#f59e0b',
        danger: '#ef4444',
        info: '#3b82f6',
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
