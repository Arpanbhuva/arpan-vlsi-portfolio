/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#04070D',
        navy: '#070B14',
        silicon: '#0B1221',
        cyanAccent: 'var(--accent-primary, #00F0FF)',
        violetAccent: 'var(--accent-secondary, #8B5CF6)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 24px rgba(0, 240, 255, 0.25)',
        'glow-violet': '0 0 24px rgba(139, 92, 246, 0.25)',
      },
    },
  },
  plugins: [],
};
