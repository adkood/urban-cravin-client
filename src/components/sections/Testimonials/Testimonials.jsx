import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import TestimonialCard from '../../TestimonialCard'
import PropTypes from 'prop-types'

const Testimonials = ({ 
  testimonials = [],
  title = "What Our Customers Say",
  subtitle = "Don't just take our word for it"
}) => {
  const [ref, inView] = useInView({ triggerOnce: true })

  // Default testimonials if none provided
  const defaultTestimonials = [
    {
      name: "Sarah Johnson",
      text: "Amazing quality and perfect fit! These t-shirts are so comfortable and the designs are exactly what I was looking for.",
      rating: 5,
      location: "New York, NY"
    },
    {
      name: "Mike Chen",
      text: "Love the designs and comfort. The material feels premium and the fit is perfect. Will definitely order again!",
      rating: 5,
      location: "Los Angeles, CA"
    },
    {
      name: "Emily Davis",
      text: "Fast shipping and great customer service! The quality exceeded my expectations and I've already recommended to friends.",
      rating: 5,
      location: "Chicago, IL"
    }
  ]

  const testimonialsToRender = testimonials.length > 0 ? testimonials : defaultTestimonials

  return (
    <section className="py-20 px-4">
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
          {subtitle && (
            <p className="text-gray-400 text-xl">
              {subtitle}
            </p>
          )}
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsToRender.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>

        {/* Overall Rating */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <div className="bg-gray-900 rounded-xl p-8 max-w-md mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Customer Satisfaction
            </h3>
            <div className="flex justify-center items-center mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-8 h-8 text-yellow-400 fill-current"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-3xl font-bold text-white ml-4">4.9</span>
            </div>
            <p className="text-gray-400">
              Based on 1,247 customer reviews
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// PropTypes
Testimonials.propTypes = {
  testimonials: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    rating: PropTypes.number.isRequired,
    avatar: PropTypes.string,
    location: PropTypes.string,
  })),
  title: PropTypes.string,
  subtitle: PropTypes.string,
}

export default Testimonials
