/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    '../mf_provider/src/**/*.{js,ts,jsx,tsx}',
    '../mf_linkedin_provider/src/**/*.{js,ts,jsx,tsx}',
    '../mf_github_provider/src/**/*.{js,ts,jsx,tsx}',
  ],
  safelist: [
    {
      pattern: /^(flex|flex-col|items-center|justify-center|h-screen|mb-5|relative|transition-all|duration-300|w-full|transition-opacity|text-5xl|text-white|animate-gradient-flow|animate-fade-in-up)$/,
    },
    {
      pattern: /^w-\[.+\]$/,
    },
    {
      pattern: /^bg-\[.+\]$/,
    },
    {
      pattern: /^bg-\[length:.+\]$/,
    },
  ],
  theme: {
    extend: {
      animation: {
        'gradient-flow': 'gradientFlow 6s ease infinite',
        'fade-in-up': 'fadeInUp 1s ease-out',
      },
      keyframes: {
        gradientFlow: {
          '0%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
          '100%': { 'background-position': '0% 50%' },
        },
        fadeInUp: {
          'from': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          'to': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
    },
  },
  plugins: [],
};

