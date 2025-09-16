const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  type: {
    type: String,
    enum: ['general', 'code', 'creative', 'analysis', 'custom'],
    default: 'general'
  },
  settings: {
    model: {
      type: String,
      default: 'gpt-3.5-turbo'
    },
    temperature: {
      type: Number,
      default: 0.7,
      min: 0,
      max: 2
    },
    maxTokens: {
      type: Number,
      default: 1000,
      min: 1,
      max: 4000
    },
    systemPrompt: {
      type: String,
              default: 'You are Ena AI, a helpful and intelligent assistant.'
    }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isArchived: {
    type: Boolean,
    default: false
  },
  lastMessageAt: {
    type: Date,
    default: Date.now
  },
  messageCount: {
    type: Number,
    default: 0
  },
  tags: [{
    type: String,
    trim: true
  }],
  metadata: {
    browser: String,
    platform: String,
    userAgent: String,
    ipAddress: String
  }
}, {
  timestamps: true
});

// Indexes for better query performance
chatSchema.index({ user: 1, createdAt: -1 });
chatSchema.index({ user: 1, lastMessageAt: -1 });
chatSchema.index({ user: 1, isActive: 1 });
chatSchema.index({ user: 1, isArchived: 1 });

// Virtual for getting the last message
chatSchema.virtual('lastMessage', {
  ref: 'Message',
  localField: '_id',
  foreignField: 'chat',
  justOne: true,
  options: { sort: { createdAt: -1 } }
});

// Ensure virtual fields are serialized
chatSchema.set('toJSON', { virtuals: true });
chatSchema.set('toObject', { virtuals: true });

// Update lastMessageAt when a new message is added
chatSchema.methods.updateLastMessage = function() {
  this.lastMessageAt = new Date();
  this.messageCount += 1;
  return this.save();
};

// Archive chat
chatSchema.methods.archive = function() {
  this.isArchived = true;
  this.isActive = false;
  return this.save();
};

// Restore chat
chatSchema.methods.restore = function() {
  this.isArchived = false;
  this.isActive = true;
  return this.save();
};

// Generate title from first message if not provided
chatSchema.methods.generateTitle = function(firstMessage) {
  if (!this.title || this.title === 'New Chat') {
    const words = firstMessage.content.split(' ').slice(0, 5);
    this.title = words.join(' ') + (words.length >= 5 ? '...' : '');
  }
  return this.save();
};

module.exports = mongoose.model('Chat', chatSchema);
