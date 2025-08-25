import React from 'react';
import { Search, MapPin, AlertTriangle, ChevronDown } from 'lucide-react';

interface HeaderProps {
  onBackToTracking?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onBackToTracking }) => {
  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-10 text-sm">
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4 text-gray-600" />
              <button className="text-gray-700 hover:text-gray-900 underline">
                Find Closest UPS Location
              </button>
              <ChevronDown className="w-3 h-3 text-gray-600" />
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <AlertTriangle className="w-4 h-4 text-gray-600 mr-1" />
                <button className="text-gray-700 hover:text-gray-900">
                  Service Alerts
                </button>
              </div>
              
              <div className="flex items-center space-x-1">
                <span className="text-gray-700">United States - English</span>
                <ChevronDown className="w-3 h-3 text-gray-600" />
              </div>
              
              <button className="text-gray-700 hover:text-gray-900 underline">
                Support
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Navigation */}
            <div className="flex items-center space-x-8">
              <div className="flex items-center">
                <div className="ups-logo mr-3">
                  <img src="/content.png" alt="UPS Logo" className="h-8 w-auto" />
                </div>
              </div>
              
              <nav className="hidden md:flex space-x-8">
                <button className="text-gray-900 hover:text-[#0078C8] font-medium">
                  Shipping
                </button>
                <button 
                  onClick={onBackToTracking}
                  className="text-gray-900 hover:text-[#0078C8] font-medium"
                >
                  Tracking
                </button>
                <button className="text-gray-900 hover:text-[#0078C8] font-medium">
                  Products & Services
                </button>
                <button className="text-gray-900 hover:text-[#0078C8] font-medium">
                  The UPS Store
                </button>
              </nav>
            </div>

            {/* Search and Login */}
            <div className="flex items-center space-x-4">
              <Search className="w-5 h-5 text-gray-600 hover:text-gray-900 cursor-pointer" />
              <button className="bg-[#FFC72C] hover:bg-[#e6b325] text-black font-medium px-4 py-2 rounded-md transition-colors">
                Log In →
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;