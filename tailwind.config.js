/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/renderer/index.html', './src/renderer/src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Nunito',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif'
        ]
      },
      colors: {
        brand: {
          black: '#000000',
          nearBlack: '#0a0a0a',
          darkGray: '#111111',
          cardBg: '#161616',
          borderGray: '#222222',
          borderLight: '#333333'
        }
      },
      borderWidth: {
        0.5: '0.5px'
      },
      boxShadow: {
        'clay-sm': 'inset 0 1px 1px rgba(255, 255, 255, 0.05), 0 2px 4px rgba(0, 0, 0, 0.3)',
        'clay-md': 'inset 0 1px 2px rgba(255, 255, 255, 0.08), 0 8px 16px rgba(0, 0, 0, 0.4)',
        'clay-lg': 'inset 0 2px 4px rgba(255, 255, 255, 0.1), 0 16px 32px rgba(0, 0, 0, 0.5)',
        'glass-hover': '0 0 15px rgba(255, 255, 255, 0.05)'
      },
      backdropBlur: {
        xs: '2px'
      }
    }
  },
  plugins: []
}
