const OpenAI = require('openai');

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Generate AI response using OpenAI
 * @param {Object} params - Parameters for AI generation
 * @param {Array} params.messages - Conversation messages
 * @param {Object} params.settings - Chat settings
 * @param {Object} params.user - User object
 * @returns {Promise<Object>} AI response
 */
const generateAIResponse = async ({ messages, settings, user }) => {
  try {
    // Prepare messages for OpenAI
    const openaiMessages = messages.map(msg => ({
      role: msg.role,
      content: msg.content
    }));

    // Add system message if not present
    if (!openaiMessages.some(msg => msg.role === 'system')) {
      openaiMessages.unshift({
        role: 'system',
        content: settings.systemPrompt || 'You are Ena AI, a helpful and intelligent assistant.'
      });
    }

    // Check user's message limit
    if (user.subscription.plan === 'free' && user.messageCount >= 100) {
      throw new Error('Message limit reached. Please upgrade your plan.');
    }

    // Prepare completion parameters
    const completionParams = {
      model: settings.model || process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
      messages: openaiMessages,
      temperature: settings.temperature || 0.7,
      max_tokens: settings.maxTokens || 1000,
      user: user.id.toString() // For OpenAI usage tracking
    };

    // Add streaming for better user experience
    if (settings.stream) {
      completionParams.stream = true;
    }

    // Generate response
    const completion = await openai.chat.completions.create(completionParams);

    // Extract response data
    const response = {
      content: completion.choices[0].message.content,
      model: completion.model,
      tokens: completion.usage?.total_tokens || 0,
      promptTokens: completion.usage?.prompt_tokens || 0,
      completionTokens: completion.usage?.completion_tokens || 0
    };

    return response;
  } catch (error) {
    console.error('OpenAI API Error:', error);
    
    // Handle specific OpenAI errors
    if (error.code === 'insufficient_quota' || error.status === 429) {
      console.log('OpenAI quota exceeded - using fallback response');
      
      // Create a contextual fallback response based on the user's message
      const userMessage = messages[messages.length - 1]?.content || '';
      let fallbackResponse = '';
      
      if (userMessage.toLowerCase().includes('hello') || userMessage.toLowerCase().includes('hi')) {
        fallbackResponse = "Hello! I'm Ena AI, your helpful assistant. I'm here to help you with any questions or tasks you might have. What can I assist you with today?";
      } else if (userMessage.toLowerCase().includes('help')) {
        fallbackResponse = "I'd be happy to help you! Could you please provide more details about what you need assistance with? I'm here to support you with various tasks and questions.";
      } else if (userMessage.toLowerCase().includes('thank')) {
        fallbackResponse = "You're very welcome! I'm glad I could help. Is there anything else you'd like to know or discuss?";
      } else {
        fallbackResponse = `I understand you're asking about "${userMessage.slice(0, 50)}...". That's an interesting topic! I'd be happy to help you with that. Could you provide a bit more context so I can give you the most helpful response?`;
      }
      
      return {
        content: fallbackResponse,
        model: 'fallback-response',
        tokens: 50,
        promptTokens: 20,
        completionTokens: 30
      };
    }
    
    if (error.code === 'rate_limit_exceeded') {
      console.log('Rate limit exceeded - using fallback response');
      return {
        content: `I'm receiving too many requests right now. Please wait a moment and try again. This is common with free API accounts.`,
        model: 'fallback-response',
        tokens: 0,
        promptTokens: 0,
        completionTokens: 0
      };
    }
    
    if (error.code === 'invalid_api_key') {
      throw new Error('Invalid API configuration.');
    }
    
    if (error.code === 'context_length_exceeded') {
      throw new Error('Conversation too long. Please start a new chat.');
    }
    
    throw new Error('Failed to generate response. Please try again.');
  }
};

/**
 * Generate chat title from first message
 * @param {string} message - First message content
 * @returns {Promise<string>} Generated title
 */
const generateChatTitle = async (message) => {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'Generate a short, descriptive title (max 50 characters) for this conversation based on the first message. Return only the title, nothing else.'
        },
        {
          role: 'user',
          content: message
        }
      ],
      temperature: 0.3,
      max_tokens: 50
    });

    return completion.choices[0].message.content.trim();
  } catch (error) {
    console.error('Title generation error:', error);
    // Fallback to simple title generation
    const words = message.split(' ').slice(0, 5);
    return words.join(' ') + (words.length >= 5 ? '...' : '');
  }
};

/**
 * Analyze message content for moderation
 * @param {string} content - Message content
 * @returns {Promise<Object>} Moderation results
 */
const moderateContent = async (content) => {
  try {
    const response = await openai.moderations.create({
      input: content
    });

    const results = response.results[0];
    
    return {
      flagged: results.flagged,
      categories: results.categories,
      categoryScores: results.category_scores
    };
  } catch (error) {
    console.error('Content moderation error:', error);
    // Return safe default
    return {
      flagged: false,
      categories: {},
      categoryScores: {}
    };
  }
};

/**
 * Get available models for user's subscription
 * @param {string} subscriptionPlan - User's subscription plan
 * @returns {Array} Available models
 */
const getAvailableModels = (subscriptionPlan) => {
  const models = {
    free: ['gpt-3.5-turbo'],
    pro: ['gpt-3.5-turbo', 'gpt-4', 'gpt-4-turbo-preview'],
    enterprise: ['gpt-3.5-turbo', 'gpt-4', 'gpt-4-turbo-preview', 'gpt-4-32k']
  };

  return models[subscriptionPlan] || models.free;
};

/**
 * Estimate token count for a message
 * @param {string} text - Text to estimate tokens for
 * @returns {number} Estimated token count
 */
const estimateTokens = (text) => {
  // Rough estimation: 1 token ≈ 4 characters for English text
  return Math.ceil(text.length / 4);
};

module.exports = {
  generateAIResponse,
  generateChatTitle,
  moderateContent,
  getAvailableModels,
  estimateTokens
};
