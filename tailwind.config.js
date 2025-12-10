module.exports = {
  darkMode: 'class',
  content: [
    './*.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      // Animation definitions
      animation: {
        'spin': 'spin 1s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      
      // Keyframes for custom animations
      keyframes: {
        spin: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' }
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.5' }
        }
      },
      
      // Custom colors
      colors: {
        dark: {
          900: '#0a0a0a',
          800: '#1a1a1a',
          700: '#2a2a2a',
        },
        light: {
          400: 'hsl(171, 82%, 64%)', // cyan-400
          500: 'hsl(172, 80%, 57%)',  // cyan-500
          600: 'hsl(142, 72%, 38%)',  // lime-600
        }
      },
      
      // Gradient configuration
      gradientColorStops: theme => ({
        ...theme('colors'),
        'profile-light-start': '#22d3ee', // cyan-400
        'profile-light-end': '#22d3ee',   // lime-400
        'profile-dark-start': '#8b5cf6',  // sky-500
        'profile-dark-end': '#8b5cf6',    // violet-500
      }),
      
      // Border styles
      borderWidth: {
        '3': '3px',
      },
      
      // SVG stroke styles
      stroke: theme => ({
        'light': theme('colors.light.400'),
        'dark': theme('colors.dark.700'),
      }),
    },
  },
  
  variants: {
    extend: {
      animation: ['responsive', 'motion-safe', 'motion-reduce'],
      gradientColorStops: ['dark'],
      stroke: ['dark'],
    },
  },
  
  plugins: [
    require('@tailwindcss/forms'),
    function({ addUtilities }) {
      const newUtilities = {
        '.animate-spin-slow': {
          animation: 'spin 8s linear infinite',
        },
        '.svg-stroke-dashed': {
          'stroke-dasharray': '15, 8',
          'stroke-linecap': 'round',
        },
      }
      addUtilities(newUtilities)
    }
  ],
  
  // Core plugins configuration
  corePlugins: {
    aspectRatio: false,
  },
}