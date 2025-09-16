const express = require('express');
const { body, validationResult } = require('express-validator');
const Message = require('../models/Message');
const Chat = require('../models/Chat');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(protect);

// @desc    Get messages for a chat
// @route   GET /api/messages/chat/:chatId
// @access  Private
router.get('/chat/:chatId', async (req, res, next) => {
  try {
    const { chatId } = req.params;
    const { page = 1, limit = 50 } = req.query;

    // Verify user owns the chat
    const chat = await Chat.findOne({ _id: chatId, user: req.user.id });
    if (!chat) {
      return res.status(404).json({
        status: 'error',
        message: 'Chat not found'
      });
    }

    const messages = await Message.find({ chat: chatId })
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const totalMessages = await Message.countDocuments({ chat: chatId });

    res.status(200).json({
      status: 'success',
      data: {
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

// @desc    Edit message
// @route   PUT /api/messages/:id
// @access  Private
router.put('/:id', [
  body('content')
    .trim()
    .isLength({ min: 1, max: 4000 })
    .withMessage('Message must be between 1 and 4000 characters')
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
    const { content } = req.body;

    const message = await Message.findById(id);
    if (!message) {
      return res.status(404).json({
        status: 'error',
        message: 'Message not found'
      });
    }

    // Verify user owns the message
    if (message.user.toString() !== req.user.id) {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to edit this message'
      });
    }

    // Only allow editing user messages
    if (message.role !== 'user') {
      return res.status(403).json({
        status: 'error',
        message: 'Can only edit user messages'
      });
    }

    await message.edit(content);

    res.status(200).json({
      status: 'success',
      message: 'Message updated successfully',
      data: { message }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Delete message
// @route   DELETE /api/messages/:id
// @access  Private
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const message = await Message.findById(id);
    if (!message) {
      return res.status(404).json({
        status: 'error',
        message: 'Message not found'
      });
    }

    // Verify user owns the message
    if (message.user.toString() !== req.user.id) {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to delete this message'
      });
    }

    await Message.findByIdAndDelete(id);

    res.status(200).json({
      status: 'success',
      message: 'Message deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Add reaction to message
// @route   POST /api/messages/:id/reaction
// @access  Private
router.post('/:id/reaction', [
  body('emoji')
    .isLength({ min: 1, max: 10 })
    .withMessage('Emoji must be between 1 and 10 characters')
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
    const { emoji } = req.body;

    const message = await Message.findById(id);
    if (!message) {
      return res.status(404).json({
        status: 'error',
        message: 'Message not found'
      });
    }

    await message.addReaction(req.user.id, emoji);

    res.status(200).json({
      status: 'success',
      message: 'Reaction added successfully',
      data: { message }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Remove reaction from message
// @route   DELETE /api/messages/:id/reaction
// @access  Private
router.delete('/:id/reaction', async (req, res, next) => {
  try {
    const { id } = req.params;

    const message = await Message.findById(id);
    if (!message) {
      return res.status(404).json({
        status: 'error',
        message: 'Message not found'
      });
    }

    await message.removeReaction(req.user.id);

    res.status(200).json({
      status: 'success',
      message: 'Reaction removed successfully',
      data: { message }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Flag message
// @route   POST /api/messages/:id/flag
// @access  Private
router.post('/:id/flag', [
  body('reason')
    .isIn(['inappropriate', 'spam', 'harmful', 'other'])
    .withMessage('Invalid flag reason')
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
    const { reason } = req.body;

    const message = await Message.findById(id);
    if (!message) {
      return res.status(404).json({
        status: 'error',
        message: 'Message not found'
      });
    }

    await message.flag(reason);

    res.status(200).json({
      status: 'success',
      message: 'Message flagged successfully',
      data: { message }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
