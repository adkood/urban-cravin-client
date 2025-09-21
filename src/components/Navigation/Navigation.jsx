import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Menu, X } from 'lucide-react'
import PropTypes from 'prop-types'

const Navigation = ({ cartCount = 0 }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/90 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div 
            className="text-2xl font-bold cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollToSection('home')}
          >
            <span className="text-white">URBAN</span>
            <span className="text-orange-500">CRAVIN</span>
          </motion.div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <NavigationLink href="#home" onClick={() => scrollToSection('home')}>
              Home
            </NavigationLink>
            <NavigationLink href="#products" onClick={() => scrollToSection('products')}>
              Products
            </NavigationLink>
            <NavigationLink href="#about" onClick={() => scrollToSection('about')}>
              About
            </NavigationLink>
            <NavigationLink href="#contact" onClick={() => scrollToSection('contact')}>
              Contact
            </NavigationLink>
          </div>

          {/* Cart and Mobile Menu */}
          <div className="flex items-center space-x-4">
            <CartButton cartCount={cartCount} />
            
            <button 
              className="md:hidden p-2"
              onClick={toggleMenu}
              aria-label="Toggle mobile menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 pb-4"
          >
            <div className="flex flex-col space-y-4">
              <NavigationLink 
                href="#home" 
                onClick={() => scrollToSection('home')}
                mobile
              >
                Home
              </NavigationLink>
              <NavigationLink 
                href="#products" 
                onClick={() => scrollToSection('products')}
                mobile
              >
                Products
              </NavigationLink>
              <NavigationLink 
                href="#about" 
                onClick={() => scrollToSection('about')}
                mobile
              >
                About
              </NavigationLink>
              <NavigationLink 
                href="#contact" 
                onClick={() => scrollToSection('contact')}
                mobile
              >
                Contact
              </NavigationLink>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}

const NavigationLink = ({ children, href, onClick, mobile = false }) => (
  <a
    href={href}
    onClick={onClick}
    className={`hover:text-orange-500 transition-colors duration-300 ${
      mobile ? 'block py-2 text-lg' : ''
    }`}
  >
    {children}
  </a>
)

const CartButton = ({ cartCount }) => (
  <motion.button
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className="relative p-2"
    aria-label={`Shopping cart with ${cartCount} items`}
  >
    <ShoppingBag className="w-6 h-6" />
    {cartCount > 0 && (
      <span className="absolute -top-1 -right-1 bg-orange-500 text-black text-xs rounded-full w-5 h-5 flex items-center justify-center">
        {cartCount}
      </span>
    )}
  </motion.button>
)

// PropTypes
Navigation.propTypes = {
  cartCount: PropTypes.number,
}

NavigationLink.propTypes = {
  children: PropTypes.node.isRequired,
  href: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  mobile: PropTypes.bool,
}

CartButton.propTypes = {
  cartCount: PropTypes.number.isRequired,
}

export default Navigation
