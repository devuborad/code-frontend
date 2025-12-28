import React from 'react';

const Team = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Team</h1>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
        </div>
        <div className="flex justify-center items-center min-h-[60vh]">
          <div className="bg-white rounded-lg shadow-lg p-12 max-w-2xl text-center">
            <div className="text-6xl mb-6">👥</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Team will be announced soon
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              We're assembling an amazing team of passionate developers and leaders!
            </p>
            <div className="mt-8 p-6 bg-primary-50 rounded-lg">
              <p className="text-gray-700">
                Our team members will be featured here soon. We're looking for dedicated 
                individuals who are passionate about coding and community building.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;

