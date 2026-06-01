#!/bin/bash

# AI Code Reviewer - Setup Script
# This script sets up the entire project

echo "🚀 Setting up AI Code Reviewer..."

# Check Node.js installation
if ! command -v node &> /dev/null; then
  echo "❌ Node.js is not installed. Please install Node.js v18+"
  exit 1
fi

echo "✅ Node.js version: $(node --version)"

# Setup Backend
echo ""
echo "📦 Setting up Backend..."
cd backend
npm install
echo "✅ Backend dependencies installed"

# Create .env if it doesn't exist
if [ ! -f .env ]; then
  echo ""
  echo "⚠️  .env file not found in backend!"
  echo "Please create .env with your OpenAI API key:"
  echo ""
  echo "OPENAI_API_KEY=sk-your-actual-key-here"
  echo "PORT=5000"
  echo "NODE_ENV=development"
fi

cd ..

# Setup Frontend
echo ""
echo "📦 Setting up Frontend..."
cd frontend
npm install
echo "✅ Frontend dependencies installed"

cd ..

echo ""
echo "✨ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Add your OpenAI API key to backend/.env"
echo "2. Run backend:   cd backend && npm run dev"
echo "3. Run frontend:  cd frontend && npm run dev"
echo "4. Open http://localhost:5173"
echo ""
echo "Happy coding! 🎉"
