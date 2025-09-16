const express = require('express');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(protect);

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
router.get('/profile', async (req, res, next) => {
  try {
    res.status(200).json({
      status: 'success',
      data: {
        user: req.user
      }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Update user subscription
// @route   PUT /api/users/subscription
// @access  Private
router.put('/subscription', async (req, res, next) => {
  try {
    const { plan, status } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        'subscription.plan': plan,
        'subscription.status': status,
        'subscription.startDate': new Date()
      },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      status: 'success',
      message: 'Subscription updated successfully',
      data: { user }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get all users (admin only)
// @route   GET /api/users
// @access  Private/Admin
router.get('/', authorize('admin'), async (req, res, next) => {
  try {
    const { page = 1, limit = 20, role, subscription } = req.query;
    
    const query = {};
    if (role) query.role = role;
    if (subscription) query['subscription.plan'] = subscription;
    
    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await User.countDocuments(query);

    res.status(200).json({
      status: 'success',
      data: {
        users,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalUsers: total,
          hasNext: page * limit < total,
          hasPrev: page > 1
        }
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
