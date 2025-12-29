import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    identifier: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const validate = () => {
    const newErrors = {};

    if (!formData.identifier.trim()) {
      newErrors.identifier = 'PRN, Mobile, or Email is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setErrors({}); // Clear previous errors

    try {
      console.log('Attempting login with:', formData.identifier);
      const response = await api.post('/auth/login', formData);
      
      console.log('Login response:', response.data);

      if (response.data.token && response.data.user) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        console.log('Token saved, navigating to dashboard...');
        // Use window.location for more reliable redirect
        window.location.href = '/dashboard';
      } else {
        setErrors({ submit: 'Invalid response from server. Please try again.' });
      }
    } catch (error) {
      console.error('Login error:', error);
      console.error('Error response:', error.response?.data);
      console.error('Error status:', error.response?.status);
      
      // Don't let the API interceptor redirect on login page errors
      if (error.response?.status === 401 || error.response?.status === 403) {
        const errorMsg = error.response?.data?.error || 'Invalid credentials. Please check your username and password.';
        setErrors({ submit: errorMsg });
        setIsSubmitting(false);
        return; // Don't continue, prevent interceptor redirect
      }
      
      if (error.response?.data?.errors) {
        const serverErrors = {};
        error.response.data.errors.forEach(err => {
          serverErrors[err.param || err.path] = err.msg || err.message;
        });
        setErrors(serverErrors);
      } else if (error.response?.data?.error) {
        setErrors({ submit: error.response.data.error });
      } else if (error.message === 'Network Error') {
        setErrors({ submit: 'Cannot connect to server. Please check if the backend is running on port 5000.' });
      } else {
        setErrors({ submit: error.message || 'An error occurred. Please try again.' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto animate-fade-in">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold gradient-text mb-3 animate-slide-down drop-shadow-[0_0_15px_rgba(14,165,233,0.5)]">Login</h1>
          <p className="text-gray-300 text-lg">Welcome back to Code Vimarsh</p>
        </div>

        <div className="glow-border rounded-2xl shadow-2xl p-10 hover:shadow-glow transition-all duration-300">
          {errors.submit && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg animate-slide-down">
              <p className="text-red-800 text-sm font-medium">{errors.submit}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="identifier" className="block text-sm font-semibold text-gray-200 mb-2">
                PRN / Mobile / Email <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                id="identifier"
                name="identifier"
                value={formData.identifier}
                onChange={handleChange}
                className={`w-full px-5 py-3.5 bg-gray-800 text-gray-100 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 glow-border ${
                  errors.identifier ? 'border-red-500 bg-red-900/20' : 'border-gray-600 hover:border-primary-400'
                }`}
                placeholder="Enter PRN, Mobile, or Email"
                required
              />
              {errors.identifier && (
                <p className="mt-2 text-sm text-red-400 font-medium">{errors.identifier}</p>
              )}
              <p className="mt-2 text-xs text-gray-400">
                You can login using any one: PRN, Mobile Number, or Email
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
                placeholder="Enter your password"
                required
              />
              {errors.password && (
                <p className="mt-2 text-sm text-red-400 font-medium">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-primary-600 to-primary-500 text-white py-4 px-6 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:from-primary-700 hover:to-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] transition-all duration-200"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Logging in...
                </span>
              ) : (
                'Login'
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-300">
              Don't have an account?{' '}
              <Link to="/signup" className="text-primary-400 font-bold hover:text-primary-300 hover:underline transition-colors drop-shadow-[0_0_8px_rgba(14,165,233,0.5)]">
                Sign up here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

