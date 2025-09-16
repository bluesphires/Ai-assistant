const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  chat: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Chat',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  role: {
    type: String,
    enum: ['user', 'assistant', 'system'],
    required: true
  },
  content: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    enum: ['text', 'image', 'file', 'code'],
    default: 'text'
  },
  metadata: {
    tokens: {
      type: Number,
      default: 0
    },
    model: {
      type: String,
      default: 'gpt-3.5-turbo'
    },
    temperature: {
      type: Number,
      default: 0.7
    },
    processingTime: {
      type: Number, // in milliseconds
      default: 0
    },
    error: {
      type: String,
      default: null
    }
  },
  attachments: [{
    filename: String,
    originalName: String,
    mimeType: String,
    size: Number,
    url: String
  }],
  isEdited: {
    type: Boolean,
    default: false
  },
  editHistory: [{
    content: String,
    editedAt: {
      type: Date,
      default: Date.now
    }
  }],
  reactions: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    emoji: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  isFlagged: {
    type: Boolean,
    default: false
  },
  flagReason: {
    type: String,
    enum: ['inappropriate', 'spam', 'harmful', 'other'],
    default: null
  }
}, {
  timestamps: true
});

// Indexes for better query performance
messageSchema.index({ chat: 1, createdAt: 1 });
messageSchema.index({ user: 1, createdAt: -1 });
messageSchema.index({ role: 1 });
messageSchema.index({ 'metadata.model': 1 });

// Virtual for getting the next message in the chat
messageSchema.virtual('nextMessage', {
  ref: 'Message',
  localField: '_id',
  foreignField: 'chat',
  justOne: true,
  options: { 
    sort: { createdAt: 1 },
    match: { createdAt: { $gt: '$$this.createdAt' } }
  }
});

// Virtual for getting the previous message in the chat
messageSchema.virtual('previousMessage', {
  ref: 'Message',
  localField: '_id',
  foreignField: 'chat',
  justOne: true,
  options: { 
    sort: { createdAt: -1 },
    match: { createdAt: { $lt: '$$this.createdAt' } }
  }
});

// Ensure virtual fields are serialized
messageSchema.set('toJSON', { virtuals: true });
messageSchema.set('toObject', { virtuals: true });

// Pre-save middleware to update chat's lastMessageAt
messageSchema.pre('save', async function(next) {
  if (this.isNew) {
    try {
      const Chat = mongoose.model('Chat');
      await Chat.findByIdAndUpdate(
        this.chat,
        { 
          lastMessageAt: new Date(),
          $inc: { messageCount: 1 }
        }
      );
    } catch (error) {
      console.error('Error updating chat:', error);
    }
  }
  next();
});

// Method to edit message
messageSchema.methods.edit = function(newContent) {
  // Store current content in edit history
  this.editHistory.push({
    content: this.content,
    editedAt: new Date()
  });
  
  this.content = newContent;
  this.isEdited = true;
  return this.save();
};

// Method to add reaction
messageSchema.methods.addReaction = function(userId, emoji) {
  // Remove existing reaction from this user if any
  this.reactions = this.reactions.filter(
    reaction => reaction.user.toString() !== userId.toString()
  );
  
  // Add new reaction
  this.reactions.push({
    user: userId,
    emoji: emoji
  });
  
  return this.save();
};

// Method to remove reaction
messageSchema.methods.removeReaction = function(userId) {
  this.reactions = this.reactions.filter(
    reaction => reaction.user.toString() !== userId.toString()
  );
  
  return this.save();
};

// Method to flag message
messageSchema.methods.flag = function(reason) {
  this.isFlagged = true;
  this.flagReason = reason;
  return this.save();
};

// Method to unflag message
messageSchema.methods.unflag = function() {
  this.isFlagged = false;
  this.flagReason = null;
  return this.save();
};

// Static method to get conversation context
messageSchema.statics.getConversationContext = async function(chatId, limit = 10) {
  return await this.find({ chat: chatId })
    .sort({ createdAt: -1 })
    .limit(limit)
    .sort({ createdAt: 1 }); // Reverse to get chronological order
};

module.exports = mongoose.model('Message', messageSchema);
