import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import ProductCard from '../../ProductCard'
import PropTypes from 'prop-types'

const FeaturedProducts = ({ 
  products = [],
  title = "Featured Collection",
  subtitle = "Handpicked designs that define urban culture",
  onAddToCart,
  onToggleWishlist,
  wishlistItems = []
}) => {
  const [ref, inView] = useInView({ triggerOnce: true })

  const handleAddToCart = (product) => {
    if (onAddToCart) {
      onAddToCart(product)
    }
  }

  const handleToggleWishlist = (productId) => {
    if (onToggleWishlist) {
      onToggleWishlist(productId)
    }
  }

  const isWishlisted = (productId) => {
    return wishlistItems.includes(productId)
  }

  // Default products if none provided
  const defaultProducts = [
    {
      id: 1,
      name: "Urban Classic Tee",
      description: "Premium cotton blend",
      price: 29.99,
      isNew: true,
      rating: 5,
      reviewCount: 128
    },
    {
      id: 2,
      name: "Street Art Tee",
      description: "Vintage street style",
      price: 34.99,
      isOnSale: true,
      originalPrice: 39.99,
      rating: 4,
      reviewCount: 89
    },
    {
      id: 3,
      name: "Minimalist Tee",
      description: "Clean and simple",
      price: 24.99,
      rating: 5,
      reviewCount: 156
    },
    {
      id: 4,
      name: "Graphic Design Tee",
      description: "Bold artistic print",
      price: 32.99,
      isNew: true,
      rating: 4,
      reviewCount: 73
    },
    {
      id: 5,
      name: "Vintage Logo Tee",
      description: "Retro inspired design",
      price: 27.99,
      rating: 5,
      reviewCount: 201
    },
    {
      id: 6,
      name: "Modern Typography Tee",
      description: "Contemporary font design",
      price: 31.99,
      isOnSale: true,
      originalPrice: 36.99,
      rating: 4,
      reviewCount: 94
    }
  ]

  const productsToRender = products.length > 0 ? products : defaultProducts

  return (
    <section id="products" className="py-20 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div 
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 text-white">
            {title}
          </h2>
          <p className="text-gray-400 text-xl">
            {subtitle}
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productsToRender.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
              isWishlisted={isWishlisted(product.id)}
            />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-transparent border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-black px-8 py-3 rounded-full font-semibold transition-all duration-300"
          >
            View All Products
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

// PropTypes
FeaturedProducts.propTypes = {
  products: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    originalPrice: PropTypes.number,
    isNew: PropTypes.bool,
    isOnSale: PropTypes.bool,
    rating: PropTypes.number,
    reviewCount: PropTypes.number,
  })),
  title: PropTypes.string,
  subtitle: PropTypes.string,
  onAddToCart: PropTypes.func,
  onToggleWishlist: PropTypes.func,
  wishlistItems: PropTypes.arrayOf(PropTypes.oneOfType([PropTypes.string, PropTypes.number])),
}

export default FeaturedProducts
