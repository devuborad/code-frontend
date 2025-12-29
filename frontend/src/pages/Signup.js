import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const Signup = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Form, 2: OTP Verification
  const [formData, setFormData] = useState({
    prn: '',
    mobile: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [otp, setOtp] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSendingOTP, setIsSendingOTP] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setOtp(value);
    if (errors.otp) {
      setErrors(prev => ({
        ...prev,
        otp: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.prn.trim()) {
      newErrors.prn = 'PRN is required';
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^[0-9]{10}$/.test(formData.mobile)) {
      newErrors.mobile = 'Please enter a valid 10-digit mobile number';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSendOTP = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSendingOTP(true);
    setErrors({});

    try {
      const response = await api.post('/otp/send', {
        prn: formData.prn,
        mobile: formData.mobile,
        email: formData.email,
        password: formData.password
      });

      setOtpSent(true);
      setStep(2);
      setOtpTimer(600); // 10 minutes

      // Start countdown timer
      const interval = setInterval(() => {
        setOtpTimer(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // Store interval to clear later
      window.otpInterval = interval;
    } catch (error) {
      if (error.response?.data?.errors) {
        const serverErrors = {};
        error.response.data.errors.forEach(err => {
          serverErrors[err.param || err.path] = err.msg || err.message;
        });
        setErrors(serverErrors);
      } else if (error.response?.data?.error) {
        setErrors({ submit: error.response.data.error });
      } else {
        setErrors({ submit: 'Failed to send OTP. Please try again.' });
      }
    } finally {
      setIsSendingOTP(false);
    }
  };

  const handleResendOTP = async () => {
    setIsSendingOTP(true);
    setErrors({});

    try {
      await api.post('/otp/resend', {
        prn: formData.prn,
        mobile: formData.mobile,
        email: formData.email,
        password: formData.password
      });

      setOtpTimer(600);
      setOtp('');
      setErrors({});
    } catch (error) {
      if (error.response?.data?.error) {
        setErrors({ submit: error.response.data.error });
      } else {
        setErrors({ submit: 'Failed to resend OTP. Please try again.' });
      }
    } finally {
      setIsSendingOTP(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    if (!otp || otp.length !== 6) {
      setErrors({ otp: 'Please enter a valid 6-digit OTP' });
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      // Verify OTP first
      await api.post('/otp/verify', {
        email: formData.email,
        otp: otp
      });

      // If OTP is verified, proceed with signup
      const response = await api.post('/auth/signup', {
        prn: formData.prn,
        mobile: formData.mobile,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        otp: otp
      });

      // Clear OTP interval if exists
      if (window.otpInterval) {
        clearInterval(window.otpInterval);
      }

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate('/dashboard');
    } catch (error) {
      if (error.response?.data?.errors) {
        const serverErrors = {};
        error.response.data.errors.forEach(err => {
          serverErrors[err.param || err.path] = err.msg || err.message;
        });
        setErrors(serverErrors);
      } else if (error.response?.data?.error) {
        setErrors({ submit: error.response.data.error });
      } else {
        setErrors({ submit: 'OTP verification failed. Please try again.' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto animate-fade-in">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold gradient-text mb-3 animate-slide-down drop-shadow-[0_0_15px_rgba(14,165,233,0.5)]">Sign Up</h1>
          <p className="text-gray-300 text-lg">
            {step === 1 ? 'Create your account to join Code Vimarsh' : 'Verify your email address'}
          </p>
        </div>

        <div className="glow-border rounded-2xl shadow-2xl p-10 hover:shadow-glow transition-all duration-300">
          {errors.submit && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg animate-slide-down">
              <p className="text-red-800 text-sm font-medium">{errors.submit}</p>
            </div>
          )}

          {step === 1 ? (
            <form onSubmit={handleSendOTP} className="space-y-6">
              <div>
                <label htmlFor="prn" className="block text-sm font-semibold text-gray-200 mb-2">
                  PRN <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="prn"
                  name="prn"
                  value={formData.prn}
                  onChange={handleChange}
                  className={`w-full px-5 py-3.5 bg-gray-800 text-gray-100 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 glow-border ${
                    errors.prn ? 'border-red-500 bg-red-900/20' : 'border-gray-600 hover:border-primary-400'
                  }`}
                  placeholder="Enter your PRN"
                  required
                />
                {errors.prn && (
                  <p className="mt-2 text-sm text-red-400 font-medium">{errors.prn}</p>
                )}
              </div>

              <div>
                <label htmlFor="mobile" className="block text-sm font-semibold text-gray-200 mb-2">
                  Mobile Number <span className="text-red-400">*</span>
                </label>
                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  className={`w-full px-5 py-3.5 bg-gray-800 text-gray-100 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 glow-border ${
                    errors.mobile ? 'border-red-500 bg-red-900/20' : 'border-gray-600 hover:border-primary-400'
                  }`}
                  placeholder="10-digit mobile number"
                  required
                />
                {errors.mobile && (
                  <p className="mt-2 text-sm text-red-400 font-medium">{errors.mobile}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-200 mb-2">
                  Email <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-5 py-3.5 bg-gray-800 text-gray-100 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 glow-border ${
                    errors.email ? 'border-red-500 bg-red-900/20' : 'border-gray-600 hover:border-primary-400'
                  }`}
                  placeholder="your.email@example.com"
                  required
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-red-400 font-medium">{errors.email}</p>
                )}
                <p className="mt-2 text-xs text-gray-400">
                  We'll send an OTP to this email for verification
                </p>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-gray-200 mb-2">
                  Password <span className="text-red-400">*</span>
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full px-5 py-3.5 bg-gray-800 text-gray-100 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 glow-border ${
                    errors.password ? 'border-red-500 bg-red-900/20' : 'border-gray-600 hover:border-primary-400'
                  }`}
                  placeholder="Minimum 6 characters"
                  required
                />
                {errors.password && (
                  <p className="mt-2 text-sm text-red-400 font-medium">{errors.password}</p>
                )}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-200 mb-2">
                  Confirm Password <span className="text-red-400">*</span>
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`w-full px-5 py-3.5 bg-gray-800 text-gray-100 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 glow-border ${
                    errors.confirmPassword ? 'border-red-500 bg-red-900/20' : 'border-gray-600 hover:border-primary-400'
                  }`}
                  placeholder="Re-enter your password"
                  required
                />
                {errors.confirmPassword && (
                  <p className="mt-2 text-sm text-red-400 font-medium">{errors.confirmPassword}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSendingOTP}
                className="w-full bg-gradient-to-r from-primary-600 to-primary-500 text-white py-4 px-6 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:from-primary-700 hover:to-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] transition-all duration-200"
              >
                {isSendingOTP ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending OTP...
                  </span>
                ) : (
                  'Send OTP to Email'
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOTP} className="space-y-5">
              <div className="text-center mb-8 animate-scale-in">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-900 to-primary-800 rounded-full mb-6 shadow-lg glow-border">
                  <svg className="w-10 h-10 text-primary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-white mb-3 drop-shadow-[0_0_8px_rgba(14,165,233,0.3)]">Check Your Email</h2>
                <p className="text-gray-300 mb-2 text-lg">
                  We've sent a 6-digit OTP to
                </p>
                <p className="text-primary-300 font-bold text-lg drop-shadow-[0_0_8px_rgba(14,165,233,0.5)]">{formData.email}</p>
                {otpTimer > 0 && (
                  <p className="text-sm text-gray-400 mt-3">
                    OTP expires in: <span className="font-bold text-primary-300 text-base drop-shadow-[0_0_8px_rgba(14,165,233,0.5)]">{formatTime(otpTimer)}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="otp" className="block text-sm font-semibold text-gray-200 mb-2">
                  Enter OTP <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="otp"
                  name="otp"
                  value={otp}
                  onChange={handleOtpChange}
                  maxLength={6}
                  className={`w-full px-5 py-4 bg-gray-800 text-gray-100 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-center text-3xl font-mono tracking-[0.5em] transition-all duration-200 glow-border ${
                    errors.otp ? 'border-red-500 bg-red-900/20' : 'border-gray-600 hover:border-primary-400'
                  }`}
                  placeholder="000000"
                  required
                />
                {errors.otp && (
                  <p className="mt-2 text-sm text-red-400 font-medium">{errors.otp}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting || otp.length !== 6}
                className="w-full bg-gradient-to-r from-primary-600 to-primary-500 text-white py-4 px-6 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:from-primary-700 hover:to-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] transition-all duration-200"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Verifying...
                  </span>
                ) : (
                  'Verify OTP & Sign Up'
                )}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={isSendingOTP || otpTimer > 8 * 60}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                  {isSendingOTP ? 'Resending...' : "Didn't receive OTP? Resend"}
                </button>
              </div>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setOtp('');
                    setErrors({});
                    if (window.otpInterval) {
                      clearInterval(window.otpInterval);
                    }
                  }}
                  className="text-sm text-gray-600 hover:text-gray-700"
                >
                  ← Back to form
                </button>
              </div>
            </form>
          )}

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-300">
              Already have an account?{' '}
              <Link to="/login" className="text-primary-400 font-bold hover:text-primary-300 hover:underline transition-colors drop-shadow-[0_0_8px_rgba(14,165,233,0.5)]">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
