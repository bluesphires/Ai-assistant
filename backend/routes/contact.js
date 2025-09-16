const express = require('express');
const { body, validationResult } = require('express-validator');
const { sendEmail } = require('../utils/email');

const router = express.Router();

// @desc    Send contact message
// @route   POST /api/contact
// @access  Public
router.post('/', [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('subject')
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage('Subject must be between 5 and 100 characters'),
  body('message')
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Message must be between 10 and 2000 characters')
], async (req, res, next) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { name, email, subject, message } = req.body;

    // Send email to admin
    try {
      await sendEmail({
        email: process.env.EMAIL_USER,
        subject: `New Contact Form Submission: ${subject}`,
        template: 'contact-form',
        data: {
          name,
          email,
          subject,
          message,
          timestamp: new Date().toISOString(),
          userAgent: req.headers['user-agent'],
          ipAddress: req.ip
        }
      });

      // Send confirmation email to user
      await sendEmail({
        email: email,
        subject: 'Thank you for contacting Ena AI',
        template: 'contact-confirmation',
        data: {
          name,
          subject
        }
      });

      res.status(200).json({
        status: 'success',
        message: 'Message sent successfully. We\'ll get back to you within 24 hours.'
      });
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      
      res.status(500).json({
        status: 'error',
        message: 'Failed to send message. Please try again later.'
      });
    }
  } catch (error) {
    next(error);
  }
});

module.exports = router;
