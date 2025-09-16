#!/bin/bash

echo "🚀 Starting Ena AI Development Environment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if MongoDB is running (optional)
if command -v mongod &> /dev/null; then
    if ! pgrep -x "mongod" > /dev/null; then
        echo "⚠️  MongoDB is not running. Please start MongoDB first."
        echo "   You can start it with: sudo systemctl start mongod"
        echo "   Or install MongoDB if not installed."
    fi
fi

# Function to cleanup background processes
cleanup() {
    echo "🛑 Shutting down development servers..."
    kill $FRONTEND_PID $BACKEND_PID 2>/dev/null
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Start backend
echo "🔧 Starting backend server..."
cd backend
if [ ! -f .env ]; then
    echo "⚠️  Backend .env file not found. Creating from template..."
    cp env.example .env
    echo "📝 Please edit backend/.env with your configuration before starting the server."
    echo "   Required: MONGODB_URI, JWT_SECRET, OPENAI_API_KEY, EMAIL_*"
    exit 1
fi

npm run dev &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Start frontend
echo "🎨 Starting frontend server..."
cd ..
if [ ! -f .env.local ]; then
    echo "⚠️  Frontend .env.local file not found. Creating from template..."
    cp env.local.example .env.local
    echo "📝 Please edit .env.local with your configuration."
fi

npm run dev &
FRONTEND_PID=$!

echo "✅ Development servers started!"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:5000"
echo "   API Health: http://localhost:5000/api/health"
echo ""
echo "Press Ctrl+C to stop all servers"

# Wait for both processes
wait
