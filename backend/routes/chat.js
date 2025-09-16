const express = require('express');
const { body, validationResult } = require('express-validator');
const Chat = require('../models/Chat');
const Message = require('../models/Message');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const { generateAIResponse } = require('../utils/ai-providers');

const router = express.Router();

// @desc    Get all chats for user
// @route   GET /api/chat
// @access  Private
router.get('/', protect, async (req, res, next) => {
  try {
    const { page = 1, limit = 20, type, isArchived = false } = req.query;
    
    const query = { user: req.user.id };
    
    if (type) query.type = type;
    if (isArchived !== undefined) query.isArchived = isArchived === 'true';
    
    const chats = await Chat.find(query)
      .populate('lastMessage')
      .sort({ lastMessageAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Chat.countDocuments(query);

    res.status(200).json({
      status: 'success',
      data: {
        chats,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalChats: total,
          hasNext: page * limit < total,
          hasPrev: page > 1
        }
      }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get single chat with messages
// @route   GET /api/chat/:id
// @access  Private
router.get('/:id', protect, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { page = 1, limit = 50 } = req.query;

    const chat = await Chat.findOne({ _id: id, user: req.user.id });
    if (!chat) {
      return res.status(404).json({
        status: 'error',
        message: 'Chat not found'
      });
    }

    const messages = await Message.find({ chat: id })
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const totalMessages = await Message.countDocuments({ chat: id });

    res.status(200).json({
      status: 'success',
      data: {
        chat,
        messages: messages.reverse(), // Reverse to get chronological order
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalMessages / limit),
          totalMessages,
          hasNext: page * limit < totalMessages,
          hasPrev: page > 1
        }
      }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Create new chat
// @route   POST /api/chat
// @access  Private
router.post('/', protect, [
  body('title')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Title must be between 1 and 100 characters'),
  body('type')
    .optional()
    .isIn(['general', 'code', 'creative', 'analysis', 'custom'])
    .withMessage('Invalid chat type'),
  body('settings')
    .optional()
    .isObject()
    .withMessage('Settings must be an object')
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { title, description, type, settings, tags } = req.body;

    const chat = await Chat.create({
      user: req.user.id,
      title,
      description,
      type: type || 'general',
      settings: settings || {},
      tags: tags || [],
      metadata: {
        browser: req.headers['user-agent'],
        ipAddress: req.ip
      }
    });

    res.status(201).json({
      status: 'success',
      message: 'Chat created successfully',
      data: { chat }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Send message and get AI response
// @route   POST /api/chat/:id/message
// @access  Private
router.post('/:id/message', protect, [
  body('content')
    .trim()
    .isLength({ min: 1, max: 4000 })
    .withMessage('Message must be between 1 and 4000 characters'),
  body('type')
    .optional()
    .isIn(['text', 'image', 'file', 'code'])
    .withMessage('Invalid message type')
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { id } = req.params;
    const { content, type = 'text', attachments } = req.body;

    // Check if user can send messages
    if (!req.user.canSendMessage()) {
      return res.status(403).json({
        status: 'error',
        message: 'Message limit reached. Please upgrade your plan.'
      });
    }

    // Find chat
    const chat = await Chat.findOne({ _id: id, user: req.user.id });
    if (!chat) {
      return res.status(404).json({
        status: 'error',
        message: 'Chat not found'
      });
    }

    // Create user message
    const userMessage = await Message.create({
      chat: id,
      user: req.user.id,
      role: 'user',
      content,
      type,
      attachments: attachments || []
    });

    // Update chat
    await chat.updateLastMessage();

    // Get conversation context
    const context = await Message.getConversationContext(id, 10);

    // Generate AI response
    const startTime = Date.now();
    let aiResponse;
    let processingTime = 0;

    try {
      aiResponse = await generateAIResponse({
        messages: context,
        settings: chat.settings,
        user: req.user
      });
      processingTime = Date.now() - startTime;
    } catch (aiError) {
      console.error('AI Response Error:', aiError);
      
      // Create error message
      const errorMessage = await Message.create({
        chat: id,
        user: req.user.id,
        role: 'assistant',
        content: 'I apologize, but I encountered an error processing your request. Please try again.',
        metadata: {
          error: aiError.message,
          processingTime: Date.now() - startTime
        }
      });

      return res.status(500).json({
        status: 'error',
        message: 'Failed to generate AI response',
        data: {
          userMessage,
          aiMessage: errorMessage
        }
      });
    }

    // Create AI message
    const aiMessage = await Message.create({
      chat: id,
      user: req.user.id,
      role: 'assistant',
      content: aiResponse.content,
      metadata: {
        tokens: aiResponse.tokens || 0,
        model: aiResponse.model || chat.settings.model,
        temperature: chat.settings.temperature,
        processingTime
      }
    });

    // Update chat title if it's the first message
    if (chat.messageCount === 1) {
      await chat.generateTitle(userMessage);
    }

    // Increment user message count
    await req.user.incrementMessageCount();

    res.status(200).json({
      status: 'success',
      message: 'Message sent successfully',
      data: {
        userMessage,
        aiMessage
      }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Update chat
// @route   PUT /api/chat/:id
// @access  Private
router.put('/:id', protect, [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Title must be between 1 and 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),
  body('type')
    .optional()
    .isIn(['general', 'code', 'creative', 'analysis', 'custom'])
    .withMessage('Invalid chat type'),
  body('settings')
    .optional()
    .isObject()
    .withMessage('Settings must be an object')
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { id } = req.params;
    const { title, description, type, settings, tags } = req.body;

    const chat = await Chat.findOneAndUpdate(
      { _id: id, user: req.user.id },
      {
        ...(title && { title }),
        ...(description !== undefined && { description }),
        ...(type && { type }),
        ...(settings && { settings }),
        ...(tags && { tags })
      },
      { new: true, runValidators: true }
    );

    if (!chat) {
      return res.status(404).json({
        status: 'error',
        message: 'Chat not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Chat updated successfully',
      data: { chat }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Archive/Unarchive chat
// @route   PATCH /api/chat/:id/archive
// @access  Private
router.patch('/:id/archive', protect, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isArchived } = req.body;

    const chat = await Chat.findOne({ _id: id, user: req.user.id });
    if (!chat) {
      return res.status(404).json({
        status: 'error',
        message: 'Chat not found'
      });
    }

    if (isArchived) {
      await chat.archive();
    } else {
      await chat.restore();
    }

    res.status(200).json({
      status: 'success',
      message: `Chat ${isArchived ? 'archived' : 'restored'} successfully`,
      data: { chat }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Delete chat
// @route   DELETE /api/chat/:id
// @access  Private
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const { id } = req.params;

    const chat = await Chat.findOne({ _id: id, user: req.user.id });
    if (!chat) {
      return res.status(404).json({
        status: 'error',
        message: 'Chat not found'
      });
    }

    // Delete all messages in the chat
    await Message.deleteMany({ chat: id });
    
    // Delete the chat
    await Chat.findByIdAndDelete(id);

    res.status(200).json({
      status: 'success',
      message: 'Chat deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get chat statistics
// @route   GET /api/chat/stats
// @access  Private
router.get('/stats', protect, async (req, res, next) => {
  try {
    const totalChats = await Chat.countDocuments({ user: req.user.id });
    const activeChats = await Chat.countDocuments({ 
      user: req.user.id, 
      isActive: true,
      isArchived: false 
    });
    const archivedChats = await Chat.countDocuments({ 
      user: req.user.id, 
      isArchived: true 
    });
    const totalMessages = await Message.countDocuments({ user: req.user.id });

    // Get chat types distribution
    const typeStats = await Chat.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$type', count: { $sum: 1 } } }
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        totalChats,
        activeChats,
        archivedChats,
        totalMessages,
        typeDistribution: typeStats
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
