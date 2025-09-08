module.exports = {
  darkMode: 'class',
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app/**/*.{js,vue,ts}",
    "./nuxt.config.{js,ts}",
    "./app.vue"
  ],
  theme: {
    extend: {
      animation: {
        'gradient-shift': 'gradient-shift 4s ease infinite',
        'slide-down': 'slide-down 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'checkmark': 'checkmark 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        'float': 'float 2s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite'
      },
      keyframes: {
        'gradient-shift': {
          '0%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' }, 
          '100%': { 'background-position': '0% 50%' }
        },
        'slide-down': {
          'from': { 
            transform: 'translateY(-30px) scale(0.95)',
            opacity: '0'
          },
          'to': {
            transform: 'translateY(0) scale(1)', 
            opacity: '1'
          }
        },
        'checkmark': {
          '0%': {
            transform: 'translate(-50%, -50%) scale(0) rotate(180deg)',
            opacity: '0'
          },
          '100%': {
            transform: 'translate(-50%, -50%) scale(1) rotate(0deg)',
            opacity: '1'
          }
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        'pulse-glow': {
          '0%, 100%': { 'box-shadow': '0 0 20px rgba(139, 92, 246, 0.3)' },
          '50%': { 'box-shadow': '0 0 30px rgba(139, 92, 246, 0.6)' }
        }
      }
    }
  },
  plugins: []
}
