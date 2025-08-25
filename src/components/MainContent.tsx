import React from 'react';
import { useState } from 'react';
import { Package, ExternalLink, Lock } from 'lucide-react';
import TrackingResults from './TrackingResults';

interface MainContentProps {
  showResults?: boolean;
  onTrack?: (trackingNumber: string) => void;
  trackingNumber?: string;
}

const MainContent: React.FC<MainContentProps> = ({ showResults = false, onTrack }) => {
  const [trackingNumbers, setTrackingNumbers] = useState('');

  const handleTrack = () => {
    if (trackingNumbers.trim() && onTrack) {
      onTrack(trackingNumbers.trim());
    }
  };

  if (showResults) {
    return <TrackingResults trackingNumber={trackingNumbers.trim()} />;
  }
  return (
    <main className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Promotional Banner */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-[#FFC72C] rounded-full flex items-center justify-center">
                <div className="w-6 h-6 bg-[#381D0A] rounded-sm transform rotate-12"></div>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  Save Big (Up to 83%) On Industry-Leading Service
                </h2>
                <p className="text-gray-600">
                  You don't have to choose between price and reliability. With the seven-time* leader in on-time delivery, you can have both.
                </p>
              </div>
            </div>
            <button className="bg-white border-2 border-[#0078C8] text-[#0078C8] font-medium px-6 py-2 rounded-md hover:bg-[#0078C8] hover:text-white transition-colors">
              Get Your Discount
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Tracking Form - Left Column */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-4">
                <Package className="w-6 h-6 text-[#0078C8] mr-2" />
                <h1 className="text-2xl font-bold text-gray-900">Track</h1>
              </div>
              
              <p className="text-gray-600 mb-4">
                Enter up to 25 tracking numbers, one per line.
              </p>
              
              <textarea
                className="w-full h-20 p-3 border border-gray-300 rounded-md resize-none focus:ring-2 focus:ring-[#0078C8] focus:border-transparent text-sm"
               
                value={trackingNumbers}
                onChange={(e) => setTrackingNumbers(e.target.value)}
              />
              
              <div className="mt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Need to Change a Delivery?
                </h3>
                <p className="text-gray-600 mb-4">
                  You can access available options by tracking the package and then selecting "Change My Delivery."
                </p>
                
                <button 
                  onClick={handleTrack}
                  className="bg-[#FFC72C] hover:bg-[#e6b325] text-black font-medium px-8 py-3 rounded-md transition-colors"
                >
                  Track →
                </button>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Tracking Options */}
            <div className="bg-gray-100 rounded-lg p-4">
              <h3 className="text-lg font-medium text-[#0078C8] mb-4">
                Track by Reference Number
              </h3>
              <div className="space-y-2">
                <button className="text-[#0078C8] hover:underline flex items-center">
                  Help
                  <ExternalLink className="w-3 h-3 ml-1" />
                </button>
                <button className="text-[#0078C8] hover:underline block">
                  Import Tracking Numbers
                </button>
                <button className="text-[#0078C8] hover:underline block">
                  Other Tracking Services
                </button>
              </div>
            </div>

            {/* Security Notice */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-3">
                <Lock className="w-5 h-5 text-gray-700 mr-2" />
                <h3 className="text-lg font-medium text-gray-900">
                  Stay Safe - Avoid Fraud and Scams
                </h3>
              </div>
              <p className="text-gray-600 mb-4">
                Received a text, call, or email that seems suspicious? Don't respond to it.
              </p>
              <button className="bg-white border-2 border-[#0078C8] text-[#0078C8] font-medium px-4 py-2 rounded-md hover:bg-[#0078C8] hover:text-white transition-colors">
                Tips to Avoid Fraud
              </button>
            </div>
          </div>
        </div>

        {/* Recently Tracked Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Recently Tracked
          </h2>
          <p className="text-gray-600">
            Log in or Sign up to view your recently tracked shipments.{' '}
            <button className="text-[#0078C8] hover:underline">
              Log in or Sign up
            </button>
          </p>
        </div>
      </div>
    </main>
  );
};

export default MainContent;