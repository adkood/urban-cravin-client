import { motion } from 'framer-motion'
import PropTypes from 'prop-types'

const Footer = ({ 
  companyInfo = {},
  quickLinks = [],
  supportLinks = [],
  socialLinks = []
}) => {
  // Default data if none provided
  const defaultCompanyInfo = {
    name: "Urban Cravin",
    description: "Premium t-shirts for the urban lifestyle",
    year: new Date().getFullYear()
  }

  const defaultQuickLinks = [
    { label: "About Us", href: "#about" },
    { label: "Contact", href: "#contact" },
    { label: "Size Guide", href: "#size-guide" },
    { label: "Returns", href: "#returns" }
  ]

  const defaultSupportLinks = [
    { label: "FAQ", href: "#faq" },
    { label: "Shipping", href: "#shipping" },
    { label: "Returns", href: "#returns" },
    { label: "Track Order", href: "#track-order" }
  ]

  const defaultSocialLinks = [
    { label: "Instagram", href: "#instagram" },
    { label: "Twitter", href: "#twitter" },
    { label: "Facebook", href: "#facebook" },
    { label: "TikTok", href: "#tiktok" }
  ]

  const company = { ...defaultCompanyInfo, ...companyInfo }
  const quickLinksData = quickLinks.length > 0 ? quickLinks : defaultQuickLinks
  const supportLinksData = supportLinks.length > 0 ? supportLinks : defaultSupportLinks
  const socialLinksData = socialLinks.length > 0 ? socialLinks : defaultSocialLinks

  const handleLinkClick = (href) => {
    if (href.startsWith('#')) {
      const element = document.getElementById(href.substring(1))
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <footer className="bg-black py-16 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-white">{company.name.split(' ')[0]}</span>
              <span className="text-orange-500">{company.name.split(' ')[1]}</span>
            </h3>
            <p className="text-gray-400 mb-4">
              {company.description}
            </p>
            {company.email && (
              <p className="text-gray-400">
                <a 
                  href={`mailto:${company.email}`}
                  className="hover:text-orange-500 transition-colors"
                >
                  {company.email}
                </a>
              </p>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinksData.map((link, index) => (
                <li key={index}>
                  <FooterLink 
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                  >
                    {link.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">
              Support
            </h4>
            <ul className="space-y-2">
              {supportLinksData.map((link, index) => (
                <li key={index}>
                  <FooterLink 
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                  >
                    {link.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">
              Connect
            </h4>
            <div className="flex flex-wrap gap-4">
              {socialLinksData.map((social, index) => (
                <FooterLink
                  key={index}
                  href={social.href}
                  social
                >
                  {social.label}
                </FooterLink>
              ))}
            </div>
            
            {/* Newsletter Signup */}
            <div className="mt-6">
              <h5 className="text-sm font-semibold text-white mb-2">
                Newsletter
              </h5>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-gray-800 text-white rounded-l-lg border border-gray-700 focus:outline-none focus:border-orange-500"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-orange-500 text-black rounded-r-lg font-semibold hover:bg-orange-600 transition-colors"
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>
            &copy; {company.year} {company.name}. All rights reserved.
          </p>
          {company.address && (
            <p className="mt-2 text-sm">
              {company.address}
            </p>
          )}
        </div>
      </div>
    </footer>
  )
}

const FooterLink = ({ children, href, onClick, social = false }) => {
  const baseClasses = "text-gray-400 hover:text-orange-500 transition-colors duration-300"
  const socialClasses = social ? "text-sm" : ""

  return (
    <motion.a
      href={href}
      onClick={onClick}
      whileHover={{ scale: social ? 1.1 : 1 }}
      className={`${baseClasses} ${socialClasses}`}
    >
      {children}
    </motion.a>
  )
}

// PropTypes
Footer.propTypes = {
  companyInfo: PropTypes.shape({
    name: PropTypes.string,
    description: PropTypes.string,
    email: PropTypes.string,
    address: PropTypes.string,
    year: PropTypes.number,
  }),
  quickLinks: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    href: PropTypes.string.isRequired,
  })),
  supportLinks: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    href: PropTypes.string.isRequired,
  })),
  socialLinks: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    href: PropTypes.string.isRequired,
  })),
}

FooterLink.propTypes = {
  children: PropTypes.node.isRequired,
  href: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  social: PropTypes.bool,
}

export default Footer
