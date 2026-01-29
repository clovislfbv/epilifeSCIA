#!/bin/bash
# Quick Start Script for Schedule App
# Usage: bash quickstart.sh

echo "📱 Emploi du Temps - Application iOS"
echo "======================================"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found"
    echo "Make sure you're in the epilifeSCIA directory"
    exit 1
fi

echo "✅ Found package.json"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js 16+"
    exit 1
fi

NODE_VERSION=$(node -v)
echo "✅ Node.js installed: $NODE_VERSION"
echo ""

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm not found"
    exit 1
fi

NPM_VERSION=$(npm -v)
echo "✅ npm installed: $NPM_VERSION"
echo ""

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    echo ""
    npm install
    
    echo ""
    echo "📦 Installing additional packages..."
    npm install @react-native-async-storage/async-storage date-fns expo-task-manager
    
    echo ""
    echo "✅ Dependencies installed!"
else
    echo "✅ Dependencies already installed"
fi

echo ""
echo "======================================"
echo "🚀 Starting the app..."
echo "======================================"
echo ""
echo "Options once the server starts:"
echo "  • Press 'i' → Open on iOS Simulator (Mac)"
echo "  • Press 'a' → Open on Android Emulator"
echo "  • Press 'w' → Open in web browser"
echo "  • Press 'r' → Reload"
echo "  • Press 'c' → Clear cache"
echo "  • Press 'q' → Quit"
echo ""
echo "Or scan the QR code with Expo Go on your phone"
echo ""

# Start Expo
npm start

echo ""
echo "App stopped."
