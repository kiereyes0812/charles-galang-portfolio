/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'void': '#030308',
        'deep-space': '#080818',
        'nebula-blue': '#0a0a2e',
        'cosmic-blue': '#0d1b4b',
        'electric-blue': '#1a6fff',
        'neon-blue': '#4dc3ff',
        'violet-deep': '#1a0533',
        'violet-mid': '#3d0e6e',
        'violet-bright': '#8b2fc9',
        'violet-neon': '#c84dff',
        'star-white': '#e8f4ff',
        'aurora': '#6efff8',
      },
      fontFamily: {
        'display': ['var(--font-display)', 'serif'],
        'body': ['var(--font-body)', 'sans-serif'],
        'mono': ['var(--font-mono)', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'twinkle': 'twinkle 3s ease-in-out infinite',
        'orbit': 'orbit 20s linear infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(139, 47, 201, 0.5)' },
          '50%': { boxShadow: '0 0 60px rgba(139, 47, 201, 0.9), 0 0 100px rgba(77, 195, 255, 0.3)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.3', transform: 'scale(0.8)' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg) translateX(120px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(120px) rotate(-360deg)' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      backgroundImage: {
        'galaxy': 'radial-gradient(ellipse at 20% 50%, #1a0533 0%, #080818 40%, #030308 100%)',
        'nebula': 'radial-gradient(ellipse at 80% 20%, #0d1b4b 0%, transparent 50%)',
      },
    },
  },
  plugins: [],
};
