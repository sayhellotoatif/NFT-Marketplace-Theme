/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0C66EE',
        'primary-light': '#D6E5FF',
        'primary-accent': '#52B788',
        'primary-gradient-start': '#FF9B42',
        'primary-gradient-end': '#FF4444',
        'dark-surface': '#121832',
        'dark-surface-end': '#1D2447',
        surface: '#FFFFFF',
        'surface-subtle': '#F8F9FA',
        'text-primary': '#23262F',
        'text-secondary': '#777F91',
        'text-placeholder': '#B2B9C8',
        'text-light': '#FFFFFF',
        'border-subtle': '#EDEDED',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['48px', { lineHeight: '1.2', fontWeight: '700' }],
        'h2': ['24px', { lineHeight: '1.3', fontWeight: '700' }],
        'h3': ['18px', { lineHeight: '1.4', fontWeight: '600' }],
        'body': ['14px', { lineHeight: '1.6', fontWeight: '400' }],
        'caption': ['12px', { lineHeight: '1.5', fontWeight: '400' }],
      },
      spacing: {
        '4.5': '18px',
        '18': '72px',
        '22': '88px',
      },
      borderRadius: {
        'xl': '16px',
        '2xl': '24px',
        '3xl': '32px',
      },
      boxShadow: {
        'nft-sm': '0px 4px 10px rgba(0,0,0,0.05)',
        'nft-md': '0px 6px 16px rgba(0,0,0,0.08)',
        'nft-lg': '0px 10px 24px rgba(0,0,0,0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-in-out',
        'scale-in': 'scaleIn 0.2s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}