# 🆓 Free AI Setup Guide

Since your free OpenAI API key isn't working, here are **3 free alternatives**:

## Option 1: Ollama (Local AI - Completely Free) 🏠

### Install Ollama:
```bash
# Linux
curl -fsSL https://ollama.ai/install.sh | sh

# macOS
brew install ollama

# Windows
# Download from https://ollama.ai/download
```

### Start Ollama:
```bash
ollama serve
```

### Download a model:
```bash
ollama pull llama2
```

### Update your .env file:
```env
OLLAMA_URL=http://localhost:11434
```

## Option 2: Hugging Face (Free API) 🌟

### Get Free API Key:
1. Go to https://huggingface.co/
2. Create free account
3. Go to Settings → Access Tokens
4. Create new token

### Update your .env file:
```env
HUGGINGFACE_API_KEY=your-huggingface-token
```

## Option 3: New OpenAI Account 🔑

### Get New Free API Key:
1. Go to https://platform.openai.com/signup
2. Use different email
3. Get new API key
4. Update your .env file

## Quick Test:

After setting up any option, restart your backend:
```bash
cd backend
npm run dev
```

Then try sending a message in your chat!

## Priority Order:
1. **Ollama** (best - runs locally, no limits)
2. **Hugging Face** (good - free tier)
3. **New OpenAI** (if others don't work)


