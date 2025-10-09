@echo off
echo 🔧 Setting up ATS Resume Checker...

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    call npm install
)

REM Copy PDF.js worker file to public directory
echo 📄 Setting up PDF.js worker...
if exist "node_modules\pdfjs-dist\build\pdf.worker.min.mjs" (
    copy "node_modules\pdfjs-dist\build\pdf.worker.min.mjs" "public\pdf.worker.min.mjs" >nul
    echo ✅ PDF.js worker copied successfully
) else (
    echo ⚠️  Warning: PDF.js worker file not found. Please run 'npm install' first.
)

REM Check environment variables
if exist ".env.local" (
    findstr /C:"GOOGLE_API_KEY" .env.local >nul
    if %ERRORLEVEL% EQU 0 (
        echo ✅ Environment file exists
    ) else (
        echo ⚠️  Warning: GOOGLE_API_KEY not found in .env.local
    )
) else (
    echo ⚠️  Warning: .env.local file not found. Please create it with your Google API key.
)

echo 🎉 Setup complete! Run 'npm run dev' to start the development server.
pause