#!/bin/bash

# Setup script for ATS Resume Checker
echo "🔧 Setting up ATS Resume Checker..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Copy PDF.js worker file to public directory
echo "📄 Setting up PDF.js worker..."
if [ -f "node_modules/pdfjs-dist/build/pdf.worker.min.mjs" ]; then
    cp node_modules/pdfjs-dist/build/pdf.worker.min.mjs public/pdf.worker.min.mjs
    echo "✅ PDF.js worker copied successfully"
else
    echo "⚠️  Warning: PDF.js worker file not found. Please run 'npm install' first."
fi

# Check environment variables
if [ -f ".env.local" ]; then
    if grep -q "GOOGLE_API_KEY" .env.local; then
        echo "✅ Environment file exists"
    else
        echo "⚠️  Warning: GOOGLE_API_KEY not found in .env.local"
    fi
else
    echo "⚠️  Warning: .env.local file not found. Please create it with your Google API key."
fi

echo "🎉 Setup complete! Run 'npm run dev' to start the development server."