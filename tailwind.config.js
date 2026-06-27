/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkbg: 'var(--color-darkbg)', // Dynamic forest green or midnight blue
        primary: 'var(--color-primary)', // Dynamic emerald or space blue
        accent: 'var(--color-accent)', // Dynamic mint or neon blue
        glow: 'var(--color-glow)', // Dynamic lime or cyan
        cardbg: 'var(--color-cardbg)', // Dynamic card glass opacity background
        sand: '#eae7dc', // Static sand accent
        cream: 'var(--color-text-title)', // Dynamic title text (cream or white)
        sage: 'var(--color-text-body)', // Dynamic body text (sage green or slate blue)
        inputbg: 'var(--color-inputbg)', // Dynamic text input background
        navbg: 'var(--color-navbg)', // Dynamic navbar background
        'border-subtle': 'var(--color-border-subtle)', // Dynamic subtle border color
        'border-strong': 'var(--color-border-strong)', // Dynamic strong border color
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
        display: ['Syne', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 15s linear infinite',
        'float-slow': 'float 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-15px) scale(1.02)' },
        }
      }
    },
  },
  plugins: [],
}
