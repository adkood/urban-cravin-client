import React from 'react'
import {
  Navigation,
  Hero,
  FeaturedProducts,
  Features,
  Gallery,
  Testimonials,
  Footer
} from './components'
import { useCart, useWishlist } from './hooks'
import { SAMPLE_PRODUCTS, SAMPLE_TESTIMONIALS, HERO_VIDEOS, PRODUCT_GALLERY_IMAGES } from './constants/data'

/**
 * Main App component for Urban Cravin homepage
 * Features: Navigation, Hero, Products, Features, Testimonials, Footer
 */
function App() {
  const { cartCount, addToCart } = useCart()
  const { wishlistItems, toggleWishlist } = useWishlist()

  const handleAddToCart = (product) => {
    addToCart(product)
    // You could add a toast notification here
    console.log('Added to cart:', product.name)
  }

  const handleToggleWishlist = (productId) => {
    toggleWishlist(productId)
    // You could add a toast notification here
    console.log('Toggled wishlist for product:', productId)
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navigation cartCount={cartCount} />
      
      <Hero 
        videos={HERO_VIDEOS}
        currentVideoIndex={0}
      />
      
      <FeaturedProducts
        products={SAMPLE_PRODUCTS}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        wishlistItems={wishlistItems}
      />
      
      <Features />
      
      <Gallery images={PRODUCT_GALLERY_IMAGES} />
      
      <Testimonials testimonials={SAMPLE_TESTIMONIALS} />
      
      <Footer />
    </div>
  )
}

export default App
