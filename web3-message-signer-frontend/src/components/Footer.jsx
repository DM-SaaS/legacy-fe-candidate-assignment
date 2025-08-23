import React from 'react';
import { Link } from 'react-router-dom';
import { 
  HeartIcon, 
  CodeBracketIcon,
  ShieldCheckIcon 
} from '@heroicons/react/24/outline';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">W3</span>
              </div>
              <span className="text-xl font-bold text-gray-900">
                Message Signer
              </span>
            </div>
            <p className="text-gray-600 text-sm">
              A secure Web3 application for signing and verifying Ethereum messages 
              using Dynamic.xyz embedded wallet technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/" 
                  className="text-sm text-gray-600 hover:text-primary-600 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/verify" 
                  className="text-sm text-gray-600 hover:text-primary-600 transition-colors"
                >
                  Verify Signature
                </Link>
              </li>
              <li>
                <Link 
                  to="/history" 
                  className="text-sm text-gray-600 hover:text-primary-600 transition-colors"
                >
                  Signature History
                </Link>
              </li>
            </ul>
          </div>

          {/* Technology Stack */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Built With</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <CodeBracketIcon className="w-4 h-4" />
                <span>React 18+ & Vite</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheckIcon className="w-4 h-4" />
                <span>Dynamic.xyz SDK</span>
              </div>
              <div className="flex items-center space-x-2">
                <CodeBracketIcon className="w-4 h-4" />
                <span>Tailwind CSS</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheckIcon className="w-4 h-4" />
                <span>Ethereum & Web3</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 mt-8 pt-8 flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="text-sm text-gray-600 mb-4 md:mb-0">
            © {currentYear} Web3 Message Signer. All rights reserved.
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span className="flex items-center space-x-1">
              <span>Made with</span>
              <HeartIcon className="w-4 h-4 text-red-500" />
              <span>for Web3</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 