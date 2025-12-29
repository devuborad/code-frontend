import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Home = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsAuthenticated(!!token);
  }, [location]);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="text-center animate-fade-in">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6 animate-slide-up">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-primary-100 to-white">
                Code Vimarsh
              </span>
            </h1>
            <p className="text-2xl md:text-3xl mb-8 text-primary-100 font-medium animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Empowering Innovation Through Code
            </p>
            <p className="text-lg md:text-xl mb-12 text-primary-200 max-w-3xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Join a community of passionate developers, learn cutting-edge technologies, 
              and build the future of technology together.
            </p>
            {!isAuthenticated ? (
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in" style={{ animationDelay: '0.3s' }}>
                <Link
                  to="/signup"
                  className="px-10 py-4 bg-white text-primary-600 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transform transition-all duration-300 hover-lift"
                >
                  Get Started
                </Link>
                <Link
                  to="/login"
                  className="px-10 py-4 bg-transparent border-2 border-white text-white rounded-xl font-bold text-lg hover:bg-white hover:text-primary-600 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 hover-lift"
                >
                  Login
                </Link>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in" style={{ animationDelay: '0.3s' }}>
                <Link
                  to="/dashboard"
                  className="px-10 py-4 bg-white text-primary-600 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transform transition-all duration-300 hover-lift"
                >
                  Go to Profile
                </Link>
                <Link
                  to="/events"
                  className="px-10 py-4 bg-transparent border-2 border-white text-white rounded-xl font-bold text-lg hover:bg-white hover:text-primary-600 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 hover-lift"
                >
                  Explore Events
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in">
            <h2 className="text-5xl font-bold text-white mb-4 drop-shadow-[0_0_10px_rgba(14,165,233,0.3)]">About Code Vimarsh</h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-primary-400 via-primary-600 to-primary-400 mx-auto rounded-full shadow-[0_0_10px_rgba(14,165,233,0.5)]"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-up">
              <h3 className="text-3xl font-bold text-white mb-6 gradient-text drop-shadow-[0_0_8px_rgba(14,165,233,0.4)]">
                Welcome to Our Coding Community
              </h3>
              <p className="text-gray-300 mb-5 leading-relaxed text-lg">
                Code Vimarsh is a vibrant coding club dedicated to fostering innovation, 
                collaboration, and technical excellence. We bring together students, developers, 
                and tech enthusiasts to learn, share, and grow together.
              </p>
              <p className="text-gray-300 mb-5 leading-relaxed text-lg">
                Our mission is to create a platform where members can explore new technologies, 
                participate in coding competitions, attend workshops, and build meaningful projects 
                that make a difference.
              </p>
              <p className="text-gray-300 leading-relaxed text-lg">
                Whether you're a beginner taking your first steps in programming or an experienced 
                developer looking to expand your skills, Code Vimarsh has something for everyone.
              </p>
            </div>
            <div className="glow-border p-10 rounded-2xl hover:shadow-glow transition-all duration-300 hover-lift">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center p-4 bg-gray-800/60 rounded-xl backdrop-blur-sm glow-border">
                  <div className="text-5xl font-bold gradient-text mb-2 drop-shadow-[0_0_10px_rgba(14,165,233,0.5)]">100+</div>
                  <div className="text-gray-300 font-medium">Active Members</div>
                </div>
                <div className="text-center p-4 bg-gray-800/60 rounded-xl backdrop-blur-sm glow-border">
                  <div className="text-5xl font-bold gradient-text mb-2 drop-shadow-[0_0_10px_rgba(14,165,233,0.5)]">50+</div>
                  <div className="text-gray-300 font-medium">Events</div>
                </div>
                <div className="text-center p-4 bg-gray-800/60 rounded-xl backdrop-blur-sm glow-border">
                  <div className="text-5xl font-bold gradient-text mb-2 drop-shadow-[0_0_10px_rgba(14,165,233,0.5)]">20+</div>
                  <div className="text-gray-300 font-medium">Workshops</div>
                </div>
                <div className="text-center p-4 bg-gray-800/60 rounded-xl backdrop-blur-sm glow-border">
                  <div className="text-5xl font-bold gradient-text mb-2 drop-shadow-[0_0_10px_rgba(14,165,233,0.5)]">10+</div>
                  <div className="text-gray-300 font-medium">Projects</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-24 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in">
            <h2 className="text-5xl font-bold text-white mb-4 drop-shadow-[0_0_10px_rgba(14,165,233,0.3)]">What We Offer</h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-primary-400 via-primary-600 to-primary-400 mx-auto rounded-full shadow-[0_0_10px_rgba(14,165,233,0.5)]"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glow-border p-10 rounded-2xl hover:shadow-glow transition-all duration-300 hover-lift group">
              <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">🎯</div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary-300 transition-colors drop-shadow-[0_0_8px_rgba(14,165,233,0.3)]">Events & Competitions</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                Participate in hackathons, coding contests, and tech talks that challenge 
                your skills and expand your knowledge.
              </p>
            </div>
            <div className="glow-border p-10 rounded-2xl hover:shadow-glow transition-all duration-300 hover-lift group">
              <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">📚</div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary-300 transition-colors drop-shadow-[0_0_8px_rgba(14,165,233,0.3)]">Learning Resources</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                Access curated resources, tutorials, and guides covering programming, 
                web development, DSA, AI/ML, and cybersecurity.
              </p>
            </div>
            <div className="glow-border p-10 rounded-2xl hover:shadow-glow transition-all duration-300 hover-lift group">
              <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">👥</div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary-300 transition-colors drop-shadow-[0_0_8px_rgba(14,165,233,0.3)]">Community</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                Connect with like-minded individuals, collaborate on projects, and 
                build lasting professional relationships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="relative py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse-slow"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">Ready to Start Your Coding Journey?</h2>
            <p className="text-xl md:text-2xl mb-10 text-primary-100 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Join Code Vimarsh today and become part of an amazing community!
            </p>
            <Link
              to="/signup"
              className="inline-block px-12 py-4 bg-white text-primary-600 rounded-xl font-bold text-lg shadow-2xl hover:shadow-glow-lg transform hover:scale-105 transition-all duration-300 hover-lift animate-scale-in"
              style={{ animationDelay: '0.2s' }}
            >
              Sign Up Now
            </Link>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;

