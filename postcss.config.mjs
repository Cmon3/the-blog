// Tailwind v4 ships its own PostCSS plugin and handles vendor prefixes and
// @import itself, so autoprefixer is no longer needed.
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}

export default config
