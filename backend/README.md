# Ena AI Backend

A comprehensive Node.js backend for the Ena AI chat application, built with Express.js, MongoDB, and OpenAI integration.

## 🚀 Features

- **Authentication & Authorization**: JWT-based auth with role-based access control
- **AI Chat Integration**: OpenAI GPT models with conversation management
- **User Management**: User profiles, subscriptions, and preferences
- **Email System**: Nodemailer integration with beautiful email templates
- **Rate Limiting**: API rate limiting for security
- **File Upload**: Support for file attachments in messages
- **Real-time Features**: Socket.io integration for live chat
- **Security**: Helmet.js, CORS, input validation, and error handling
- **Database**: MongoDB with Mongoose ODM
- **Logging**: Morgan HTTP request logging

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud)
- OpenAI API key
- Email service (Gmail, SendGrid, etc.)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` with your configuration:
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

4. **Start the server**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## 📚 API Documentation

### Authentication Endpoints

#### POST `/api/auth/register`
Register a new user
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### POST `/api/auth/login`
Login user
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### GET `/api/auth/me`
Get current user profile (requires auth)

#### PUT `/api/auth/profile`
Update user profile (requires auth)
```json
{
  "name": "John Updated",
  "preferences": {
    "theme": "dark",
    "language": "en"
  }
}
```

#### POST `/api/auth/forgot-password`
Request password reset
```json
{
  "email": "john@example.com"
}
```

#### PUT `/api/auth/reset-password/:resetToken`
Reset password
```json
{
  "password": "newpassword123"
}
```

### Chat Endpoints

#### GET `/api/chat`
Get all chats for user (requires auth)
```
Query params: page, limit, type, isArchived
```

#### GET `/api/chat/:id`
Get single chat with messages (requires auth)
```
Query params: page, limit
```

#### POST `/api/chat`
Create new chat (requires auth)
```json
{
  "title": "New Chat",
  "description": "Chat description",
  "type": "general",
  "settings": {
    "model": "gpt-3.5-turbo",
    "temperature": 0.7
  }
}
```

#### POST `/api/chat/:id/message`
Send message and get AI response (requires auth)
```json
{
  "content": "Hello, how are you?",
  "type": "text"
}
```

#### PUT `/api/chat/:id`
Update chat (requires auth)
```json
{
  "title": "Updated Title",
  "description": "Updated description"
}
```

#### DELETE `/api/chat/:id`
Delete chat (requires auth)

### Message Endpoints

#### GET `/api/messages/chat/:chatId`
Get messages for a chat (requires auth)

#### PUT `/api/messages/:id`
Edit message (requires auth)
```json
{
  "content": "Updated message content"
}
```

#### DELETE `/api/messages/:id`
Delete message (requires auth)

#### POST `/api/messages/:id/reaction`
Add reaction to message (requires auth)
```json
{
  "emoji": "👍"
}
```

### Contact Endpoints

#### POST `/api/contact`
Send contact form message
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Support Request",
  "message": "I need help with..."
}
```

## 🔧 Configuration

### Database Models

- **User**: Authentication, profiles, subscriptions
- **Chat**: Conversation management and settings
- **Message**: Individual messages with metadata

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment | development |
| `MONGODB_URI` | MongoDB connection string | - |
| `JWT_SECRET` | JWT signing secret | - |
| `JWT_EXPIRE` | JWT expiration time | 7d |
| `OPENAI_API_KEY` | OpenAI API key | - |
| `OPENAI_MODEL` | Default AI model | gpt-3.5-turbo |
| `EMAIL_HOST` | SMTP host | - |
| `EMAIL_PORT` | SMTP port | - |
| `EMAIL_USER` | SMTP username | - |
| `EMAIL_PASS` | SMTP password | - |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:3000 |

## 🚀 Deployment

### Production Setup

1. **Environment Variables**
   - Set `NODE_ENV=production`
   - Use production MongoDB URI
   - Configure production email settings
   - Set strong JWT secret

2. **Security**
   - Enable HTTPS
   - Configure proper CORS settings
   - Set up rate limiting
   - Use environment variables for secrets

3. **Monitoring**
   - Set up logging (Winston, etc.)
   - Configure error tracking
   - Monitor API usage

### Docker Deployment

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## 📝 Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests
- `npm run lint` - Run ESLint

## 🔒 Security Features

- JWT authentication
- Password hashing with bcrypt
- Input validation with express-validator
- Rate limiting
- CORS protection
- Helmet.js security headers
- SQL injection prevention (MongoDB)
- XSS protection

## 📊 Performance

- Database indexing for optimal queries
- Response compression
- Efficient pagination
- Caching strategies
- Connection pooling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For support, email support@leena.ai or create an issue in the repository.
