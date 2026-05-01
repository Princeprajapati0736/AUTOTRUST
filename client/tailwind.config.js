/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        primary: {
          light: '#203957',
          DEFAULT: '#001B39', // Cars24 Deep Blue
        },
        accent: {
          light: '#F89045',
          DEFAULT: '#Ef6A25', // Cars24 Orange CTA
          dark: '#D1581A',
        },
        verified: {
          light: '#E6F5EC',
          DEFAULT: '#00BFA5', // Green for trusted banners
        },
        pending: {
          light: '#FFF4E5',
          DEFAULT: '#FF9800',
        },
        danger: {
          light: '#FEE2E2',
          DEFAULT: '#EF4444',
        },
        surface: {
          2: '#FFFFFF',
          DEFAULT: '#F4F5F7', // Cars24 grey base background
        },
        card: '#FFFFFF',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'pulse-dot': 'pulse-dot 1.4s infinite ease-in-out both',
      },
      keyframes: {
        fadeIn: {
          'from': { opacity: '0', transform: 'translateY(8px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-dot': {
          '0%, 80%, 100%': { transform: 'scale(0)', opacity: '0.5' },
          '40%': { transform: 'scale(1)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
