/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      colors: {
        // Strict Three-Colour Palette
        navy: {
          DEFAULT: '#0B1628', // Midnight Navy
        },
        pearl: {
          DEFAULT: '#F8FAFC', // Pearl White
        },
        emerald: {
          DEFAULT: '#10B981', // Emerald Green (interactive CTAs, numbers, WhatsApp, View Tariff)
          500: '#10B981',
          600: '#059669',
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        tamil: ['"Noto Sans Tamil"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        'glass-sm': '0 4px 16px -4px rgba(11, 22, 40, 0.06), 0 1px 2px rgba(11, 22, 40, 0.04)',
        'glass': '0 12px 32px -8px rgba(11, 22, 40, 0.10), 0 2px 6px rgba(11, 22, 40, 0.04)',
        'glass-lg': '0 24px 60px -16px rgba(11, 22, 40, 0.16), 0 8px 20px -6px rgba(11, 22, 40, 0.06)',
        'glass-dark': '0 20px 50px -16px rgba(11, 22, 40, 0.45)',
      },
      animation: {
        'fade-in': 'fadeIn 0.35s cubic-bezier(0.23, 1, 0.32, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
