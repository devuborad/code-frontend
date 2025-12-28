const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');
const contactRoutes = require('./routes/contact');
const otpRoutes = require('./routes/otp');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/otp', otpRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Code Vimarsh API is running' });
});

// Test email configuration
app.get('/api/test-email', async (req, res) => {
  try {
    const { sendOTPEmail } = require('./utils/emailService');
    const testEmail = process.env.EMAIL_USER;
    const testOTP = '123456';
    
    const result = await sendOTPEmail(testEmail, testOTP);
    
    if (result.success) {
      res.json({ 
        status: 'success', 
        message: 'Email configuration is working! Test email sent.',
        messageId: result.messageId 
      });
    } else {
      res.status(500).json({ 
        status: 'error', 
        message: 'Failed to send test email',
        error: result.error 
      });
    }
  } catch (error) {
    res.status(500).json({ 
      status: 'error', 
      message: 'Email configuration error',
      error: error.message 
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

