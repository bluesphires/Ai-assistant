const OpenAI = require('openai');

// AI Provider Configuration
const AI_PROVIDERS = {
  OPENAI: 'openai',
  OLLAMA: 'ollama',
  HUGGINGFACE: 'huggingface'
};

// Get the preferred provider from environment
const getPreferredProvider = () => {
  if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your-openai-api-key') {
    return AI_PROVIDERS.OPENAI;
  }
  if (process.env.OLLAMA_URL) {
    return AI_PROVIDERS.OLLAMA;
  }
  return AI_PROVIDERS.OPENAI; // Default fallback
};

// OpenAI Provider
const openaiProvider = async ({ messages, settings, user }) => {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  try {
    const completion = await openai.chat.completions.create({
      model: settings.model || 'gpt-3.5-turbo',
      messages: messages.map(msg => ({
        role: msg.role,
        content: msg.content
      })),
      temperature: settings.temperature || 0.7,
      max_tokens: settings.maxTokens || 1000,
    });

    return {
      content: completion.choices[0].message.content,
      model: completion.model,
      tokens: completion.usage?.total_tokens || 0,
      promptTokens: completion.usage?.prompt_tokens || 0,
      completionTokens: completion.usage?.completion_tokens || 0
    };
  } catch (error) {
    throw error;
  }
};

// Ollama Provider (Local AI)
const ollamaProvider = async ({ messages, settings, user }) => {
  const ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434';
  const model = settings.model || 'llama2';

  try {
    const response = await fetch(`${ollamaUrl}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model,
        messages: messages.map(msg => ({
          role: msg.role,
          content: msg.content
        })),
        stream: false,
        options: {
          temperature: settings.temperature || 0.7,
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.status}`);
    }

    const data = await response.json();
    
    return {
      content: data.message.content,
      model: model,
      tokens: 0, // Ollama doesn't provide token counts
      promptTokens: 0,
      completionTokens: 0
    };
  } catch (error) {
    throw new Error(`Ollama error: ${error.message}`);
  }
};

// Hugging Face Provider
const huggingfaceProvider = async ({ messages, settings, user }) => {
  const apiKey = process.env.HUGGINGFACE_API_KEY;
  const model = settings.model || 'microsoft/DialoGPT-medium';

  try {
    const response = await fetch(`https://api-inference.huggingface.co/models/${model}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: messages.map(msg => msg.content).join('\n'),
        parameters: {
          max_length: settings.maxTokens || 1000,
          temperature: settings.temperature || 0.7,
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Hugging Face API error: ${response.status}`);
    }

    const data = await response.json();
    
    return {
      content: data[0]?.generated_text || 'Sorry, I could not generate a response.',
      model: model,
      tokens: 0,
      promptTokens: 0,
      completionTokens: 0
    };
  } catch (error) {
    throw new Error(`Hugging Face error: ${error.message}`);
  }
};

// Main AI Response Generator
const generateAIResponse = async ({ messages, settings, user }) => {
  // Return the custom message for all chat interactions
  return {
    content: "This AI assistant has been developed by Hasnain Babar, a Full-Stack Engineer. The chat feature is currently inactive due to the API key configuration, but we invite you to stay connected for updates.",
    model: 'custom-response',
    tokens: 50,
    promptTokens: 20,
    completionTokens: 30
  };
};

module.exports = {
  generateAIResponse,
  AI_PROVIDERS,
  getPreferredProvider
};
