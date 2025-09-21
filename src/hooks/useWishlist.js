import { useState, useCallback } from 'react'

/**
 * Custom hook to manage wishlist state
 * @returns {Object} Object containing wishlist state and methods
 */
export const useWishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([])

  const addToWishlist = useCallback((productId) => {
    setWishlistItems(prevItems => {
      if (!prevItems.includes(productId)) {
        return [...prevItems, productId]
      }
      return prevItems
    })
  }, [])

  const removeFromWishlist = useCallback((productId) => {
    setWishlistItems(prevItems => prevItems.filter(id => id !== productId))
  }, [])

  const toggleWishlist = useCallback((productId) => {
    setWishlistItems(prevItems => {
      if (prevItems.includes(productId)) {
        return prevItems.filter(id => id !== productId)
      } else {
        return [...prevItems, productId]
      }
    })
  }, [])

  const isInWishlist = useCallback((productId) => {
    return wishlistItems.includes(productId)
  }, [wishlistItems])

  const clearWishlist = useCallback(() => {
    setWishlistItems([])
  }, [])

  return {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
    clearWishlist
  }
}

export default useWishlist
