/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark mode palette
        'd-bg':        '#080616',
        'd-surface':   '#1A1953',
        'd-accent':    '#162E93',
        'd-highlight': '#2F2FE4',
        // Light mode palette
        'l-bg':        '#F7F8F0',
        'l-accent':    '#9CD5FF',
        'l-secondary': '#7AAACE',
        'l-text':      '#355872',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'aurora-drift':   'aurora-drift 14s ease-in-out infinite alternate',
        'aurora-drift-2': 'aurora-drift 18s ease-in-out infinite alternate-reverse',
        'aurora-drift-3': 'aurora-drift 22s ease-in-out infinite alternate',
        'aurora-drift-4': 'aurora-drift-2 26s ease-in-out infinite alternate',
        'aurora-pulse':   'aurora-pulse 6s ease-in-out infinite',
        'particle-float': 'particle-float 8s ease-in-out infinite',
        'scan-line':      'scan-line 8s linear infinite',
      },
      keyframes: {
        'aurora-drift': {
          '0%':   { transform: 'translate(0%, 0%) scale(1)' },
          '100%': { transform: 'translate(6%, 4%) scale(1.1)' },
        },
        'aurora-drift-2': {
          '0%':   { transform: 'translate(0%, 0%) scale(1.05) rotate(0deg)' },
          '50%':  { transform: 'translate(-4%, 3%) scale(1) rotate(3deg)' },
          '100%': { transform: 'translate(5%, -3%) scale(1.08) rotate(-2deg)' },
        },
        'aurora-pulse': {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%':      { opacity: '0.8', transform: 'scale(1.06)' },
        },
        'particle-float': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)', opacity: '0.4' },
          '33%':      { transform: 'translateY(-18px) translateX(6px)',  opacity: '0.7' },
          '66%':      { transform: 'translateY(-8px)  translateX(-6px)', opacity: '0.5' },
        },
        'scan-line': {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
    },
  },
  plugins: [],
}

