/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0a0e27',
          darker: '#050810',
          card: '#0f1535',
          text: '#e1e8f0',
          textMuted: '#a0aac0',
          cyan: '#00D9FF',
          purple: '#BC00FF',
          blue: '#0080FF',
          neon: {
            cyan: '#00D9FF',
            purple: '#BC00FF',
            blue: '#0080FF',
            pink: '#FF006E'
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0, 217, 255, 0.3)',
        'glow-purple': '0 0 20px rgba(188, 0, 255, 0.3)',
        'glow-blue': '0 0 20px rgba(0, 128, 255, 0.3)',
        'glow-cyan-lg': '0 0 40px rgba(0, 217, 255, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
