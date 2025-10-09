@echo off
echo 🚀 Starting deployment process...

REM Check if required environment variables are set
if "%GOOGLE_API_KEY%"=="" (
    echo ❌ Error: GOOGLE_API_KEY environment variable is not set
    exit /b 1
)

echo ✅ Environment variables check passed

REM Install dependencies
echo 📦 Installing dependencies...
call npm ci

REM Type check
echo 🔍 Running type check...
call npm run type-check

REM Lint code
echo 🧹 Linting code...
call npm run lint

REM Build application
echo 🏗️ Building application...
call npm run build

echo ✅ Deployment build completed successfully!
echo 🎉 Ready to deploy!

REM Optional: Start the application locally to test
if "%1"=="--test" (
    echo 🧪 Starting application for testing...
    call npm start
)