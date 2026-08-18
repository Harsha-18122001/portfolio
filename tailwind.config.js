/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          DEFAULT: '#EFECE6',
          light: '#F6F4EE',
          dark: '#E2DEC',
        },
        rust: {
          DEFAULT: '#C84C32',
          hover: '#B33F2B',
          light: '#E65D45',
        },
        sage: {
          DEFAULT: '#DCE3DB',
          dark: '#CBD4CA',
        },
        dark: {
          slate: '#1C2228',
          card: '#242B32',
          footer: '#181C20',
          border: '#2C343D',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"Space Mono"', 'monospace'],
        sans: ['"Inter"', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
      }
    },
  },
  plugins: [],
}
