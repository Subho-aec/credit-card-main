import React from 'react';
import { AlertTriangle, Shield, CheckCircle } from 'lucide-react';

interface FeaturesProps {
  isDarkMode: boolean;
}

export const Features: React.FC<FeaturesProps> = ({ isDarkMode }) => {
  return (
            <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-16 sm:mt-24">
          <div className={`p-6 rounded-xl transition-all duration-300 transform hover:scale-105 ${
            isDarkMode ? 'bg-gray-800' : 'bg-gray-50'
          }`}>
            <AlertTriangle className="w-12 h-12 text-yellow-500 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Real-time Detection</h3>
            <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
              Instant fraud detection on every transaction using advanced AI algorithms.
            </p>
          </div>
          <div className={`p-6 rounded-xl transition-all duration-300 transform hover:scale-105 ${
            isDarkMode ? 'bg-gray-800' : 'bg-gray-50'
          }`}>
            <Shield className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Bank-level Security</h3>
            <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
              Enterprise-grade encryption and security protocols to protect your data.
            </p>
          </div>
          <div className={`p-6 rounded-xl transition-all duration-300 transform hover:scale-105 ${
            isDarkMode ? 'bg-gray-800' : 'bg-gray-50'
          }`}>
            <CheckCircle className="w-12 h-12 text-green-500 mb-4" />
            <h3 className="text-xl font-semibold mb-2">99.9% Accuracy</h3>
            <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
              Industry-leading accuracy in fraud detection and prevention.
            </p>
          </div>
        </div>
  );
};