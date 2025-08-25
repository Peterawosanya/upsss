import React from 'react';
import { ExternalLink, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#381D0A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* This Site */}
          <div>
            <h3 className="text-lg font-medium mb-6">This Site</h3>
            <ul className="space-y-3">
              <li>
                <button className="text-gray-300 hover:text-white transition-colors">
                  Tracking
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-white transition-colors">
                  Shipping
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-white transition-colors">
                  Support
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-white transition-colors flex items-center">
                  Recognize a UPS Employee
                  <ExternalLink className="w-3 h-3 ml-1" />
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-white transition-colors">
                  Communication Preferences
                </button>
              </li>
            </ul>
          </div>

          {/* UPS Sites */}
          <div>
            <h3 className="text-lg font-medium mb-6">UPS Sites</h3>
            <ul className="space-y-3">
              <li>
                <button className="text-gray-300 hover:text-white transition-colors flex items-center">
                  About UPS
                  <ExternalLink className="w-3 h-3 ml-1" />
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-white transition-colors flex items-center">
                  UPS Jobs
                  <ExternalLink className="w-3 h-3 ml-1" />
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-white transition-colors">
                  UPS Healthcare
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-white transition-colors">
                  UPS Supply Chain Solutions
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-white transition-colors flex items-center">
                  The UPS Store
                  <ExternalLink className="w-3 h-3 ml-1" />
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-white transition-colors flex items-center">
                  UPS Capital
                  <ExternalLink className="w-3 h-3 ml-1" />
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-white transition-colors flex items-center">
                  UPS Developer Portal
                  <ExternalLink className="w-3 h-3 ml-1" />
                </button>
              </li>
            </ul>
          </div>

          {/* UPS Companies */}
          <div>
            <h3 className="text-lg font-medium mb-6">UPS Companies</h3>
            <ul className="space-y-3">
              <li>
                <button className="text-gray-300 hover:text-white transition-colors">
                  Happy Returns
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-white transition-colors">
                  Roadie
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-white transition-colors">
                  InsureShield Shipping Insurance®
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-white transition-colors">
                  Parcel Pro®
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-white transition-colors flex items-center">
                  Delivery Solutions
                  <ExternalLink className="w-3 h-3 ml-1" />
                </button>
              </li>
            </ul>
          </div>

          {/* Connect with Us */}
          <div>
            <h3 className="text-lg font-medium mb-6">Connect with Us</h3>
            <div className="flex space-x-4">
              <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Facebook className="w-4 h-4 text-[#381D0A]" />
              </button>
              <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Twitter className="w-4 h-4 text-[#381D0A]" />
              </button>
              <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Instagram className="w-4 h-4 text-[#381D0A]" />
              </button>
              <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Linkedin className="w-4 h-4 text-[#381D0A]" />
              </button>
              <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Youtube className="w-4 h-4 text-[#381D0A]" />
              </button>
            </div>
          </div>
        </div>

        {/* Legal Links */}
        <div className="border-t border-gray-600 mt-12 pt-8">
          <div className="flex flex-wrap items-center justify-center space-x-4 text-sm text-gray-300 mb-4">
            <button className="hover:text-white">Global Home</button>
            <span>|</span>
            <button className="hover:text-white">Protect Against Fraud</button>
            <span>|</span>
            <button className="hover:text-white">Terms and Conditions</button>
            <span>|</span>
            <button className="hover:text-white">Website Terms of Use</button>
            <span>|</span>
            <button className="hover:text-white">Your California Privacy Rights</button>
            <span>|</span>
            <button className="hover:text-white">Privacy Notice</button>
            <span>|</span>
            <button className="hover:text-white">Cookie Settings</button>
            <span>|</span>
            <button className="hover:text-white">Do Not Sell or Share My Personal Information</button>
          </div>
          
          <div className="text-center text-sm text-gray-400">
            Copyright ©1994-2025 United Parcel Service of America, Inc. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;