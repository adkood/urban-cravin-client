import { useState, useEffect } from 'react'

/**
 * Custom hook to track scroll position and provide scroll-related state
 * @returns {Object} Object containing scroll position and scroll state
 */
export const useScroll = () => {
  const [scrollY, setScrollY] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setScrollY(currentScrollY)
      setIsScrolled(currentScrollY > 50)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return {
    scrollY,
    isScrolled
  }
}

export default useScroll
