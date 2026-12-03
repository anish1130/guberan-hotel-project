/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#070C18',
          900: '#0B1325',
          850: '#0F1A33',
          800: '#152445',
          700: '#1D325E',
          600: '#2A4680',
          500: '#3D61A8',
        },
        gold: {
          50: '#FCF9EE',
          100: '#F7F1D9',
          200: '#EFE1B0',
          300: '#E5CD82',
          400: '#DAB857',
          500: '#C5A038',
          600: '#B08826',
          700: '#8C6819',
          800: '#694B14',
          900: '#4A340F',
        },
        cream: {
          50: '#FCFAF7',
          100: '#F7F3EB',
          200: '#EFE8DA',
          300: '#E3DAC5',
          400: '#D5C8AD',
        },
        charcoal: {
          900: '#121417',
          800: '#1E2229',
          700: '#2D333D',
          600: '#4B5563',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(11, 19, 37, 0.06), 0 2px 6px -1px rgba(11, 19, 37, 0.04)',
        'premium': '0 12px 36px -4px rgba(11, 19, 37, 0.12), 0 4px 12px -2px rgba(11, 19, 37, 0.06)',
        'gold-glow': '0 0 25px -3px rgba(197, 160, 56, 0.35)',
        'elevated': '0 20px 40px -15px rgba(11, 19, 37, 0.18)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        }
      }
    },
  },
  plugins: [],
}
