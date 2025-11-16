import React from 'react';
import { Shield, Lock, CheckCircle, X } from 'lucide-react';

interface HeroProps {
  isDarkMode: boolean;
  setShowPopup: (value: boolean) => void;
}

export const Hero: React.FC<HeroProps> = ({ isDarkMode, setShowPopup }) => {
  const [showLearnMore, setShowLearnMore] = React.useState(false);

  return (
    <>
      <div className="flex flex-col lg:flex-row items-center justify-between">
        <div className="lg:w-1/2 space-y-6 sm:space-y-8 text-center lg:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Protect Your Transactions with
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}AI-Powered
            </span>
            {" "}Fraud Detection
          </h1>
          <p className={`text-lg sm:text-xl ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Advanced machine learning algorithms to detect and prevent credit card fraud in real-time.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center lg:justify-start">
            <button 
              onClick={() => setShowPopup(true)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 sm:px-8 py-3 rounded-lg font-medium hover:opacity-90 transform hover:scale-105 transition-all duration-300"
            >
              Get Started
            </button>
            <button 
              onClick={() => setShowLearnMore(true)}
              className={`border-2 px-6 sm:px-8 py-3 rounded-lg font-medium transform hover:scale-105 transition-all duration-300 ${
                isDarkMode ? 'border-gray-700 hover:bg-gray-800' : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              Learn More
            </button>
          </div>
        </div>
        <div className="w-full lg:w-1/2 mt-12 lg:mt-0">
          <div className="relative h-48 sm:h-64 md:h-96">
            {/* Background gradient circles */}
            <div className="relative w-full flex items-center justify-center">
              <div className="w-48 h-48 sm:w-72 sm:h-72 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full animate-pulse-slow" />
              <div className="absolute w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-full animate-rotate" />
            </div>
            
            {/* Credit Card */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-64 sm:w-80 h-40 sm:h-48 rounded-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 shadow-2xl animate-float">
                {/* Card Elements */}
                <div className="absolute top-6 left-6 w-10 sm:w-12 h-8 sm:h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg" />
                <div className="absolute top-20 sm:top-24 left-6 right-6">
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-white/80 tracking-wider">••••</span>
                    <span className="text-white/80 tracking-wider">••••</span>
                    <span className="text-white/80 tracking-wider">••••</span>
                    <span className="text-white/80 tracking-wider">4242</span>
                  </div>
                </div>
                <div className="absolute bottom-6 left-6">
                  <div className="text-white/50 text-xs mb-1">Card Holder</div>
                  <div className="text-white/80 text-sm sm:text-base">JOHN DOE</div>
                </div>
                <div className="absolute bottom-6 right-6">
                  <div className="text-white/50 text-xs mb-1">Expires</div>
                  <div className="text-white/80 text-sm sm:text-base">12/25</div>
                </div>
              </div>
            </div>
            
            {/* Floating Security Elements */}
            <div className="absolute top-1/4 -left-4 transform -translate-x-1/2 animate-float" style={{ animationDelay: '-2s' }}>
              <div className="bg-blue-600/90 p-2 sm:p-3 rounded-full shadow-lg">
                <Shield className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
            
            <div className="absolute bottom-1/4 right-0 transform translate-x-1/2 animate-float" style={{ animationDelay: '-1s' }}>
              <div className="bg-purple-600/90 p-2 sm:p-3 rounded-full shadow-lg">
                <Lock className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
            
            <div className="absolute top-1/2 right-40 animate-float" style={{ animationDelay: '-3s' }}>
              <div className="bg-green-500/90 p-2 sm:p-3 rounded-full shadow-lg">
                <CheckCircle className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Learn More Modal */}
      {showLearnMore && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className={`relative w-full max-w-3xl my-8 p-8 rounded-2xl shadow-xl ${
            isDarkMode ? 'bg-gray-800' : 'bg-white'
          }`}>
            <button
              onClick={() => setShowLearnMore(false)}
              className={`absolute top-4 right-4 p-2 rounded-full hover:bg-opacity-80 transition-colors ${
                isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6 mt-2">
              <div>
                <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  How SecureCard Protects You
                </h2>
                <div className={`h-1 w-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full`}></div>
              </div>

              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h3 className="font-semibold text-lg mb-2">Advanced AI Detection</h3>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                    Our system uses state-of-the-art machine learning algorithms to analyze every transaction in real-time. 
                    By processing over 200 data points per transaction, we can detect fraudulent patterns that traditional 
                    systems might miss.
                  </p>
                </div>

                <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h3 className="font-semibold text-lg mb-2">Location Intelligence</h3>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                    We utilize advanced location tracking to verify transaction authenticity. Our system analyzes the 
                    geographical patterns of your purchases and flags any suspicious deviations from your normal behavior.
                  </p>
                </div>

                <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h3 className="font-semibold text-lg mb-2">Real-time Protection</h3>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                    Suspicious transactions are blocked instantly, and you're notified immediately through our secure 
                    channels. Our response time averages under 100 milliseconds, ensuring your funds are protected 
                    before fraud can occur.
                  </p>
                </div>

                <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h3 className="font-semibold text-lg mb-2">Continuous Learning</h3>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                    Our AI system continuously learns from new fraud patterns and adapts its detection mechanisms. 
                    This ensures we stay ahead of emerging threats and maintain our 99.9% accuracy rate in fraud detection.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowLearnMore(false)}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:opacity-90 transition-opacity mt-6"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};