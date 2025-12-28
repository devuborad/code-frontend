// In-memory OTP storage
// In production, consider using Redis for better scalability
const otpStore = new Map();

// Generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Store OTP with email and expiration (10 minutes)
const storeOTP = (email, userData) => {
  // Normalize email to lowercase for consistency
  const normalizedEmail = email.toLowerCase().trim();
  const otp = generateOTP();
  const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes
  
  otpStore.set(normalizedEmail, {
    otp,
    expiresAt,
    userData,
    attempts: 0
  });

  console.log(`[OTP] Stored OTP for ${normalizedEmail}: ${otp} (expires in 10 minutes)`);

  // Auto-cleanup after expiration
  setTimeout(() => {
    if (otpStore.has(normalizedEmail)) {
      const stored = otpStore.get(normalizedEmail);
      if (stored.expiresAt < Date.now()) {
        otpStore.delete(normalizedEmail);
        console.log(`[OTP] Expired and deleted OTP for ${normalizedEmail}`);
      }
    }
  }, 10 * 60 * 1000);

  return otp;
};

// Verify OTP (with option to keep OTP for later use)
const verifyOTP = (email, otp, deleteAfterVerify = true) => {
  // Normalize email to lowercase for consistency
  const normalizedEmail = email.toLowerCase().trim();
  const normalizedOTP = otp.toString().trim();
  
  const stored = otpStore.get(normalizedEmail);
  
  if (!stored) {
    console.log(`[OTP] Verification failed: No OTP found for ${normalizedEmail}`);
    return { valid: false, error: 'OTP not found or expired' };
  }

  if (Date.now() > stored.expiresAt) {
    otpStore.delete(normalizedEmail);
    console.log(`[OTP] Verification failed: OTP expired for ${normalizedEmail}`);
    return { valid: false, error: 'OTP has expired' };
  }

  if (stored.attempts >= 5) {
    otpStore.delete(normalizedEmail);
    console.log(`[OTP] Verification failed: Too many attempts for ${normalizedEmail}`);
    return { valid: false, error: 'Too many failed attempts. Please request a new OTP.' };
  }

  if (stored.otp !== normalizedOTP) {
    stored.attempts += 1;
    console.log(`[OTP] Verification failed: Invalid OTP for ${normalizedEmail} (attempt ${stored.attempts}/5)`);
    return { valid: false, error: 'Invalid OTP', attemptsLeft: 5 - stored.attempts };
  }

  // OTP is valid
  console.log(`[OTP] Verification successful for ${normalizedEmail}`);
  const userData = stored.userData;
  
  if (deleteAfterVerify) {
    otpStore.delete(normalizedEmail);
    console.log(`[OTP] Deleted OTP for ${normalizedEmail} after verification`);
  }
  
  return { valid: true, userData };
};

// Get stored OTP info (for resend)
const getOTPInfo = (email) => {
  const normalizedEmail = email.toLowerCase().trim();
  const stored = otpStore.get(normalizedEmail);
  if (!stored) return null;
  
  return {
    exists: true,
    expiresAt: stored.expiresAt,
    timeLeft: Math.max(0, Math.floor((stored.expiresAt - Date.now()) / 1000))
  };
};

// Delete OTP
const deleteOTP = (email) => {
  const normalizedEmail = email.toLowerCase().trim();
  otpStore.delete(normalizedEmail);
};

module.exports = {
  storeOTP,
  verifyOTP,
  getOTPInfo,
  deleteOTP
};

