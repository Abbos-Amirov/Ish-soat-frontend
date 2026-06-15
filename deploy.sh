#!/bin/bash

# Deployment script for frontend
set -e

echo "📦 Installing dependencies..."
npm install

echo "🏗️  Building frontend..."
npm run build

echo "✅ Frontend build complete"
echo ""
echo "📝 Next steps:"
echo "Run: docker build -t ish-soati-frontend ."
echo "Run: docker run -d -p 80:80 --name ish-soati-frontend ish-soati-frontend"
echo ""
echo "Or use docker-compose:"
echo "Run: docker-compose -f docker-compose.frontend.yml up -d"
echo ""
echo "✨ Frontend is ready for deployment!"
