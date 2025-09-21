import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Truck, Shield, Heart } from 'lucide-react'
import FeatureCard from '../../FeatureCard'
import PropTypes from 'prop-types'

const Features = ({ 
  features = [],
  title = "Why Choose Us",
  subtitle = "We're committed to providing the best experience"
}) => {
  const [ref, inView] = useInView({ triggerOnce: true })

  // Default features if none provided
  const defaultFeatures = [
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Free Shipping",
      description: "Free worldwide shipping on orders over $50"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Quality Guarantee",
      description: "Premium materials with 100% satisfaction guarantee"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Made with Love",
      description: "Every design crafted with passion and attention to detail"
    }
  ]

  const featuresToRender = features.length > 0 ? features : defaultFeatures

  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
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

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuresToRender.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

// PropTypes
Features.propTypes = {
  features: PropTypes.arrayOf(PropTypes.shape({
    icon: PropTypes.node.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  })),
  title: PropTypes.string,
  subtitle: PropTypes.string,
}

export default Features
