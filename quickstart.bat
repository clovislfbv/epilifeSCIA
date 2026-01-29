@echo off
REM Quick Start Script for Schedule App (Windows)
REM Usage: quickstart.bat

echo.
echo 📱 Emploi du Temps - Application iOS
echo ======================================
echo.

REM Check if we're in the right directory
if not exist "package.json" (
    echo ❌ Error: package.json not found
    echo Make sure you're in the epilifeSCIA directory
    pause
    exit /b 1
)

echo ✅ Found package.json
echo.

REM Check Node.js
where node >nul 2>nul
if errorlevel 1 (
    echo ❌ Node.js not found. Please install Node.js 16+
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo ✅ Node.js installed: %NODE_VERSION%
echo.

REM Check npm
where npm >nul 2>nul
if errorlevel 1 (
    echo ❌ npm not found
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm -v') do set NPM_VERSION=%%i
echo ✅ npm installed: %NPM_VERSION%
echo.

REM Install dependencies if node_modules doesn't exist
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    echo.
    call npm install
    
    echo.
    echo 📦 Installing additional packages...
    call npm install @react-native-async-storage/async-storage date-fns expo-task-manager
    
    echo.
    echo ✅ Dependencies installed!
) else (
    echo ✅ Dependencies already installed
)

echo.
echo ======================================
echo 🚀 Starting the app...
echo ======================================
echo.
echo Options once the server starts:
echo   • Press 'i' ^(if on Mac^) → Open on iOS Simulator
echo   • Press 'a' → Open on Android Emulator
echo   • Press 'w' → Open in web browser
echo   • Press 'r' → Reload
echo   • Press 'c' → Clear cache
echo   • Press 'q' → Quit
echo.
echo Or scan the QR code with Expo Go on your phone
echo.

REM Start Expo
call npm start

echo.
echo App stopped.
pause
