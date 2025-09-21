import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star } from 'lucide-react'
import PropTypes from 'prop-types'

const TestimonialCard = ({ 
  testimonial,
  index = 0
}) => {
  const [ref, inView] = useInView({ triggerOnce: true })

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-600'
        }`}
      />
    ))
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="bg-gray-900 p-6 rounded-xl hover:bg-gray-800 transition-colors duration-300"
    >
      <div className="flex mb-4">
        {renderStars(testimonial.rating)}
      </div>
      <p className="text-gray-300 mb-4 italic">
        "{testimonial.text}"
      </p>
      <div className="flex items-center">
        {testimonial.avatar && (
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-10 h-10 rounded-full mr-3 object-cover"
          />
        )}
        <div>
          <p className="font-semibold text-white">
            {testimonial.name}
          </p>
          {testimonial.location && (
            <p className="text-gray-400 text-sm">
              {testimonial.location}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  )
}

// PropTypes
TestimonialCard.propTypes = {
  testimonial: PropTypes.shape({
    name: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    rating: PropTypes.number.isRequired,
    avatar: PropTypes.string,
    location: PropTypes.string,
  }).isRequired,
  index: PropTypes.number,
}

export default TestimonialCard
