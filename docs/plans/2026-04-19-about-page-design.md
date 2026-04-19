# About Page Design

**Date**: 2026-04-19
**Status**: Approved

## Overview

Create a simple, minimal about page at `/about` route filled with lorem ipsum placeholder text.

## Requirements

- Separate route accessible at `/about`
- Simple single-column layout
- Medium amount of content (5-6 paragraphs)
- "About" heading at top
- Clean, minimal design

## File Structure

```
src/app/about/page.tsx
```

This leverages Next.js 16 App Router's file-based routing to automatically create the `/about` route.

## Layout & Styling

### Container
- Centered column layout
- Max-width around 65ch for optimal reading line length
- Responsive horizontal padding (more on desktop, less on mobile)
- Generous top padding

### Typography
- Font: Geist Sans (already configured in root layout)
- Heading: Large size (text-4xl or text-5xl)
- Body text: Comfortable reading size (text-lg)
- Line height: Generous (leading-relaxed) for readability
- Paragraph spacing: Clear separation (space-y-6)

### Colors
- Light mode: Black text (`text-zinc-900`) on white background
- Dark mode: White text (`text-zinc-100`) on black background
- Matches existing theme system

### Mobile Compatibility
- Responsive padding adjusts for smaller screens
- Single column layout works naturally on all screen sizes
- Text remains readable at all viewport widths

## Content Structure

1. **Page heading**: `<h1>` with "About" text
2. **Lorem ipsum paragraphs**: 5-6 standard paragraphs wrapped in `<p>` tags
3. Semantic HTML throughout

## Technical Approach

- Server component (Next.js App Router default)
- Static content, no client-side interactivity needed
- Leverages existing global styles and theme configuration
- Dark mode support via Tailwind's `dark:` variant classes
