import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HowItWorksProps {
  isDarkMode: boolean;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ isDarkMode }) => {
  return (
    <section id="how-it-works" className="py-16 sm:py-24">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 sm:mb-16">
        How It
        <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Works</span>
      </h2>
      <div className="grid md:grid-cols-3 gap-8 sm:gap-12">
        <div className="relative">
          <div className={`p-6 rounded-xl h-full ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                1
              </div>
            </div>
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4 text-center">Transaction Monitoring</h3>
              <p className={`text-center ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Our AI system continuously monitors your credit card transactions in real-time.
              </p>
            </div>
          </div>
          <div className="hidden md:block absolute top-1/2 left-full transform -translate-y-1/2 translate-x-6">
            <ArrowRight className={`w-6 h-6 ${isDarkMode ? 'text-gray-600' : 'text-gray-400'}`} />
          </div>
        </div>
        
        <div className="relative">
          <div className={`p-6 rounded-xl h-full ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                2
              </div>
            </div>
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4 text-center">Pattern Analysis</h3>
              <p className={`text-center ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Advanced algorithms analyze patterns to identify suspicious activities.
              </p>
            </div>
          </div>
          <div className="hidden md:block absolute top-1/2 left-full transform -translate-y-1/2 translate-x-6">
            <ArrowRight className={`w-6 h-6 ${isDarkMode ? 'text-gray-600' : 'text-gray-400'}`} />
          </div>
        </div>
        
        <div className="relative">
          <div className={`p-6 rounded-xl h-full ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                3
              </div>
            </div>
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4 text-center">Instant Protection</h3>
              <p className={`text-center ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Suspicious transactions are blocked instantly and you're notified immediately.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};