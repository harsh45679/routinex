# replit.md

## Overview

This is a React frontend application built with Vite as the build tool and Tailwind CSS v4 for styling. The project appears to be set up for creating an animated, modern web application with GSAP and Framer Motion for animations. Currently, the application is in its initial setup phase with the core infrastructure in place but minimal component implementation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Framework
- **React 19** with Vite 7 for fast development and hot module replacement
- Entry point is `src/main.jsx`, not the legacy `index.js` file
- Uses ES modules (`"type": "module"` in package.json)

### Styling Architecture
- **Tailwind CSS v4** with the new `@tailwindcss/postcss` plugin approach
- PostCSS configured with Tailwind and Autoprefixer
- Global styles defined in `src/index.css` using `@import "tailwindcss"` syntax
- Custom font "Girloy" applied globally
- Dark theme base (black background)

### Animation Libraries
- **GSAP** with `@gsap/react` for complex, timeline-based animations
- **Framer Motion** for React-specific declarative animations
- Both libraries available for different animation use cases

### Routing
- **React Router DOM v7** for client-side routing

### Form Handling
- **React Hook Form** for form state management and validation

### Development Server
- Configured to run on port 5000
- Hosts set to allow Replit domains

## External Dependencies

### Core Dependencies
| Package | Purpose |
|---------|---------|
| react, react-dom | UI framework |
| vite, @vitejs/plugin-react | Build tooling and dev server |
| tailwindcss, @tailwindcss/postcss, autoprefixer | Styling |
| react-router-dom | Client-side routing |
| react-hook-form | Form management |
| gsap, @gsap/react | Animation library |
| framer-motion | React animation library |
| react-icons | Icon components |

### No Backend/Database
This is a frontend-only application. No backend server, database, or API integrations are currently configured.