# Environment Variables for Ena AI

Create a `.env` file in the root directory with the following variables:

## Application
```
NEXT_PUBLIC_APP_NAME=Ena AI
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

## Database (for future use)
```
DATABASE_URL=your_database_url_here
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=leena_ai
DATABASE_USER=your_username
DATABASE_PASSWORD=your_password
```

## Authentication (for future use)
```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_here
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
```

## AI/API Keys (for future use)
```
OPENAI_API_KEY=your_openai_api_key_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here
GOOGLE_AI_API_KEY=your_google_ai_api_key_here
```

## Email Service (for future use)
```
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=your_email@gmail.com
EMAIL_SERVER_PASSWORD=your_email_password
EMAIL_FROM=noreply@leena.ai
```

## Payment/Stripe (for future use)
```
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

## Cloud Storage (for future use)
```
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_REGION=us-east-1
AWS_S3_BUCKET=leena-ai-storage
```

## Analytics (for future use)
```
GOOGLE_ANALYTICS_ID=your_ga_id
MIXPANEL_TOKEN=your_mixpanel_token
```

## Feature Flags
```
NEXT_PUBLIC_ENABLE_CHAT=true
NEXT_PUBLIC_ENABLE_USER_PROFILES=true
NEXT_PUBLIC_ENABLE_PAYMENTS=false
NEXT_PUBLIC_ENABLE_ANALYTICS=false
```

## Rate Limiting
```
RATE_LIMIT_MAX_REQUESTS=100
RATE_LIMIT_WINDOW_MS=900000
```

## EmailJS Configuration
```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_emailjs_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

## Security
```
JWT_SECRET=your_jwt_secret_here
ENCRYPTION_KEY=your_encryption_key_here
```

## Setup Instructions

1. Create a `.env` file in the root directory
2. Copy the variables above and fill in your actual values
3. For variables marked "for future use", you can leave them as placeholders for now
4. Make sure to add `.env` to your `.gitignore` file to keep sensitive data secure

## Important Notes

- Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser
- Keep sensitive keys (API keys, secrets) private and never commit them to version control
- Use different values for development, staging, and production environments 