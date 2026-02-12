/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Brand Colors
        primary: {
          DEFAULT: '#1b2159', // Main heading color
          dark: '#0f1338',
          light: '#2a3171',
        },
        secondary: {
          DEFAULT: '#cb1337', // Icons, buttons, accents
          dark: '#a00f2c',
          light: '#ef0d33',
        },
        // Background Colors
        background: {
          DEFAULT: '#ffffff', // White background
          light: '#f9fafb',
          accent: 'rgba(239, 13, 51, 0.15)', // Light red background
          overlay: 'rgba(27, 33, 89, 0.05)',
        },
        // Text Colors
        text: {
          DEFAULT: '#000000', // Black text
          primary: '#1b2159', // Primary text color
          secondary: '#4b5563',
          light: '#6b7280',
          white: '#ffffff',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        heading: ['Poppins', 'Inter', 'sans-serif'],
      },
      textShadow: {
        'heading': '2px 2px 4px rgba(255, 255, 255, 0.8), -1px -1px 2px rgba(255, 255, 255, 0.5)',
      },
    },
  },
  plugins: [
    function({ addUtilities }) {
      const newUtilities = {
        '.text-shadow-heading': {
          textShadow: '2px 2px 4px rgba(255, 255, 255, 0.8), -1px -1px 2px rgba(255, 255, 255, 0.5)',
        },
      }
      addUtilities(newUtilities)
    }
  ],
}
