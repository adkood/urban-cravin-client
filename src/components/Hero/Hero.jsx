import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import PropTypes from 'prop-types'

const Hero = ({ 
  title = "STYLE DEFINED",
  subtitle = "Discover premium t-shirts that speak your language",
  primaryButtonText = "Shop Now",
  secondaryButtonText = "View Collection",
  videos = [],
  currentVideoIndex = 0
}) => {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 300], [0, -150])
  const [currentVideo, setCurrentVideo] = useState(currentVideoIndex)
  const [videoError, setVideoError] = useState(false)

  // Auto-rotate videos every 10 seconds
  useEffect(() => {
    if (videos.length > 1) {
      const interval = setInterval(() => {
        setCurrentVideo((prev) => (prev + 1) % videos.length)
        setVideoError(false)
      }, 10000)
      return () => clearInterval(interval)
    }
  }, [videos.length])

  const currentVideoData = videos[currentVideo] || videos[0]

  const handlePrimaryAction = () => {
    // Scroll to products section
    const element = document.getElementById('products')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSecondaryAction = () => {
    // Scroll to products section
    const element = document.getElementById('products')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        {currentVideoData && !videoError ? (
          <video 
            key={currentVideo}
            autoPlay 
            muted 
            loop 
            className="w-full h-full object-cover opacity-40 transition-opacity duration-1000"
            playsInline
            onError={() => setVideoError(true)}
          >
            <source src={currentVideoData.url} type="video/mp4" />
          </video>
        ) : (
          <div 
            className="w-full h-full bg-cover bg-center opacity-40"
            style={{
              backgroundImage: `url(${currentVideoData?.fallback || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop&crop=center'})`
            }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30"></div>
        
        {/* Video indicators */}
        {videos.length > 1 && (
          <div className="absolute bottom-4 right-4 flex space-x-2">
            {videos.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentVideo(index)
                  setVideoError(false)
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentVideo ? 'bg-orange-500' : 'bg-white/50'
                }`}
                aria-label={`Switch to video ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Hero Content */}
      <motion.div 
        style={{ y }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-8xl font-bold mb-6"
        >
          <span className="block text-white">{title.split(' ')[0]}</span>
          <span className="block text-orange-500">{title.split(' ')[1]}</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-xl md:text-2xl mb-8 text-gray-300"
        >
          {subtitle}
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <HeroButton
            variant="primary"
            onClick={handlePrimaryAction}
            text={primaryButtonText}
          />
          <HeroButton
            variant="secondary"
            onClick={handleSecondaryAction}
            text={secondaryButtonText}
          />
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <ScrollIndicator />
    </section>
  )
}

const HeroButton = ({ variant, onClick, text }) => {
  const baseClasses = "px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
  const variantClasses = {
    primary: "bg-orange-500 hover:bg-orange-600 text-black",
    secondary: "border-2 border-white text-white hover:bg-white hover:text-black"
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]}`}
    >
      {text}
    </motion.button>
  )
}

const ScrollIndicator = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 1.5 }}
    className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
  >
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="w-6 h-10 border-2 border-white rounded-full flex justify-center cursor-pointer"
      onClick={() => {
        const element = document.getElementById('products')
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }}
    >
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="w-1 h-3 bg-white rounded-full mt-2"
      />
    </motion.div>
  </motion.div>
)

// PropTypes
Hero.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  primaryButtonText: PropTypes.string,
  secondaryButtonText: PropTypes.string,
  videos: PropTypes.arrayOf(PropTypes.shape({
    url: PropTypes.string.isRequired,
    title: PropTypes.string,
    fallback: PropTypes.string,
  })),
  currentVideoIndex: PropTypes.number,
}

HeroButton.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary']).isRequired,
  onClick: PropTypes.func.isRequired,
  text: PropTypes.string.isRequired,
}

export default Hero
