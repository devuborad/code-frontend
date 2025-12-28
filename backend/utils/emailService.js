const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  // Remove spaces from passkey if any
  const passkey = process.env.EMAIL_PASSKEY ? process.env.EMAIL_PASSKEY.replace(/\s+/g, '') : '';
  
  if (!process.env.EMAIL_USER || !passkey) {
    throw new Error('Email configuration missing. Please set EMAIL_USER and EMAIL_PASSKEY in .env file');
  }

  return nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: passkey // 16-digit app password (spaces removed)
    }
  });
};

// Send OTP Email
const sendOTPEmail = async (email, otp) => {
  try {
    // Validate email configuration
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSKEY) {
      throw new Error('Email configuration is missing. Please check your .env file.');
    }

    const transporter = createTransporter();
    
    // Verify connection
    await transporter.verify();
    
    const mailOptions = {
      from: `"Code Vimarsh" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Code Vimarsh - Email Verification OTP',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Code Vimarsh</h1>
          </div>
          <div style="background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px;">
            <h2 style="color: #1f2937; margin-top: 0;">Email Verification</h2>
            <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
              Thank you for signing up with Code Vimarsh! Please use the following OTP to verify your email address:
            </p>
            <div style="background: white; border: 2px dashed #0ea5e9; border-radius: 8px; padding: 20px; text-align: center; margin: 30px 0;">
              <p style="font-size: 32px; font-weight: bold; color: #0ea5e9; letter-spacing: 8px; margin: 0; font-family: 'Courier New', monospace;">
                ${otp}
              </p>
            </div>
            <p style="color: #4b5563; font-size: 14px; line-height: 1.6;">
              This OTP will expire in <strong>10 minutes</strong>. If you didn't request this OTP, please ignore this email.
            </p>
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
            <p style="color: #9ca3af; font-size: 12px; margin: 0;">
              This is an automated email. Please do not reply to this message.
            </p>
          </div>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('OTP email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending OTP email:', error);
    return { success: false, error: error.message };
  }
};

module.exports = {
  sendOTPEmail
};

