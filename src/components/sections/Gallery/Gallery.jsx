import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import ImageGallery from '../../ImageGallery'
import PropTypes from 'prop-types'

const Gallery = ({ 
  images = [],
  title = "Style Gallery",
  subtitle = "See our designs in action"
}) => {
  const [ref, inView] = useInView({ triggerOnce: true })

  return (
    <section className="py-20 px-4 bg-gray-900">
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

        {/* Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <ImageGallery 
            images={images}
            showThumbnails={true}
            autoPlay={true}
            autoPlayInterval={4000}
          />
        </motion.div>

        {/* Gallery Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-500 mb-2">500+</div>
            <div className="text-gray-400">Designs Created</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-500 mb-2">10K+</div>
            <div className="text-gray-400">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-500 mb-2">50+</div>
            <div className="text-gray-400">Countries Served</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// PropTypes
Gallery.propTypes = {
  images: PropTypes.arrayOf(PropTypes.string),
  title: PropTypes.string,
  subtitle: PropTypes.string,
}

export default Gallery
