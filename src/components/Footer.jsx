import React from 'react';
import { Copyright, Code } from 'lucide-react';

/**
 * Footer Component for standard application information.
 */
const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-400">
          
          {/* Copyright Info */}
          <div className="flex items-center space-x-2 mb-3 sm:mb-0">
            <Copyright size={16} />
            <span>{new Date().getFullYear()} FlowTicketing Platform. All rights reserved.</span>
          </div>

          {/* Links/Info */}
          <div className="flex space-x-6">
            <a href="#" className="hover:text-blue-400 transition">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition">Terms of Service</a>
            <a href="#" className="hover:text-blue-400 transition flex items-center">
                <Code size={16} className="mr-1" />
                Built with React & Tailwind
            </a>
          </div>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
