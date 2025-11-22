#!/bin/bash

# Teeza AI Frameworks Website Deployment Script
# This script builds the project for production deployment

echo "🚀 Starting Teeza AI Frameworks Website Build Process..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Clean previous build
if [ -d "dist" ]; then
    echo "🧹 Cleaning previous build..."
    rm -rf dist
fi

# Build the project
echo "🏗️  Building for production..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build completed successfully!"
    echo "📁 Build files are in the 'dist' directory"
    echo ""
    echo "🌐 To deploy to Cloudflare Pages:"
    echo "   1. Upload the contents of the 'dist' folder"
    echo "   2. Or connect your Git repository to Cloudflare Pages"
    echo ""
    echo "🔍 To preview locally:"
    echo "   npm run preview"
else
    echo "❌ Build failed!"
    exit 1
fi
