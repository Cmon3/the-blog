/**
 * Next.js Configuration
 * 
 * This file configures Next.js settings for the Dragonfly Blog.
 * 
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  // Note: appDir is now stable in Next.js 15, but keeping for compatibility
  experimental: {
    appDir: true, // Enable the new App Router (src/app directory structure)
  },
  
  // Additional configurations can be added here as needed:
  // images: {
  //   domains: [], // Add external image domains if needed
  // },
  // 
  // env: {
  //   // Custom environment variables
  // },
}

module.exports = nextConfig