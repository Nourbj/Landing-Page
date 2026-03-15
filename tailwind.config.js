/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        neon: {
          blue: '#4F9CF9',
          cyan: '#00BFFF',
          glow: '#1E90FF',
        },
      },
      animation: {
        'glow-pulse': 'glowPulse 2.5s ease-in-out infinite',
        'bounce-slow': 'bounce 2s infinite',
        'fade-in': 'fadeIn 0.8s ease forwards',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': {
            boxShadow: '0 0 20px rgba(79, 156, 249, 0.4), 0 0 40px rgba(79, 156, 249, 0.2)',
          },
          '50%': {
            boxShadow: '0 0 30px rgba(79, 156, 249, 0.8), 0 0 60px rgba(79, 156, 249, 0.4)',
          },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
}
