# Ena AI - Full Stack Chat Application

A modern, full-stack AI chat application built with Next.js frontend and Node.js backend, featuring OpenAI integration, real-time messaging, and beautiful UI.

## 🚀 Features

### Frontend (Next.js)
- ✨ **Modern UI/UX** - Beautiful, responsive design with dark/light themes
- 🎨 **Animated Elements** - Smooth animations and transitions
- 📱 **Mobile Responsive** - Works perfectly on all devices
- 🔄 **Real-time Chat** - Live messaging with typing indicators
- 🎯 **Theme Switching** - Dark/light mode with CSS variables
- 📝 **Form Validation** - Comprehensive input validation
- 🔐 **Authentication** - Sign up, sign in, password reset
- 💬 **Chat Management** - Create, edit, archive, delete conversations
- 📊 **User Dashboard** - Profile management and statistics

### Backend (Node.js)
- 🔐 **JWT Authentication** - Secure user authentication
- 🤖 **OpenAI Integration** - GPT models for AI responses
- 📧 **Email System** - Beautiful email templates with Nodemailer
- 🗄️ **MongoDB Database** - Scalable data storage with Mongoose
- 🛡️ **Security** - Rate limiting, CORS, input validation
- 📈 **User Management** - Profiles, subscriptions, preferences
- 🔄 **Real-time Features** - Socket.io for live updates
- 📁 **File Upload** - Support for file attachments
- 📊 **Analytics** - Usage tracking and statistics

## 🏗️ Architecture

```
leena.ai/
├── app/                    # Next.js frontend
│   ├── (main)/            # Main pages
│   ├── chat/              # Chat interface
│   └── globals.css        # Global styles
├── components/            # React components
├── contexts/              # React contexts
├── lib/                   # Utility functions
└── backend/               # Node.js backend
    ├── routes/            # API routes
    ├── models/            # Database models
    ├── middleware/        # Express middleware
    ├── utils/             # Utility functions
    └── config/            # Configuration files
```

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **EmailJS** - Contact form integration

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **OpenAI** - AI integration
- **Nodemailer** - Email service
- **Socket.io** - Real-time communication

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud)
- OpenAI API key
- Email service (Gmail, SendGrid, etc.)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd leena.ai
```

### 2. Frontend Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

### 3. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Copy environment template
cp env.example .env

# Edit .env with your configuration
nano .env

# Start the backend server
npm run dev
```

The backend will be available at `http://localhost:5000`

### 4. Environment Configuration

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your-emailjs-service-id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your-emailjs-template-id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your-emailjs-public-key
```

#### Backend (.env)
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/leena-ai

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d

# OpenAI Configuration
OPENAI_API_KEY=your-openai-api-key
OPENAI_MODEL=gpt-3.5-turbo

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

## 📚 API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `POST /api/auth/forgot-password` - Request password reset

### Chat
- `GET /api/chat` - Get user chats
- `POST /api/chat` - Create new chat
- `GET /api/chat/:id` - Get chat with messages
- `POST /api/chat/:id/message` - Send message
- `PUT /api/chat/:id` - Update chat
- `DELETE /api/chat/:id` - Delete chat

### Messages
- `GET /api/messages/chat/:chatId` - Get chat messages
- `PUT /api/messages/:id` - Edit message
- `DELETE /api/messages/:id` - Delete message
- `POST /api/messages/:id/reaction` - Add reaction

### Contact
- `POST /api/contact` - Send contact form

## 🎨 UI Components

### Pages
- **Home** - Welcome screen with features
- **Chat** - Main chat interface
- **Sign In/Sign Up** - Authentication
- **Contact** - Contact form
- **Pricing** - Subscription plans
- **Profile** - User settings

### Components
- **ChatHeader** - Chat navigation
- **ChatInput** - Message input
- **MessagesArea** - Message display
- **Sidebar** - Chat list
- **AnimatedBubbles** - Background animation
- **Modals** - Success, error, limit modals

## 🔒 Security Features

- JWT authentication with refresh tokens
- Password hashing with bcrypt
- Input validation and sanitization
- Rate limiting and CORS protection
- Helmet.js security headers
- SQL injection prevention
- XSS protection

## 📊 Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (user/admin),
  subscription: {
    plan: String (free/pro/enterprise),
    status: String (active/inactive/cancelled)
  },
  preferences: {
    theme: String (light/dark/auto),
    language: String
  }
}
```

### Chat Model
```javascript
{
  user: ObjectId (ref: User),
  title: String,
  type: String (general/code/creative),
  settings: {
    model: String,
    temperature: Number,
    maxTokens: Number
  },
  isActive: Boolean,
  lastMessageAt: Date
}
```

### Message Model
```javascript
{
  chat: ObjectId (ref: Chat),
  user: ObjectId (ref: User),
  role: String (user/assistant/system),
  content: String,
  metadata: {
    tokens: Number,
    model: String,
    processingTime: Number
  }
}
```

## 🚀 Deployment

### Frontend (Vercel)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Backend (Railway/Heroku)
```bash
# Set environment variables
# Deploy using your preferred platform
```

### Database (MongoDB Atlas)
1. Create MongoDB Atlas account
2. Create cluster
3. Get connection string
4. Update backend environment variables

## 🧪 Testing

### Frontend
```bash
npm run test
npm run test:e2e
```

### Backend
```bash
cd backend
npm test
```

## 📈 Performance

- **Frontend**: Next.js optimization, code splitting
- **Backend**: Database indexing, connection pooling
- **Database**: Efficient queries, pagination
- **Caching**: Redis for session storage
- **CDN**: Static asset optimization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- 📧 Email: support@leena.ai
- 📖 Documentation: [Wiki](link-to-wiki)
- 🐛 Issues: [GitHub Issues](link-to-issues)

## 🙏 Acknowledgments

- OpenAI for AI capabilities
- Next.js team for the amazing framework
- Tailwind CSS for the utility-first approach
- All contributors and supporters

---

**Made with ❤️ by the Ena AI Team** 