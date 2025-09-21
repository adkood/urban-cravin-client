// Free stock images from Unsplash (high-quality, free to use)
const PRODUCT_IMAGES = {
  urbanClassic: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop&crop=center",
  streetArt: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500&h=500&fit=crop&crop=center",
  minimalist: "https://images.unsplash.com/photo-1583743814966-8936f37fcfd8?w=500&h=500&fit=crop&crop=center",
  graphicDesign: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&h=500&fit=crop&crop=center",
  vintageLogo: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=500&fit=crop&crop=center",
  modernTypography: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=500&fit=crop&crop=center"
}

// Sample product data with real images
export const SAMPLE_PRODUCTS = [
  {
    id: 1,
    name: "Urban Classic Tee",
    description: "Premium cotton blend with modern urban design",
    price: 29.99,
    image: PRODUCT_IMAGES.urbanClassic,
    isNew: true,
    rating: 5,
    reviewCount: 128,
    colors: ["Black", "White", "Gray"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 2,
    name: "Street Art Tee",
    description: "Vintage street style with artistic graphics",
    price: 34.99,
    image: PRODUCT_IMAGES.streetArt,
    isOnSale: true,
    originalPrice: 39.99,
    rating: 4,
    reviewCount: 89,
    colors: ["Black", "Red", "Navy"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 3,
    name: "Minimalist Tee",
    description: "Clean and simple design for everyday wear",
    price: 24.99,
    image: PRODUCT_IMAGES.minimalist,
    rating: 5,
    reviewCount: 156,
    colors: ["White", "Black", "Beige"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 4,
    name: "Graphic Design Tee",
    description: "Bold artistic print with contemporary style",
    price: 32.99,
    image: PRODUCT_IMAGES.graphicDesign,
    isNew: true,
    rating: 4,
    reviewCount: 73,
    colors: ["Black", "White", "Yellow"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 5,
    name: "Vintage Logo Tee",
    description: "Retro inspired design with classic appeal",
    price: 27.99,
    image: PRODUCT_IMAGES.vintageLogo,
    rating: 5,
    reviewCount: 201,
    colors: ["Black", "White", "Vintage White"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 6,
    name: "Modern Typography Tee",
    description: "Contemporary font design with urban edge",
    price: 31.99,
    image: PRODUCT_IMAGES.modernTypography,
    isOnSale: true,
    originalPrice: 36.99,
    rating: 4,
    reviewCount: 94,
    colors: ["Black", "White", "Charcoal"],
    sizes: ["S", "M", "L", "XL"]
  }
]

// Free profile images from Unsplash
const TESTIMONIAL_AVATARS = {
  sarah: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
  mike: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  emily: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
}

// Sample testimonials data with real avatars
export const SAMPLE_TESTIMONIALS = [
  {
    name: "Sarah Johnson",
    text: "Amazing quality and perfect fit! These t-shirts are so comfortable and the designs are exactly what I was looking for.",
    rating: 5,
    location: "New York, NY",
    avatar: TESTIMONIAL_AVATARS.sarah
  },
  {
    name: "Mike Chen",
    text: "Love the designs and comfort. The material feels premium and the fit is perfect. Will definitely order again!",
    rating: 5,
    location: "Los Angeles, CA",
    avatar: TESTIMONIAL_AVATARS.mike
  },
  {
    name: "Emily Davis",
    text: "Fast shipping and great customer service! The quality exceeded my expectations and I've already recommended to friends.",
    rating: 5,
    location: "Chicago, IL",
    avatar: TESTIMONIAL_AVATARS.emily
  }
]

// Sample features data
export const SAMPLE_FEATURES = [
  {
    icon: "Truck",
    title: "Free Shipping",
    description: "Free worldwide shipping on orders over $50"
  },
  {
    icon: "Shield",
    title: "Quality Guarantee",
    description: "Premium materials with 100% satisfaction guarantee"
  },
  {
    icon: "Heart",
    title: "Made with Love",
    description: "Every design crafted with passion and attention to detail"
  }
]

// Navigation links
export const NAVIGATION_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" }
]

// Footer links
export const FOOTER_QUICK_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "Size Guide", href: "#size-guide" },
  { label: "Returns", href: "#returns" }
]

export const FOOTER_SUPPORT_LINKS = [
  { label: "FAQ", href: "#faq" },
  { label: "Shipping", href: "#shipping" },
  { label: "Returns", href: "#returns" },
  { label: "Track Order", href: "#track-order" }
]

export const FOOTER_SOCIAL_LINKS = [
  { label: "Instagram", href: "#instagram" },
  { label: "Twitter", href: "#twitter" },
  { label: "Facebook", href: "#facebook" },
  { label: "TikTok", href: "#tiktok" }
]

// Free stock videos from Pexels (high-quality, free to use)
export const HERO_VIDEOS = [
  {
    url: "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9a064f3ae35579b2bbdf&profile_id=165&oauth2_token_id=57447761",
    title: "Urban Fashion Video",
    fallback: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop&crop=center"
  },
  {
    url: "https://player.vimeo.com/external/434769439.sd.mp4?s=0e5b5e1e8c8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e&profile_id=165&oauth2_token_id=57447761",
    title: "Street Style Video",
    fallback: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&h=1080&fit=crop&crop=center"
  },
  {
    url: "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9a064f3ae35579b2bbdf&profile_id=165&oauth2_token_id=57447761",
    title: "Fashion Lifestyle Video",
    fallback: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&h=1080&fit=crop&crop=center"
  }
]

// Additional product images for gallery
export const PRODUCT_GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop&crop=center",
  "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&h=800&fit=crop&crop=center",
  "https://images.unsplash.com/photo-1583743814966-8936f37fcfd8?w=800&h=800&fit=crop&crop=center",
  "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&h=800&fit=crop&crop=center",
  "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=800&fit=crop&crop=center",
  "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&h=800&fit=crop&crop=center",
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop&crop=center",
  "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&h=800&fit=crop&crop=center"
]

// Company information
export const COMPANY_INFO = {
  name: "Urban Cravin",
  description: "Premium t-shirts for the urban lifestyle",
  email: "hello@urbancravin.com",
  address: "123 Fashion Street, Style City, SC 12345"
}
