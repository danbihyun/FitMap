/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        mint: '#89D5C9',
        grayText: '#949494',
        pageBg: '#FDFDFD',
        whitePure: '#FFFFFF',
      },
      keyframes: {
        pop: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '60%': { transform: 'scale(1.05)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        fadeUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        pop: 'pop 0.5s ease-out',
        fadeUp: 'fadeUp 0.6s ease-out 0.15s both',
      },
      borderRadius: {
        btn: '9999px',
      },
    },
  },
  plugins: [],
}
