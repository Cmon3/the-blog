/**
 * Tailwind CSS Configuration
 * 
 * This file configures Tailwind CSS for the Dragonfly Blog.
 * It includes custom colors and gradients inspired by the dragonfly logo.
 * 
 * @type {import('tailwindcss').Config}
 */
module.exports = {
  // Tell Tailwind which files to scan for class names
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',      // Pages directory (if using pages router)
    './src/components/**/*.{js,ts,jsx,tsx,mdx}', // Components directory
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',        // App directory (current structure)
  ],
  
  theme: {
    extend: {
      // Custom colors extracted from the dragonfly logo
      colors: {
        'primary-purple': '#9333ea',   // Main purple from logo gradients
        'secondary-indigo': '#6366f1', // Indigo for interactive elements
        'accent-green': '#10b981',     // Green accent from logo
        'deep-purple': '#7c3aed',      // Deeper purple for contrast
        'emerald': '#059669',          // Emerald green variation
        'violet': '#8b5cf6',           // Violet for variety
        'light-purple': '#a855f7',     // Light purple for subtle elements
      },
      
      // Custom background gradients matching the dragonfly theme
      backgroundImage: {
        // Primary gradient - used for buttons and highlights
        'gradient-primary': 'linear-gradient(135deg, #9333ea, #6366f1, #10b981)',
        
        // Wing gradient - subtle background for hero sections
        'gradient-wing': 'linear-gradient(135deg, rgba(147, 51, 234, 0.3), rgba(99, 102, 241, 0.2), rgba(16, 185, 129, 0.3))',
        
        // Text gradient - for special headings and titles
        'gradient-text': 'linear-gradient(135deg, #7c3aed, #059669)',
      },
    },
  },
  
  // No additional plugins needed for this project
  plugins: [],
}