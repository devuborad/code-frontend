import React from 'react';

const Announcements = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4 drop-shadow-[0_0_10px_rgba(14,165,233,0.3)]">Announcements</h1>
          <div className="w-32 h-1.5 bg-gradient-to-r from-primary-400 via-primary-600 to-primary-400 mx-auto rounded-full shadow-[0_0_10px_rgba(14,165,233,0.5)]"></div>
        </div>
        <div className="flex justify-center items-center min-h-[60vh]">
          <div className="glow-border rounded-2xl shadow-2xl p-12 max-w-2xl text-center hover:shadow-glow transition-all duration-300">
            <div className="text-6xl mb-6">📢</div>
            <h2 className="text-3xl font-bold text-white mb-4 drop-shadow-[0_0_8px_rgba(14,165,233,0.3)]">
              Announcements will be updated soon
            </h2>
            <p className="text-lg text-gray-300 mb-6">
              Stay tuned for important updates, event announcements, and club news!
            </p>
            <div className="mt-8 p-6 glow-border rounded-lg border-l-4 border-yellow-400">
              <p className="text-gray-200 text-left">
                <strong className="text-yellow-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]">Notice Board:</strong> We'll be posting 
                all important announcements, upcoming events, workshop schedules, and club 
                updates here. Make sure to check back regularly!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Announcements;

