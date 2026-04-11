/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-dark': '#0F1117',       // Deep navy - premium dark background
        'primary-light': '#FFFFFF',      // Pure white - content background
        'accent-gold': '#D4AF37',        // Luxurious gold - premium accents
        'accent-emerald': '#2D5A3D',     // Deep emerald - sophisticated accent
        'text-primary': '#1A1A1A',       // Nearly black text
        'text-secondary': '#555555',     // Medium gray text
        'text-light': '#F5F5F5',         // Light text on dark bg
        'border-light': '#E5E5E5',       // Subtle borders
        'bg-cream': '#FAFAFA',           // Warm off-white
        'button-primary': '#D4AF37',     // Gold buttons
        'button-dark': '#0F1117',        // Dark buttons
      },
      spacing: {
        '2': '0.5rem',
        '4': '1rem',
        '6': '1.5rem',
        '8': '2rem',
        '12': '3rem',
        '16': '4rem',
        '24': '6rem',
        '32': '8rem', 
        '42': '10rem', 
        '60': '15rem', // Additional spacing for larger sections
      },
      fontSize: {
        'xs': '0.75rem',
        'sm': '0.875rem',
        'base': '1rem',
        'lg': '1.125rem',
        'xl': '1.25rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '3rem',
        '5xl': '4rem',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'], // Luxury display font - elegant, distinctive
        sans: ['DM Sans', 'sans-serif'], // Modern, sophisticated body font
        accent: ['Poppins', 'sans-serif'], // Clean, contemporary accent font
      },
      borderRadius: {
        'none': '0',
        'sm': '0.125rem',
        'DEFAULT': '0.25rem',
        'lg': '0.5rem',
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        'full': '9999px',
      },
      boxShadow: {
        'xs': '0 2px 4px rgba(0, 0, 0, 0.05)',
        'sm': '0 4px 8px rgba(0, 0, 0, 0.1)',
        'md': '0 8px 16px rgba(0, 0, 0, 0.12)',
        'lg': '0 12px 24px rgba(0, 0, 0, 0.15)',
        'xl': '0 20px 40px rgba(0, 0, 0, 0.2)',
        'gold-glow': '0 0 20px rgba(212, 175, 55, 0.3)',
        'emerald-glow': '0 0 15px rgba(45, 90, 61, 0.2)',
      },
      backgroundImage: {
        'gradient-luxury': 'linear-gradient(135deg, #0F1117 0%, #1A1A1A 100%)',
        'gradient-gold': 'linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)',
      },
    },
  },
  plugins: [],
};
