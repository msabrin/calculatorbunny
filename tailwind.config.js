/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Inter', 'sans-serif'],
      },
      colors: {
        rose: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
        },
        pink: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
        },
        fuchsia: {
          200: '#f0abfc',
          300: '#e879f9',
          400: '#d946ef',
        },
        purple: {
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'gradient-shift': 'gradientShift 12s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-18px) rotate(5deg)' },
          '66%': { transform: 'translateY(-8px) rotate(-3deg)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(244, 114, 182, 0.15), 0 0 0 1px rgba(255,255,255,0.3)',
        'glass-lg': '0 25px 50px rgba(244, 114, 182, 0.25), 0 0 0 1px rgba(255,255,255,0.4)',
        'btn': '0 4px 15px rgba(244, 114, 182, 0.3)',
        'btn-op': '0 4px 20px rgba(236, 72, 153, 0.5)',
        'display': 'inset 0 2px 20px rgba(0,0,0,0.15), inset 0 0 0 1px rgba(255,255,255,0.1)',
        'sticker': '0 8px 30px rgba(244, 114, 182, 0.4), 0 2px 8px rgba(0,0,0,0.15)',
        'glow': '0 0 20px rgba(244, 114, 182, 0.6)',
      },
      backdropBlur: {
        'xs': '2px',
        'glass': '20px',
        'glass-xl': '40px',
      },
    },
  },
  plugins: [],
}
