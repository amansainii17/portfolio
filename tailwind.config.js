/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4f2fd',
          100: '#e9e6fa',
          200: '#d4cef5',
          300: '#b5aaec',
          400: '#9283df',
          500: '#7765cf',
          600: '#6558b5',
          700: '#54489a',
          800: '#463d7e',
          900: '#3a3366',
        },
        ink: '#1a1a2e',
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(26,26,46,.04), 0 8px 24px -8px rgba(26,26,46,.08)',
        lift: '0 2px 4px rgba(26,26,46,.04), 0 18px 40px -12px rgba(101,88,181,.25)',
      },
      keyframes: {
        blob: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(30px,-20px) scale(1.08)' },
          '66%': { transform: 'translate(-20px,20px) scale(.95)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        blob: 'blob 14s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
