/**
 * Footer Component
 * 
 * Simple footer with copyright and utility links
 * - Responsive layout (stacked on mobile, side-by-side on desktop)
 * - Placeholder links for privacy, terms, and RSS feed
 * - Consistent styling with the rest of the site
 */

export default function Footer() {
  return (
    // Footer with light background and top border
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      {/* Container matching the header's max width */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Responsive flex layout - vertical on mobile, horizontal on desktop */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          
          {/* Copyright text */}
          <p className="text-sm text-gray-600">
            &copy; 2025 The Wiggliest. All rights reserved.
          </p>
          
          {/* Footer navigation links */}
          <div className="flex space-x-6">
            {/* Note: These are placeholder links - replace "#" with actual URLs */}
            <a
              href="#" // TODO: Replace with actual privacy policy URL
              className="text-sm text-gray-600 hover:text-secondary-indigo transition-colors"
            >
              Privacy
            </a>
            <a
              href="#" // TODO: Replace with actual terms of service URL
              className="text-sm text-gray-600 hover:text-secondary-indigo transition-colors"
            >
              Terms
            </a>
            <a
              href="#" // TODO: Replace with actual RSS feed URL
              className="text-sm text-gray-600 hover:text-secondary-indigo transition-colors"
            >
              RSS
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}