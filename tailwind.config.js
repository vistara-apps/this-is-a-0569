/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'hsl(210, 70%, 96%)',
          100: 'hsl(210, 70%, 90%)',
          200: 'hsl(210, 70%, 80%)',
          300: 'hsl(210, 70%, 70%)',
          400: 'hsl(210, 70%, 60%)',
          500: 'hsl(210, 70%, 50%)',
          600: 'hsl(210, 70%, 40%)',
          700: 'hsl(210, 70%, 30%)',
          800: 'hsl(210, 70%, 20%)',
          900: 'hsl(210, 70%, 10%)',
        },
        accent: {
          50: 'hsl(140, 60%, 95%)',
          100: 'hsl(140, 60%, 85%)',
          200: 'hsl(140, 60%, 75%)',
          300: 'hsl(140, 60%, 65%)',
          400: 'hsl(140, 60%, 55%)',
          500: 'hsl(140, 60%, 45%)',
          600: 'hsl(140, 60%, 35%)',
          700: 'hsl(140, 60%, 25%)',
          800: 'hsl(140, 60%, 15%)',
          900: 'hsl(140, 60%, 5%)',
        },
        surface: 'hsl(0, 0%, 100%)',
        border: 'hsl(210, 30%, 85%)',
        background: 'hsl(210, 30%, 98%)',
        foreground: 'hsl(210, 30%, 20%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(210, 30%, 15%, 0.12)',
        'focus': '0 0 0 3px hsla(210, 70%, 50%, 0.6)',
      },
      animation: {
        'fadeIn': 'fadeIn 0.25s ease-out',
        'slideUp': 'slideUp 0.25s ease-out',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}