import React from 'react';
import { Check, Shield } from 'lucide-react';

interface PricingProps {
  isDarkMode: boolean;
}

export const Pricing: React.FC<PricingProps> = ({ isDarkMode }) => {
  return (
    <section id="pricing" className="py-16 mb-24 space-y-16">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-purple-600/90 z-0" />
        <img 
          src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80" 
          alt="Credit Card Security" 
          className="w-full h-96 object-cover"
        />
        <div className="absolute inset-0 z-10 flex items-center justify-center text-white p-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-4">Protected by Advanced AI</h2>
            <p className="text-xl max-w-2xl mx-auto">
              Our system processes millions of transactions every second to keep your money safe.
            </p>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-center items-stretch gap-8">
          {/* Free Plan */}
          <div className={`w-full md:w-[360px] rounded-2xl p-8 h-[720px] ${
            isDarkMode ? 'bg-gray-800' : 'bg-gray-50'
          } transition-all duration-300 hover:transform hover:scale-105 flex flex-col`}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Free</h3>
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <div className="mb-6">
              <span className="text-4xl font-bold">$0</span>
              <span className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>/month</span>
            </div>
            <p className={`mb-8 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Basic fraud protection for individuals
            </p>
            <ul className="space-y-4 flex-grow">
              {[
                'Basic accuracy (85%)',
                'Chatbot for technical support',
                'Manual transaction monitoring',
                'Basic fraud alerts',
                'Standard response time',
                'Limited transaction history',
                'Basic security features',
                'Email support',
                'Community forums access'
              ].map((feature, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className={`w-full py-3 rounded-lg font-medium transition-colors mt-8 ${
              isDarkMode 
                ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
            }`}>
              Get Started
            </button>
          </div>

          {/* Plus Plan */}
          <div className="w-full md:w-[360px] rounded-2xl p-8 h-[720px] bg-gradient-to-br from-blue-600 to-purple-600 text-white relative overflow-hidden transition-all duration-300 hover:transform hover:scale-105 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Plus</h3>
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                  Popular
                </div>
                <Shield className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="mb-6">
              <span className="text-4xl font-bold">$3</span>
              <span className="text-white/80">/month</span>
            </div>
            <p className="mb-8 text-white/80">
              Advanced protection with real-time monitoring
            </p>
            <ul className="space-y-4 flex-grow">
              {[
                'High accuracy (98%)',
                'Browser extension available',
                'Real-time notifications',
                'Advanced chatbot support',
                'Active fraud detection',
                '24/7 technical support',
                'Unlimited transaction history',
                'Advanced security features',
                'Priority response time'
              ].map((feature, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-white flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-lg font-medium bg-white text-blue-600 hover:bg-white/90 transition-colors mt-8">
              Upgrade Now
            </button>
          </div>

          {/* Pro Plan */}
          <div className={`w-full md:w-[360px] rounded-2xl p-8 h-[720px] bg-gradient-to-br from-purple-900 to-indigo-900 text-white relative overflow-hidden transition-all duration-300 hover:transform hover:scale-105 flex flex-col`}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Pro</h3>
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                  Enterprise
                </div>
                <Shield className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="mb-6">
              <span className="text-4xl font-bold">$6</span>
              <span className="text-white/80">/month</span>
            </div>
            <p className="mb-8 text-white/80">
              Enterprise-grade security for businesses
            </p>
            <ul className="space-y-4 flex-grow">
              {[
                'Ultra-high accuracy (99.99%)',
                'Custom AI model training',
                'Instant fraud prevention',
                'Dedicated account manager',
                'API access & integration',
                'Multi-user dashboard',
                'Advanced analytics & reporting',
                'Custom security rules',
                'SLA guaranteed uptime'
              ].map((feature, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-white flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-lg font-medium bg-white text-indigo-900 hover:bg-white/90 transition-colors mt-8">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};