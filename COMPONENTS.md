# Components Documentation

This document provides detailed information about all components in the Urban Cravin application.

## Component Architecture

The application follows a modular component architecture with clear separation of concerns:

```
src/
├── components/
│   ├── Navigation/           # Header navigation
│   ├── Hero/                # Hero section with video background
│   ├── ProductCard/         # Individual product display
│   ├── FeatureCard/         # Feature highlight cards
│   ├── TestimonialCard/     # Customer testimonial cards
│   ├── sections/            # Section components
│   │   ├── FeaturedProducts/
│   │   ├── Features/
│   │   └── Testimonials/
│   └── Footer/              # Site footer
├── hooks/                   # Custom React hooks
├── constants/               # Data and configuration
└── App.jsx                  # Main application component
```

## Components

### Navigation
**Location:** `src/components/Navigation/`

**Props:**
- `cartCount` (number): Number of items in shopping cart

**Features:**
- Sticky navigation with backdrop blur on scroll
- Mobile-responsive hamburger menu
- Smooth scroll to sections
- Shopping cart icon with badge

### Hero
**Location:** `src/components/Hero/`

**Props:**
- `title` (string): Main headline text
- `subtitle` (string): Subtitle text
- `primaryButtonText` (string): Primary CTA button text
- `secondaryButtonText` (string): Secondary CTA button text
- `videoSrc` (string): URL for background video

**Features:**
- Full-screen video background
- Parallax scrolling effect
- Animated text entrance
- Call-to-action buttons
- Scroll indicator

### ProductCard
**Location:** `src/components/ProductCard/`

**Props:**
- `product` (object): Product data object
- `index` (number): Animation delay index
- `onAddToCart` (function): Add to cart handler
- `onToggleWishlist` (function): Wishlist toggle handler
- `isWishlisted` (boolean): Wishlist status

**Features:**
- Hover animations
- Wishlist functionality
- Product badges (New, Sale)
- Star ratings
- Add to cart button

### FeatureCard
**Location:** `src/components/FeatureCard/`

**Props:**
- `icon` (React node): Icon component
- `title` (string): Feature title
- `description` (string): Feature description
- `index` (number): Animation delay index

**Features:**
- Icon hover animations
- Scroll-triggered animations
- Consistent styling

### TestimonialCard
**Location:** `src/components/TestimonialCard/`

**Props:**
- `testimonial` (object): Testimonial data
- `index` (number): Animation delay index

**Features:**
- Star rating display
- Customer avatar support
- Location information
- Hover effects

## Section Components

### FeaturedProducts
**Location:** `src/components/sections/FeaturedProducts/`

**Props:**
- `products` (array): Array of product objects
- `title` (string): Section title
- `subtitle` (string): Section subtitle
- `onAddToCart` (function): Add to cart handler
- `onToggleWishlist` (function): Wishlist toggle handler
- `wishlistItems` (array): Array of wishlisted product IDs

**Features:**
- Product grid layout
- Scroll animations
- View all button
- Default sample data

### Features
**Location:** `src/components/sections/Features/`

**Props:**
- `features` (array): Array of feature objects
- `title` (string): Section title
- `subtitle` (string): Section subtitle

**Features:**
- Three-column layout
- Default feature data
- Icon animations

### Testimonials
**Location:** `src/components/sections/Testimonials/`

**Props:**
- `testimonials` (array): Array of testimonial objects
- `title` (string): Section title
- `subtitle` (string): Section subtitle

**Features:**
- Customer review grid
- Overall rating display
- Default testimonial data

### Footer
**Location:** `src/components/Footer/`

**Props:**
- `companyInfo` (object): Company information
- `quickLinks` (array): Quick navigation links
- `supportLinks` (array): Support links
- `socialLinks` (array): Social media links

**Features:**
- Newsletter signup
- Multi-column layout
- Social media links
- Copyright information

## Custom Hooks

### useScroll
**Location:** `src/hooks/useScroll.js`

Returns scroll position and scroll state for navigation effects.

### useCart
**Location:** `src/hooks/useCart.js`

Manages shopping cart state with methods for adding, removing, and updating items.

### useWishlist
**Location:** `src/hooks/useWishlist.js`

Manages wishlist state with methods for adding, removing, and checking items.

## Data Constants

**Location:** `src/constants/data.js`

Contains sample data for:
- Products
- Testimonials
- Features
- Navigation links
- Footer links
- Company information

## Best Practices

1. **PropTypes**: All components include PropTypes for type checking
2. **Accessibility**: Components include ARIA labels and semantic HTML
3. **Performance**: Uses React.memo and useCallback where appropriate
4. **Animation**: Smooth animations with Framer Motion
5. **Responsive**: Mobile-first responsive design
6. **Modular**: Each component is self-contained and reusable

## Usage Example

```jsx
import { Navigation, Hero, FeaturedProducts } from './components'
import { useCart, useWishlist } from './hooks'

function App() {
  const { cartCount, addToCart } = useCart()
  const { wishlistItems, toggleWishlist } = useWishlist()

  return (
    <div>
      <Navigation cartCount={cartCount} />
      <Hero />
      <FeaturedProducts
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
        wishlistItems={wishlistItems}
      />
    </div>
  )
}
```
