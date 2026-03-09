#!/bin/bash

# Get the project root directory
PROJECT_ROOT="$(cd "$(dirname "$0")" && pwd)"

echo "🚀 Starting Lumina Mind..."
echo ""

# Kill existing processes
pkill -f "tsx src/index.ts" 2>/dev/null || true
pkill -f "next dev" 2>/dev/null || true
sleep 1

# Start server
echo "Starting server on http://localhost:3001..."
cd "$PROJECT_ROOT/packages/server" && npx tsx src/index.ts > server.log 2>&1 &
echo "✓ Server PID: $!"

sleep 3

# Start web
echo ""
echo "Starting web frontend on http://localhost:3000..."
cd "$PROJECT_ROOT/packages/web" && npm run dev > web.log 2>&1 &
echo "✓ Web PID: $!"

sleep 3

echo ""
echo "========================================"
echo "✅ Lumina Mind is running!"
echo "========================================"
echo ""
echo "📱 Open your browser: http://localhost:3000"
echo "🔌 API server: http://localhost:3001"
echo ""
echo "Features:"
echo "  • Create and manage flashcards"
echo "  • AI-powered card generation"
echo "  • Spaced repetition review (SM2 algorithm)"
echo "  • Export/Import data (JSON format)"
echo "  • BYOK (Bring Your Own Key) for AI"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Wait for interrupt
trap 'echo ""; echo "🛑 Stopping servers..."; pkill -f "tsx src/index.ts"; pkill -f "next dev"; exit 0' INT
wait