module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}', './pages/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FFFFFF',
        offWhite: '#F7F5F2',
        ink: '#2D3333',
        muted: '#9BA3A0',
        accent: '#D4AF37',
        glassBg: 'rgba(255,255,255,0.6)',
        glassBorder: 'rgba(45,51,51,0.06)',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      container: {
        center: true,
        padding: '2rem',
        screens: {
          'xl': '1300px',
        },
      },
    },
  },
  plugins: [],
}