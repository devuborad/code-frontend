import React, { useState } from 'react';
import api from '../utils/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    details: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.details.trim()) {
      newErrors.details = 'Details are required';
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
    setSubmitStatus(null);

    try {
      await api.post('/contact', formData);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        details: ''
      });
    } catch (error) {
      setSubmitStatus('error');
      if (error.response?.data?.errors) {
        const serverErrors = {};
        error.response.data.errors.forEach(err => {
          serverErrors[err.param] = err.msg;
        });
        setErrors(serverErrors);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4 drop-shadow-[0_0_10px_rgba(14,165,233,0.3)]">Contact Us</h1>
          <div className="w-32 h-1.5 bg-gradient-to-r from-primary-400 via-primary-600 to-primary-400 mx-auto mb-4 rounded-full shadow-[0_0_10px_rgba(14,165,233,0.5)]"></div>
          <p className="text-lg text-gray-300">
            Have a question or suggestion? We'd love to hear from you!
          </p>
        </div>

        <div className="glow-border rounded-2xl shadow-2xl p-8 md:p-12 hover:shadow-glow transition-all duration-300">
          {submitStatus === 'success' && (
            <div className="mb-6 p-4 bg-green-900/30 border-l-4 border-green-400 rounded-lg glow-border">
              <p className="text-green-300 font-medium">
                ✓ Thank you! Your message has been sent successfully. We'll get back to you soon.
              </p>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="mb-6 p-4 bg-red-900/30 border-l-4 border-red-400 rounded-lg glow-border">
              <p className="text-red-300 font-medium">
                ✗ Something went wrong. Please try again.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-200 mb-2">
                Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-5 py-3.5 bg-gray-800 text-gray-100 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 glow-border ${
                  errors.name ? 'border-red-500 bg-red-900/20' : 'border-gray-600 hover:border-primary-400'
                }`}
                placeholder="Your full name"
              />
              {errors.name && (
                <p className="mt-2 text-sm text-red-400 font-medium">{errors.name}</p>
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
              />
              {errors.email && (
                <p className="mt-2 text-sm text-red-400 font-medium">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-semibold text-gray-200 mb-2">
                Subject <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className={`w-full px-5 py-3.5 bg-gray-800 text-gray-100 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 glow-border ${
                  errors.subject ? 'border-red-500 bg-red-900/20' : 'border-gray-600 hover:border-primary-400'
                }`}
                placeholder="What is this regarding?"
              />
              {errors.subject && (
                <p className="mt-2 text-sm text-red-400 font-medium">{errors.subject}</p>
              )}
            </div>

            <div>
              <label htmlFor="details" className="block text-sm font-semibold text-gray-200 mb-2">
                Details <span className="text-red-400">*</span>
              </label>
              <textarea
                id="details"
                name="details"
                value={formData.details}
                onChange={handleChange}
                rows={6}
                className={`w-full px-5 py-3.5 bg-gray-800 text-gray-100 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 glow-border ${
                  errors.details ? 'border-red-500 bg-red-900/20' : 'border-gray-600 hover:border-primary-400'
                }`}
                placeholder="Tell us more about your inquiry..."
              ></textarea>
              {errors.details && (
                <p className="mt-2 text-sm text-red-400 font-medium">{errors.details}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-primary-600 to-primary-500 text-white py-4 px-6 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:from-primary-500 hover:to-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] transition-all duration-200 glow-border-hover"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sending...
                </span>
              ) : (
                'Send Message'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;

