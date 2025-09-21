# Urban Cravin - Premium T-Shirt E-commerce

A stunning React e-commerce website for selling premium t-shirts, built with modern animations and video backgrounds.

## Features

- ⚡ **Vite** - Fast build tool and development server
- ⚛️ **React 18** - Latest version with modern hooks
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🎬 **Framer Motion** - Smooth animations and transitions
- 📹 **Video Backgrounds** - Immersive hero section with stock footage
- 🛒 **E-commerce Ready** - Product showcase and shopping cart
- 📱 **Responsive Design** - Works perfectly on all devices
- ✨ **Scroll Animations** - Elements animate as you scroll
- 🎯 **Intersection Observer** - Performance-optimized animations

## Prerequisites

Before running this project, make sure you have:

- [Node.js](https://nodejs.org/) (version 16 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

## Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## Project Structure

```
urban-cravin-client/
├── public/                    # Static assets
├── src/                      # Source code
│   ├── components/           # Reusable components
│   │   ├── Navigation/       # Header navigation
│   │   ├── Hero/            # Hero section with video
│   │   ├── ProductCard/     # Product display cards
│   │   ├── FeatureCard/     # Feature highlight cards
│   │   ├── TestimonialCard/ # Customer testimonial cards
│   │   ├── sections/        # Page sections
│   │   │   ├── FeaturedProducts/
│   │   │   ├── Features/
│   │   │   └── Testimonials/
│   │   ├── Footer/          # Site footer
│   │   └── index.js         # Component exports
│   ├── hooks/               # Custom React hooks
│   │   ├── useScroll.js     # Scroll position tracking
│   │   ├── useCart.js       # Shopping cart management
│   │   ├── useWishlist.js   # Wishlist management
│   │   └── index.js         # Hook exports
│   ├── constants/           # Data and configuration
│   │   └── data.js          # Sample data
│   ├── App.jsx              # Main App component
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles with Tailwind imports
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
├── vite.config.js           # Vite configuration
├── .eslintrc.cjs            # ESLint configuration
├── .gitignore               # Git ignore rules
├── COMPONENTS.md            # Component documentation
└── README.md                # This file
```

## Technologies Used

- **React 18** - UI library with hooks
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **React Intersection Observer** - Scroll-triggered animations
- **Lucide React** - Beautiful icon library
- **PostCSS** - CSS post-processing
- **ESLint** - JavaScript linting

## Architecture & Components

The application follows industry best practices with a modular component architecture:

### Component Structure
- **Modular Design** - Each component is self-contained and reusable
- **PropTypes** - Type checking for all component props
- **Custom Hooks** - Reusable state management logic
- **Constants** - Centralized data and configuration
- **Clean Separation** - Clear separation between UI and business logic

### Key Features
- **Hero Section** - Full-screen video background with animated text and CTA buttons
- **Navigation** - Sticky header with smooth scroll effects and mobile menu
- **Featured Products** - Animated product grid with hover effects and wishlist
- **Features** - Service highlights with animated icons
- **Testimonials** - Customer reviews with star ratings and avatars
- **Footer** - Complete site links, social media, and newsletter signup

### State Management
- **Cart Management** - Add/remove items, quantity updates, total calculation
- **Wishlist** - Add/remove favorites, persistence across sessions
- **Scroll Tracking** - Navigation state based on scroll position

## Customization

### Tailwind CSS

The Tailwind configuration is located in `tailwind.config.js`. You can customize:

- Colors and theme
- Fonts and spacing
- Breakpoints
- Plugins

### Styling

All styles are written using Tailwind CSS utility classes. The main stylesheet is `src/index.css` which imports Tailwind's base, components, and utilities.

## Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting: `npm run lint`
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
