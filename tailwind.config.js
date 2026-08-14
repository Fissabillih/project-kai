/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        kai: {
          blue: '#1D3557',
          navy: '#0E2238',
          orange: '#EE6422',
          'orange-dark': '#D84B0B',
          teal: '#0D9488',
          light: '#F8FAFC',
          card: '#1F2937',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.15)',
        'glass-hover': '0 12px 40px 0 rgba(0, 0, 0, 0.22)',
        'floating': '0 20px 40px -15px rgba(0,0,0,0.2)',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
