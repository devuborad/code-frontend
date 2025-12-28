import React from 'react';

const Events = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Events</h1>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
        </div>
        <div className="flex justify-center items-center min-h-[60vh]">
          <div className="bg-white rounded-lg shadow-lg p-12 max-w-2xl text-center">
            <div className="text-6xl mb-6">🚀</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Events will be announced soon
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Stay tuned for exciting coding events, hackathons, and workshops!
            </p>
            <div className="mt-8 p-6 bg-primary-50 rounded-lg">
              <p className="text-gray-700">
                We're working on bringing you amazing events. Check back soon or follow 
                our announcements page for updates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;

