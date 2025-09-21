import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import PropTypes from 'prop-types'

const FeatureCard = ({ 
  icon, 
  title, 
  description,
  index = 0
}) => {
  const [ref, inView] = useInView({ triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="text-center p-8"
    >
      <motion.div 
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="inline-block p-4 bg-orange-500 rounded-full mb-4"
      >
        {icon}
      </motion.div>
      <h3 className="text-xl font-semibold mb-2 text-white">
        {title}
      </h3>
      <p className="text-gray-400">
        {description}
      </p>
    </motion.div>
  )
}

// PropTypes
FeatureCard.propTypes = {
  icon: PropTypes.node.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  index: PropTypes.number,
}

export default FeatureCard
