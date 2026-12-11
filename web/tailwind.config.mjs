/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#0F5132',
          'green-deep': '#0A3D26',
          'green-soft': '#1E6B45',
          'green-leaf': '#2D8A5C',
          petrol: '#0B3C49',
          'petrol-deep': '#072A33',
          'petrol-soft': '#146277',
          gold: '#C9A24B',
          'gold-soft': '#D4B56A',
          'gold-deep': '#A8842F',
          cream: '#F7F4EE',
          sand: '#EDE6D9',
          ink: '#12231C',
          muted: '#5C6B64',
        },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'Tahoma', 'sans-serif'],
        display: ['"Noto Kufi Arabic"', '"IBM Plex Sans Arabic"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(15, 81, 50, 0.18)',
        card: '0 8px 30px -10px rgba(11, 60, 73, 0.14)',
        glow: '0 0 0 1px rgba(201, 162, 75, 0.25), 0 12px 40px -16px rgba(15, 81, 50, 0.35)',
      },
      backgroundImage: {
        'leaf-pattern':
          "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 8c8 6 12 14 12 22s-4 16-12 22c-8-6-12-14-12-22s4-16 12-22z' fill='%230F5132' fill-opacity='0.04'/%3E%3C/svg%3E\")",
        'hero-mesh':
          'radial-gradient(ellipse at 20% 20%, rgba(45,138,92,0.25), transparent 50%), radial-gradient(ellipse at 80% 0%, rgba(201,162,75,0.18), transparent 45%), radial-gradient(ellipse at 50% 100%, rgba(11,60,73,0.35), transparent 55%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(28px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-14px) scale(1.04)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'soft-pulse': {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.06)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) both',
        float: 'float 7s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        shimmer: 'shimmer 3s linear infinite',
        'soft-pulse': 'soft-pulse 4s ease-in-out infinite',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
