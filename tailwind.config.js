/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0c0e12',
          surface: '#13161c',
          card: '#181c24',
          border: '#232834',
          'border-light': '#2f3646',
          text: '#f8fafc',
          muted: '#94a3b8',
          subtle: '#64748b',
        },
        light: {
          bg: '#f8f9fc',
          surface: '#ffffff',
          card: '#ffffff',
          border: '#e2e8f0',
          'border-light': '#cbd5e1',
          text: '#0f172a',
          muted: '#64748b',
          subtle: '#94a3b8',
        },
        accent: {
          DEFAULT: '#6366f1', // Indigo / muted violet-blue
          hover: '#4f46e5',
          light: '#818cf8',
          dark: '#4338ca',
          subtle: 'rgba(99, 102, 241, 0.1)',
          'subtle-dark': 'rgba(99, 102, 241, 0.15)',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-subtle': 'pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        }
      }
    },
  },
  plugins: [],
}
