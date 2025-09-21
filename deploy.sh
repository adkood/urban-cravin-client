#!/bin/bash

# Urban Cravin Deployment Script
echo "🚀 Deploying Urban Cravin to Vercel..."

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "📦 Installing Vercel CLI..."
    npm install vercel --save-dev
fi

# Build the project
echo "🔨 Building project..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    
    # Deploy to Vercel
    echo "🚀 Deploying to Vercel..."
    npx vercel --prod
    
    echo "🎉 Deployment complete!"
    echo "Your website should be live at the URL provided above."
else
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi
