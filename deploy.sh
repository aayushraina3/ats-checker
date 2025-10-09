#!/bin/bash

# Deployment script for ATS Resume Checker
echo "🚀 Starting deployment process..."

# Check if required environment variables are set
if [ -z "$GOOGLE_API_KEY" ]; then
    echo "❌ Error: GOOGLE_API_KEY environment variable is not set"
    exit 1
fi

echo "✅ Environment variables check passed"

# Install dependencies
echo "📦 Installing dependencies..."
npm ci

# Type check
echo "🔍 Running type check..."
npm run type-check

# Lint code
echo "🧹 Linting code..."
npm run lint

# Build application
echo "🏗️ Building application..."
npm run build

echo "✅ Deployment build completed successfully!"
echo "🎉 Ready to deploy!"

# Optional: Start the application locally to test
if [ "$1" = "--test" ]; then
    echo "🧪 Starting application for testing..."
    npm start
fi