# 🚀 Ena AI Setup Guide

## 📝 Environment Configuration

### Backend Environment (.env file in backend/ directory)

Copy this exact content into `backend/.env`:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/leena-ai

# JWT Secret
JWT_SECRET=leena-ai-super-secret-jwt-key-2024-change-in-production

# OpenAI Configuration
OPENAI_API_KEY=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
OPENAI_MODEL=gpt-3.5-turbos isus

# Email Configuration (Optional - can be configured later)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads

# CORS
FRONTEND_URL=http://localhost:3000
```

### Frontend Environment (.env.local file in root directory)

Copy this exact content into `.env.local`:

```env
# Frontend Environment Variables
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# EmailJS Configuration (for fallback)
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your-emailjs-service-id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your-emailjs-template-id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your-emailjs-public-key
```

## 🗄️ Database Setup

### Option 1: Local MongoDB (Recommended for development)

```bash
# Install MongoDB
sudo apt update
sudo apt install mongodb

# Start MongoDB service
sudo systemctl start mongodb
sudo systemctl enable mongodb

# Check if MongoDB is running
sudo systemctl status mongodb
```

### Option 2: MongoDB Atlas (Cloud - Free tier)

1. Go to https://www.mongodb.com/atlas
2. Create free account
3. Create a cluster
4. Get connection string and replace `MONGODB_URI` in backend/.env

## 🚀 Quick Start Commands

```bash
# 1. Install dependencies
npm install
cd backend && npm install && cd ..

# 2. Start MongoDB (if using local)
sudo systemctl start mongodb

# 3. Start development servers
./start-dev.sh

# Or start manually:
# Terminal 1: cd backend && npm run dev
# Terminal 2: npm run dev
```

## ✅ Verification Steps

1. **Backend Health Check**: http://localhost:5000/api/health
2. **Frontend**: http://localhost:3000
3. **Database**: MongoDB should be running
4. **OpenAI**: API key is configured

## 🔧 Troubleshooting

### If MongoDB fails to start:
```bash
sudo systemctl status mongodb
sudo journalctl -u mongodb
```

### If backend fails to start:
```bash
cd backend
npm install
node test.js  # Test database connection
```

### If frontend can't connect to backend:
- Check if backend is running on port 5000
- Verify NEXT_PUBLIC_API_URL in .env.local
- Check browser console for CORS errors
