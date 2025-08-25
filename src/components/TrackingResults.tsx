import React from 'react';
import { CheckCircle, Circle, AlertTriangle, MapPin, Clock } from 'lucide-react';

interface TrackingResultsProps {
  trackingNumber: string;
}

const TrackingResults: React.FC<TrackingResultsProps> = ({ trackingNumber }) => {
  const validTrackingNumber = '1Z999AA237811093';
  const isValid = trackingNumber === validTrackingNumber;

  return (
    <main className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isValid ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Tracking Info - Left Column */}
            <div className="lg:col-span-2">
              {/* Status Alert */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex items-center">
                <AlertTriangle className="w-5 h-5 text-yellow-600 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="font-medium text-yellow-800">Signature Required</h3>
                </div>
              </div>

              {/* Package Details */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                <div className="mb-4">
                  <h2 className="text-lg font-medium text-gray-900 mb-1">Your shipment</h2>
                  <p className="text-gray-600 font-mono text-sm">{trackingNumber}</p>
                </div>

                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Estimated delivery</h3>
                  <p className="text-lg font-medium text-[#0078C8]">
                    The delivery date will be provided as soon as possible.
                  </p>
                </div>

                {/* Progress Timeline */}
                <div className="space-y-4">
                  {/* Label Created */}
                  <div className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-4 flex-shrink-0" />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">Label Created</h4>
                      <p className="text-sm text-gray-600">August 20, 2025 at 9:15 AM</p>
                      <p className="text-sm text-gray-500">Brooklyn, NY, US</p>
                    </div>
                  </div>

                  {/* Vertical line */}
                  <div className="ml-3 border-l-2 border-gray-200 h-6"></div>

                  {/* On the Way */}
                  <div className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-4 flex-shrink-0" />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">On the Way</h4>
                      <p className="text-sm text-gray-600">August 21, 2025 at 6:30 AM</p>
                      <p className="text-sm text-gray-500">Queens, NY, US</p>
                    </div>
                  </div>

                  {/* Vertical line */}
                  <div className="ml-3 border-l-2 border-gray-200 h-6"></div>

                  {/* Out for Delivery - Current Status */}
                  <div className="flex items-center">
                    <div className="w-6 h-6 bg-[#0078C8] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">Out for Delivery</h4>
                      <p className="text-sm text-gray-600">August 22, 2025 at 8:45 AM</p>
                      <p className="text-sm text-gray-500">13056 Good st Northeast Blaine Minnesota 55449</p>
                    </div>
                  </div>

                  {/* Vertical line */}
                  <div className="ml-3 border-l-2 border-gray-200 h-6"></div>

                  {/* Delivery - Pending */}
                  <div className="flex items-center opacity-50">
                    <Circle className="w-6 h-6 text-gray-300 mr-4 flex-shrink-0" />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-500">Delivery</h4>
                    </div>
                  </div>
                </div>

                {/* Ship To */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Ship To</h3>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span className="text-sm">13056 Good st Northeast Blaine Minnesota 55449</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-wrap gap-3">
                  <button className="bg-[#FFC72C] hover:bg-[#e6b325] text-black font-medium px-6 py-2 rounded-md transition-colors">
                    Get Updates →
                  </button>
                  <button className="bg-white border-2 border-[#0078C8] text-[#0078C8] font-medium px-6 py-2 rounded-md hover:bg-[#0078C8] hover:text-white transition-colors">
                    Change My Delivery
                  </button>
                  <button className="text-[#0078C8] hover:underline font-medium">
                    View Details
                  </button>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Get Updates */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-3">
                  Get updates for your package
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Enroll in UPS My Choice and take the worry out of missed deliveries, or having packages sit outside while you're away.
                </p>
                <div className="space-y-3">
                  <button className="w-full bg-[#FFC72C] hover:bg-[#e6b325] text-black font-medium py-2 px-4 rounded-md transition-colors">
                    Sign up
                  </button>
                  <div className="text-center text-sm text-gray-600">
                    Already Enrolled? 
                    <button className="text-[#0078C8] hover:underline ml-1">Log in</button>
                  </div>
                </div>
              </div>

              {/* Track Another Package */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Track Another Package
                </h3>
                <input
                  type="text"
                  className="w-full p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-[#0078C8] focus:border-transparent"
                  placeholder="Enter tracking number"
                />
                <button className="w-full mt-3 bg-white border-2 border-[#0078C8] text-[#0078C8] font-medium py-2 px-4 rounded-md hover:bg-[#0078C8] hover:text-white transition-colors">
                  Track
                </button>
              </div>

              {/* Delivery Information */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-3">
                  <Clock className="w-5 h-5 text-gray-600 mr-2" />
                  <h3 className="font-medium text-gray-900">Delivery Information</h3>
                </div>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>• Signature required upon delivery</p>
                  <p>• Estimated delivery by end of day</p>
                  <p>• Driver will attempt delivery 3 times</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-96">
            <AlertTriangle className="w-12 h-12 text-red-500 mb-4" />
            <h2 className="text-2xl font-bold text-red-600 mb-2">Invalid Tracking Number</h2>
            <p className="text-gray-700 mb-4">Please enter a valid UPS tracking number.</p>
            <span className="text-gray-500">Only <b>1Z999AA237811093</b> is supported for demo.</span>
          </div>
        )}
      </div>
    </main>
  );
};

export default TrackingResults;