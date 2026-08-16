/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#bae0fd',
          300: '#7cc8fc',
          400: '#36affa',
          500: '#0c94eb',
          600: '#0075ce',
          700: '#015da7',
          800: '#064f8a',
          900: '#0b4272',
          950: '#072a4b',
        },
        erp: {
          bg: '#f4f6f9',
          card: '#ffffff',
          border: '#cbd5e1',
          header: '#1e293b',
          sidebar: '#0f172a',
          sidebarHover: '#1e293b',
          sidebarActive: '#2563eb',
        }
      },
      fontSize: {
        '2xs': '0.6875rem',
      }
    },
  },
  plugins: [],
}
