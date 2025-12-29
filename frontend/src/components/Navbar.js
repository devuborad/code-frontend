import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Check authentication on mount and whenever route changes
  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('token');
      setIsAuthenticated(!!token);
    };
    
    // Check immediately
    checkAuth();
    
    // Listen for storage changes (when token is set/removed in other tabs or after login)
    window.addEventListener('storage', checkAuth);
    
    // Cleanup
    return () => {
      window.removeEventListener('storage', checkAuth);
    };
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    navigate('/');
  };

  return (
    <nav className="glass sticky top-0 z-50 shadow-soft border-b border-primary-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center group">
              <span className="text-2xl font-bold gradient-text group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_0_10px_rgba(14,165,233,0.5)]">
                Code Vimarsh
              </span>
            </Link>
            <div className="hidden sm:ml-8 sm:flex sm:space-x-2">
              <Link
                to="/"
                className={`nav-box ${location.pathname === '/' ? 'active text-primary-300' : 'text-gray-300 hover:text-primary-300'}`}
              >
                Home
              </Link>
              <Link
                to="/events"
                className={`nav-box ${location.pathname === '/events' ? 'active text-primary-300' : 'text-gray-300 hover:text-primary-300'}`}
              >
                Events
              </Link>
              <Link
                to="/resources"
                className={`nav-box ${location.pathname === '/resources' ? 'active text-primary-300' : 'text-gray-300 hover:text-primary-300'}`}
              >
                Resources
              </Link>
              <Link
                to="/gallery"
                className={`nav-box ${location.pathname === '/gallery' ? 'active text-primary-300' : 'text-gray-300 hover:text-primary-300'}`}
              >
                Gallery
              </Link>
              <Link
                to="/announcements"
                className={`nav-box ${location.pathname === '/announcements' ? 'active text-primary-300' : 'text-gray-300 hover:text-primary-300'}`}
              >
                Announcements
              </Link>
              <Link
                to="/team"
                className={`nav-box ${location.pathname === '/team' ? 'active text-primary-300' : 'text-gray-300 hover:text-primary-300'}`}
              >
                Team
              </Link>
              <Link
                to="/contact"
                className={`nav-box ${location.pathname === '/contact' ? 'active text-primary-300' : 'text-gray-300 hover:text-primary-300'}`}
              >
                Contact
              </Link>
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-3">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-500 rounded-lg hover:from-primary-500 hover:to-primary-400 shadow-lg hover:shadow-glow transform hover:-translate-y-0.5 transition-all duration-200 glow-border-hover"
                >
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-5 py-2.5 text-sm font-medium text-gray-200 bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 hover:border-gray-600 shadow-sm hover:shadow transition-all duration-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-5 py-2.5 text-sm font-medium text-gray-300 hover:text-primary-300 transition-colors duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-500 rounded-lg hover:from-primary-500 hover:to-primary-400 shadow-lg hover:shadow-glow transform hover:-translate-y-0.5 transition-all duration-200 glow-border-hover"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
          <div className="sm:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-700 hover:text-primary-600 hover:bg-primary-50/50 transition-colors duration-200"
            >
              <svg
                className="h-6 w-6"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="sm:hidden animate-slide-down border-t border-primary-500/30 bg-gray-900/95 backdrop-blur-md">
          <div className="pt-2 pb-4 space-y-2 px-4">
            <Link
              to="/"
              className={`block px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 nav-box ${
                location.pathname === '/' ? 'active text-primary-300' : 'text-gray-300 hover:text-primary-300'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/events"
              className={`block px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 nav-box ${
                location.pathname === '/events' ? 'active text-primary-300' : 'text-gray-300 hover:text-primary-300'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Events
            </Link>
            <Link
              to="/resources"
              className={`block px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 nav-box ${
                location.pathname === '/resources' ? 'active text-primary-300' : 'text-gray-300 hover:text-primary-300'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Resources
            </Link>
            <Link
              to="/gallery"
              className={`block px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 nav-box ${
                location.pathname === '/gallery' ? 'active text-primary-300' : 'text-gray-300 hover:text-primary-300'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Gallery
            </Link>
            <Link
              to="/announcements"
              className={`block px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 nav-box ${
                location.pathname === '/announcements' ? 'active text-primary-300' : 'text-gray-300 hover:text-primary-300'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Announcements
            </Link>
            <Link
              to="/team"
              className={`block px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 nav-box ${
                location.pathname === '/team' ? 'active text-primary-300' : 'text-gray-300 hover:text-primary-300'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Team
            </Link>
            <Link
              to="/contact"
              className={`block px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 nav-box ${
                location.pathname === '/contact' ? 'active text-primary-300' : 'text-gray-300 hover:text-primary-300'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="block px-4 py-3 text-base font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-500 rounded-lg hover:from-primary-500 hover:to-primary-400 mt-2 glow-border-hover"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Profile
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-3 text-base font-medium text-gray-300 hover:text-red-400 hover:bg-red-900/20 rounded-lg transition-all duration-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block px-4 py-3 text-base font-medium text-gray-300 hover:text-primary-300 hover:bg-primary-900/20 rounded-lg transition-all duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="block px-4 py-3 text-base font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-500 rounded-lg hover:from-primary-500 hover:to-primary-400 mt-2 glow-border-hover"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

