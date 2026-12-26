/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#12161b',
        surface: '#191f26',
        line: '#2c353f',
        // Form borders need 3:1 contrast against the surface they sit on
        control: '#6b7885',
        paper: '#edeae3',
        muted: '#aab3bd',
        accent: '#93d1b3',
        danger: '#f2a093',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
