import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Heart } from 'lucide-react'
import PropTypes from 'prop-types'

const ProductCard = ({ 
  product,
  index = 0,
  onAddToCart,
  onToggleWishlist,
  isWishlisted = false
}) => {
  const [ref, inView] = useInView({ triggerOnce: true })

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product)
    }
  }

  const handleToggleWishlist = () => {
    if (onToggleWishlist) {
      onToggleWishlist(product.id)
    }
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="bg-gray-900 rounded-xl overflow-hidden group cursor-pointer"
    >
      {/* Product Image */}
      <div className="aspect-square bg-gradient-to-br from-gray-700 to-gray-800 relative overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
            onError={(e) => {
              // Fallback to gradient background if image fails to load
              e.target.style.display = 'none'
            }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-800"></div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        
        {/* Wishlist Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleToggleWishlist}
          className={`absolute top-4 right-4 p-2 backdrop-blur-sm rounded-full transition-all duration-300 ${
            isWishlisted 
              ? 'bg-red-500/80 text-white opacity-100' 
              : 'bg-white/20 text-white opacity-0 group-hover:opacity-100'
          }`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
        </motion.button>

        {/* Product Badge */}
        {product.isNew && (
          <div className="absolute bottom-4 left-4">
            <span className="bg-orange-500 text-black px-3 py-1 rounded-full text-sm font-semibold">
              New
            </span>
          </div>
        )}

        {/* Sale Badge */}
        {product.isOnSale && (
          <div className="absolute top-4 left-4">
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              Sale
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2 text-white">
          {product.name}
        </h3>
        <p className="text-gray-400 mb-4">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-gray-500 line-through text-sm">
                ${product.originalPrice}
              </span>
            )}
            <span className="text-2xl font-bold text-white">
              ${product.price}
            </span>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="bg-orange-500 hover:bg-orange-600 text-black px-4 py-2 rounded-full font-semibold transition-colors"
          >
            Add to Cart
          </motion.button>
        </div>

        {/* Product Rating */}
        {product.rating && (
          <div className="flex items-center mt-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${
                    i < product.rating ? 'text-yellow-400' : 'text-gray-600'
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-gray-400 text-sm ml-2">
              ({product.reviewCount || 0})
            </span>
          </div>
        )}
      </div>
    </motion.div>
  )
}

// PropTypes
ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    originalPrice: PropTypes.number,
    isNew: PropTypes.bool,
    isOnSale: PropTypes.bool,
    rating: PropTypes.number,
    reviewCount: PropTypes.number,
  }).isRequired,
  index: PropTypes.number,
  onAddToCart: PropTypes.func,
  onToggleWishlist: PropTypes.func,
  isWishlisted: PropTypes.bool,
}

export default ProductCard
