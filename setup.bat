@echo off
REM AI Code Reviewer - Setup Script for Windows

echo 🚀 Setting up AI Code Reviewer...

REM Check Node.js installation
node --version >nul 2>&1
if %errorlevel% neq 0 (
  echo ❌ Node.js is not installed. Please install Node.js v18+
  exit /b 1
)

echo ✅ Node.js version: 
node --version

REM Setup Backend
echo.
echo 📦 Setting up Backend...
cd backend
call npm install
echo ✅ Backend dependencies installed

REM Create .env if it doesn't exist
if not exist .env (
  echo.
  echo ⚠️  .env file not found in backend!
  echo Please create .env with your OpenAI API key:
  echo.
  echo OPENAI_API_KEY=sk-your-actual-key-here
  echo PORT=5000
  echo NODE_ENV=development
)

cd ..

REM Setup Frontend
echo.
echo 📦 Setting up Frontend...
cd frontend
call npm install
echo ✅ Frontend dependencies installed

cd ..

echo.
echo ✨ Setup complete!
echo.
echo 📝 Next steps:
echo 1. Add your OpenAI API key to backend\.env
echo 2. Run backend:   cd backend ^&^& npm run dev
echo 3. Run frontend:  cd frontend ^&^& npm run dev
echo 4. Open http://localhost:5173
echo.
echo Happy coding! 🎉
