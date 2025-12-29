import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    mobile: '',
    email: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [updateStatus, setUpdateStatus] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get('/profile');
      setUser(response.data.user);
      setFormData({
        mobile: response.data.user.mobile || '',
        email: response.data.user.email || ''
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
      if (error.response?.status === 401 || error.response?.status === 403) {
        navigate('/login');
      }
    } finally {
      setIsLoading(false);
    }
  };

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

    if (formData.mobile && !/^[0-9]{10}$/.test(formData.mobile)) {
      newErrors.mobile = 'Please enter a valid 10-digit mobile number';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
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
    setUpdateStatus(null);

    try {
      const response = await api.put('/profile', formData);
      setUser(response.data.user);
      setFormData({
        mobile: response.data.user.mobile || '',
        email: response.data.user.email || ''
      });
      setIsEditing(false);
      setUpdateStatus('success');
      setTimeout(() => setUpdateStatus(null), 3000);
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
        setErrors({ submit: 'An error occurred. Please try again.' });
      }
      setUpdateStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 animate-fade-in">
          <h1 className="text-5xl font-bold gradient-text mb-3 drop-shadow-[0_0_15px_rgba(14,165,233,0.5)]">Dashboard</h1>
          <div className="w-32 h-1.5 bg-gradient-to-r from-primary-400 via-primary-600 to-primary-400 mx-auto rounded-full shadow-[0_0_10px_rgba(14,165,233,0.5)]"></div>
        </div>

        <div className="glow-border rounded-2xl shadow-2xl p-10 hover:shadow-glow transition-all duration-300 animate-scale-in">
          {updateStatus === 'success' && (
            <div className="mb-6 p-4 bg-green-900/30 border-l-4 border-green-400 rounded-lg animate-slide-down glow-border">
              <p className="text-green-300 font-bold flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Profile updated successfully!
              </p>
            </div>
          )}

          {updateStatus === 'error' && errors.submit && (
            <div className="mb-6 p-4 bg-red-900/30 border-l-4 border-red-400 rounded-lg animate-slide-down glow-border">
              <p className="text-red-300 font-medium">{errors.submit}</p>
            </div>
          )}

          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-white drop-shadow-[0_0_8px_rgba(14,165,233,0.3)]">Profile Information</h2>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-semibold hover:from-primary-700 hover:to-primary-600 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                Edit Profile
              </button>
            )}
          </div>

          {!isEditing ? (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-5 glow-border rounded-xl">
                  <label className="block text-sm font-semibold text-gray-300 mb-2">PRN</label>
                  <p className="text-xl text-white font-bold drop-shadow-[0_0_8px_rgba(14,165,233,0.3)]">{user.prn}</p>
                  <p className="text-xs text-gray-400 mt-2">(Not editable)</p>
                </div>
                <div className="p-5 glow-border rounded-xl">
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Mobile Number</label>
                  <p className="text-xl text-white font-semibold">{user.mobile}</p>
                </div>
                <div className="p-5 glow-border rounded-xl">
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Email</label>
                  <p className="text-xl text-white font-semibold">{user.email}</p>
                </div>
                <div className="p-5 glow-border rounded-xl">
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Member Since</label>
                  <p className="text-xl text-white font-semibold">
                    {new Date(user.created_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">PRN</label>
                  <input
                    type="text"
                    value={user.prn}
                    disabled
                    className="w-full px-4 py-3 border border-gray-600 rounded-lg bg-gray-800 text-gray-400 cursor-not-allowed"
                  />
                  <p className="mt-1 text-xs text-gray-400">PRN cannot be changed</p>
                </div>

                <div>
                  <label htmlFor="mobile" className="block text-sm font-semibold text-gray-200 mb-2">
                    Mobile Number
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
                  />
                  {errors.mobile && (
                    <p className="mt-2 text-sm text-red-400 font-medium">{errors.mobile}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-200 mb-2">
                    Email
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
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-semibold hover:from-primary-700 hover:to-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  {isSubmitting ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saving...
                    </span>
                  ) : (
                    'Save Changes'
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setFormData({
                      mobile: user.mobile || '',
                      email: user.email || ''
                    });
                    setErrors({});
                  }}
                  className="px-8 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="mt-10 pt-8 border-t border-gray-200 space-y-4">
            <Link
              to="/admin/events"
              className="inline-block px-8 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-semibold hover:from-primary-700 hover:to-primary-600 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              Go to Admin Portal
            </Link>
            <div>
              <button
                onClick={handleLogout}
                className="px-8 py-3 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-xl font-semibold hover:from-red-700 hover:to-red-600 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

