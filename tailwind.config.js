module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
        animation: {
    'slide-in': 'slideIn 0.3s ease-out',
  },
  colors: {
    gold: '#FFD700',
  },
  keyframes: {
    slideIn: {
      '0%': { transform: 'translateX(100%)' },
      '100%': { transform: 'translateX(0)' },
    },
  },
    },
  },
  plugins: [],
};
