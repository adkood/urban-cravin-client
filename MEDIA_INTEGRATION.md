# Media Integration Documentation

This document outlines the free stock media integration in the Urban Cravin application.

## Media Sources

### Images
All images are sourced from **Unsplash** - a free stock photo platform:
- **License**: Unsplash License (free for commercial and personal use)
- **Quality**: High-resolution (up to 5K)
- **Format**: Optimized URLs with cropping and sizing parameters
- **Attribution**: Not required but appreciated

### Videos
Videos are sourced from **Pexels** and **Vimeo**:
- **License**: Free for commercial and personal use
- **Quality**: HD/4K available
- **Format**: MP4 with fallback images
- **Attribution**: Not required

## Image Integration

### Product Images
```javascript
// High-quality t-shirt product photos
const PRODUCT_IMAGES = {
  urbanClassic: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop&crop=center",
  streetArt: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500&h=500&fit=crop&crop=center",
  // ... more images
}
```

**Features:**
- Lazy loading for performance
- Error handling with fallbacks
- Hover effects and animations
- Responsive sizing
- Optimized for web delivery

### Testimonial Avatars
```javascript
// Professional profile photos
const TESTIMONIAL_AVATARS = {
  sarah: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
  mike: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  // ... more avatars
}
```

**Features:**
- Face-focused cropping
- Consistent sizing (150x150px)
- Professional appearance
- High-quality portraits

## Video Integration

### Hero Section Videos
```javascript
export const HERO_VIDEOS = [
  {
    url: "https://player.vimeo.com/external/371433846.sd.mp4?s=...",
    title: "Urban Fashion Video",
    fallback: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop&crop=center"
  }
]
```

**Features:**
- Auto-rotation every 10 seconds
- Manual video selection
- Fallback images for slow connections
- Error handling
- Smooth transitions
- Video indicators

## Image Gallery Component

### Features
- **Modal View**: Click to expand images
- **Navigation**: Previous/Next arrows
- **Thumbnails**: Quick image selection
- **Auto-play**: Optional slideshow mode
- **Responsive**: Works on all devices
- **Lazy Loading**: Performance optimized
- **Keyboard Navigation**: Arrow keys support

### Usage
```jsx
<ImageGallery 
  images={PRODUCT_GALLERY_IMAGES}
  showThumbnails={true}
  autoPlay={true}
  autoPlayInterval={4000}
/>
```

## Performance Optimizations

### Image Loading
- **Lazy Loading**: Images load only when needed
- **Error Handling**: Graceful fallbacks
- **Optimized URLs**: Pre-sized and cropped images
- **WebP Support**: Modern format when available

### Video Loading
- **Progressive Enhancement**: Fallback to images
- **Error Recovery**: Automatic fallback on video errors
- **Preloading**: Smart preloading strategy
- **Mobile Optimization**: Reduced data usage

## URL Parameters

### Unsplash Image URLs
```
https://images.unsplash.com/photo-{id}?w={width}&h={height}&fit=crop&crop={position}
```

**Parameters:**
- `w`: Width in pixels
- `h`: Height in pixels
- `fit=crop`: Maintain aspect ratio
- `crop=center`: Crop from center
- `crop=face`: Crop around faces (for avatars)

### Example Sizes
- **Product Images**: 500x500px
- **Gallery Images**: 800x800px
- **Hero Images**: 1920x1080px
- **Avatars**: 150x150px

## Media Management

### Adding New Images
1. Find high-quality image on Unsplash
2. Copy the photo ID from URL
3. Add to appropriate constant in `data.js`
4. Use proper sizing parameters

### Adding New Videos
1. Find free video on Pexels/Vimeo
2. Get direct MP4 URL
3. Add fallback image URL
4. Update `HERO_VIDEOS` array

### Best Practices
- **Consistent Sizing**: Use standard dimensions
- **Quality Control**: Only use high-resolution images
- **Performance**: Optimize for web delivery
- **Accessibility**: Include alt text and captions
- **Fallbacks**: Always provide backup options

## Legal Considerations

### Usage Rights
- **Unsplash**: Free for commercial use
- **Pexels**: Free for commercial use
- **Vimeo**: Check individual video licenses

### Attribution
- Not required but appreciated
- Can add credits in footer if desired
- Maintains good relationships with creators

## Future Enhancements

### Potential Improvements
- **CDN Integration**: Use image CDN for better performance
- **WebP Conversion**: Automatic format optimization
- **Image Compression**: Further size optimization
- **Video Streaming**: Adaptive bitrate streaming
- **Analytics**: Track image/video engagement
- **A/B Testing**: Test different media combinations

### Content Management
- **CMS Integration**: Dynamic content management
- **User Uploads**: Allow custom product images
- **Batch Processing**: Automated image optimization
- **Metadata**: Rich image information
