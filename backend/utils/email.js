const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  // Check if email configuration is available
  if (!process.env.EMAIL_HOST || !process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error('Email configuration is not complete. Please check EMAIL_HOST, EMAIL_USER, and EMAIL_PASS environment variables.');
  }
  
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: process.env.EMAIL_PORT === '465', // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

// Email templates
const emailTemplates = {
  welcome: (data) => ({
    subject: 'Welcome to Ena AI!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #3b82f6;">Welcome to Ena AI, ${data.name}!</h2>
        <p>Thank you for joining Ena AI. We're excited to have you on board!</p>
        <p>You can now start chatting with our intelligent AI assistant and explore all the features we offer.</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${data.loginUrl}" style="background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; display: inline-block;">Start Chatting</a>
        </div>
        <p>If you have any questions, feel free to contact our support team.</p>
        <p>Best regards,<br>The Ena AI Team</p>
      </div>
    `
  }),

  'password-reset': (data) => ({
    subject: 'Password Reset Request',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #3b82f6;">Password Reset Request</h2>
        <p>Hello ${data.name},</p>
        <p>We received a request to reset your password. Click the button below to create a new password:</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${data.resetUrl}" style="background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; display: inline-block;">Reset Password</a>
        </div>
        <p>This link will expire in 10 minutes for security reasons.</p>
        <p>If you didn't request this password reset, please ignore this email.</p>
        <p>Best regards,<br>The Ena AI Team</p>
      </div>
    `
  }),

  'contact-form': (data) => ({
    subject: `New Contact Form Submission: ${data.subject}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #3b82f6;">New Contact Form Submission</h2>
        <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>From:</strong> ${data.name} (${data.email})</p>
          <p><strong>Subject:</strong> ${data.subject}</p>
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${data.message}</p>
        </div>
        <div style="font-size: 12px; color: #6b7280; margin-top: 20px;">
          <p><strong>Timestamp:</strong> ${new Date(data.timestamp).toLocaleString()}</p>
          <p><strong>IP Address:</strong> ${data.ipAddress}</p>
          <p><strong>User Agent:</strong> ${data.userAgent}</p>
        </div>
      </div>
    `
  }),

  'contact-confirmation': (data) => ({
    subject: 'Thank you for contacting Ena AI',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #3b82f6;">Thank you for contacting us!</h2>
        <p>Hello ${data.name},</p>
        <p>We have received your message regarding "${data.subject}" and will get back to you within 24 hours.</p>
        <p>In the meantime, feel free to explore our AI chat features or check out our documentation.</p>
        <p>Best regards,<br>The Ena AI Team</p>
      </div>
    `
  }),

  'subscription-upgrade': (data) => ({
    subject: 'Welcome to Ena AI Pro!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #3b82f6;">Welcome to Ena AI Pro!</h2>
        <p>Hello ${data.name},</p>
        <p>Congratulations on upgrading to Ena AI Pro! You now have access to:</p>
        <ul>
          <li>Unlimited messages</li>
          <li>Advanced AI models (GPT-4)</li>
          <li>Priority support</li>
          <li>Custom AI personalities</li>
          <li>Export conversations</li>
        </ul>
        <p>Start exploring your new features today!</p>
        <p>Best regards,<br>The Ena AI Team</p>
      </div>
    `
  }),

  'subscription-cancelled': (data) => ({
    subject: 'Ena AI Subscription Cancelled',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #ef4444;">Subscription Cancelled</h2>
        <p>Hello ${data.name},</p>
        <p>We're sorry to see you go. Your Ena AI Pro subscription has been cancelled.</p>
        <p>You can still use the free tier with limited features. If you change your mind, you can reactivate your subscription anytime.</p>
        <p>Thank you for being part of our community!</p>
        <p>Best regards,<br>The Ena AI Team</p>
      </div>
    `
  })
};

/**
 * Send email using templates
 * @param {Object} options - Email options
 * @param {string} options.email - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.template - Template name
 * @param {Object} options.data - Template data
 * @returns {Promise<Object>} Email result
 */
const sendEmail = async ({ email, subject, template, data }) => {
  try {
    const transporter = createTransporter();
    
    // Get template
    const templateFn = emailTemplates[template];
    if (!templateFn) {
      throw new Error(`Email template '${template}' not found`);
    }

    const templateData = templateFn(data);
    
    const mailOptions = {
      from: `"Ena AI" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: subject || templateData.subject,
      html: templateData.html
    };

    const result = await transporter.sendMail(mailOptions);
    
    console.log('Email sent successfully:', {
      to: email,
      subject: mailOptions.subject,
      messageId: result.messageId
    });

    return result;
  } catch (error) {
    console.error('Email sending failed:', error);
    throw error;
  }
};

/**
 * Send custom email
 * @param {Object} options - Email options
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.html - Email HTML content
 * @param {string} options.text - Email text content
 * @returns {Promise<Object>} Email result
 */
const sendCustomEmail = async ({ to, subject, html, text }) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: `"Ena AI" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
      text
    };

    const result = await transporter.sendMail(mailOptions);
    
    console.log('Custom email sent successfully:', {
      to,
      subject,
      messageId: result.messageId
    });

    return result;
  } catch (error) {
    console.error('Custom email sending failed:', error);
    throw error;
  }
};

/**
 * Verify email configuration
 * @returns {Promise<boolean>} Configuration status
 */
const verifyEmailConfig = async () => {
  try {
    const transporter = createTransporter();
    await transporter.verify();
    console.log('✅ Email configuration verified');
    return true;
  } catch (error) {
    console.error('❌ Email configuration failed:', error);
    return false;
  }
};

module.exports = {
  sendEmail,
  sendCustomEmail,
  verifyEmailConfig
};
