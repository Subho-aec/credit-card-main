import React, { useState } from 'react';
import { Shield, Chrome, Siren as Firefox, Badge as Edge, Lock, Bell, Zap, X, CheckCircle, Settings, Globe, Database, Cpu } from 'lucide-react';

interface ExtensionPromoProps {
  isDarkMode: boolean;
}

export const ExtensionPromo: React.FC<ExtensionPromoProps> = ({ isDarkMode }) => {
  const [showLearnMore, setShowLearnMore] = useState(false);

  return (
    <>
      <section className="py-16 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-600/10 rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full filter blur-3xl" />
        </div>

        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Extension Preview */}
            <div className="lg:w-1/2">
              <div className={`relative rounded-2xl overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-2xl`}>
                <div className={`h-10 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'} flex items-center px-4 space-x-2`}>
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1591808216268-ce0b82787efe?auto=format&fit=crop&w=1200&q=80"
                  alt="Browser Extension"
                  className="w-full h-[400px] object-cover"
                />
                <div className={`absolute bottom-0 left-0 right-0 p-6 ${isDarkMode ? 'bg-gray-800/90' : 'bg-white/90'} backdrop-blur-sm`}>
                  <div className="flex items-center space-x-3">
                    <Shield className="w-8 h-8 text-blue-600" />
                    <div>
                      <p className="font-semibold">SecureCard Protection Active</p>
                      <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Monitoring your transactions in real-time
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:w-1/2 space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-4">
                  Protect Every Transaction with Our
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Browser Extension</span>
                </h2>
                <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Get real-time protection and instant alerts right in your browser. Available for Plus and Pro subscribers.
                </p>
              </div>

              {/* Browser Support */}
              <div className="flex flex-wrap gap-4">
                {[
                  { icon: Chrome, name: 'Chrome' },
                  { icon: Firefox, name: 'Firefox' },
                  { icon: Edge, name: 'Edge' }
                ].map((browser, index) => (
                  <div
                    key={index}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
                      isDarkMode ? 'bg-gray-800' : 'bg-gray-100'
                    }`}
                  >
                    <browser.icon className="w-5 h-5" />
                    <span>{browser.name}</span>
                  </div>
                ))}
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    icon: Lock,
                    title: 'Real-time Protection',
                    description: 'Instant verification of every online transaction'
                  },
                  {
                    icon: Bell,
                    title: 'Instant Alerts',
                    description: 'Get notified immediately of suspicious activities'
                  },
                  {
                    icon: Shield,
                    title: 'Merchant Verification',
                    description: 'Automatic checking of merchant reputation'
                  },
                  {
                    icon: Zap,
                    title: 'Quick Actions',
                    description: 'Block suspicious transactions with one click'
                  }
                ].map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
                      <feature.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{feature.title}</h3>
                      <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-all">
                  Install Extension
                </button>
                <button 
                  onClick={() => setShowLearnMore(true)}
                  className={`px-8 py-3 rounded-lg font-medium border-2 transition-all ${
                    isDarkMode 
                      ? 'border-gray-700 hover:bg-gray-800' 
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learn More Modal */}
      {showLearnMore && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className={`relative w-full max-w-4xl rounded-2xl shadow-xl ${isDarkMode ? 'bg-gray-800' : 'bg-white'} max-h-[90vh] overflow-y-auto`}>
            <button
              onClick={() => setShowLearnMore(false)}
              className={`absolute top-4 right-4 p-2 rounded-full hover:bg-opacity-80 transition-colors ${
                isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-8 space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-2">SecureCard Browser Extension</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
              </div>

              {/* Extension Overview */}
              <div className={`p-6 rounded-xl ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <h3 className="text-xl font-semibold mb-4">Overview</h3>
                <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                  The SecureCard browser extension is your personal financial guardian, providing enterprise-grade 
                  protection for all your online transactions. Using advanced AI and machine learning algorithms, 
                  it monitors your transactions in real-time and alerts you to potential fraud before it happens.
                </p>
              </div>

              {/* Subscription Features */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Available Features by Plan</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Plus Plan */}
                  <div className={`p-6 rounded-xl ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <div className="flex items-center space-x-2 mb-4">
                      <Shield className="w-6 h-6 text-blue-600" />
                      <h4 className="text-lg font-semibold">Plus Plan</h4>
                    </div>
                    <ul className="space-y-3">
                      {[
                        'Real-time transaction monitoring',
                        'Instant fraud alerts',
                        'Merchant reputation check',
                        'Transaction history tracking',
                        'Basic security reports'
                      ].map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pro Plan */}
                  <div className={`p-6 rounded-xl ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <div className="flex items-center space-x-2 mb-4">
                      <Shield className="w-6 h-6 text-purple-600" />
                      <h4 className="text-lg font-semibold">Pro Plan</h4>
                    </div>
                    <ul className="space-y-3">
                      {[
                        'All Plus features',
                        'Advanced AI fraud detection',
                        'Custom security rules',
                        'Priority fraud alerts',
                        'Detailed analytics dashboard',
                        'Multi-device sync',
                        'API access for custom integration'
                      ].map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Technical Details */}
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: Settings,
                    title: 'System Requirements',
                    details: 'Compatible with latest versions of Chrome, Firefox, and Edge browsers'
                  },
                  {
                    icon: Globe,
                    title: 'Privacy',
                    details: 'Bank-level encryption for all data transmission and storage'
                  },
                  {
                    icon: Database,
                    title: 'Data Usage',
                    details: 'Minimal storage impact with cloud-based processing'
                  },
                  {
                    icon: Cpu,
                    title: 'Performance',
                    details: 'Lightweight with <1% CPU usage during active monitoring'
                  }
                ].map((item, index) => (
                  <div key={index} className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <div className="flex items-center space-x-3 mb-2">
                      <item.icon className="w-5 h-5 text-blue-600" />
                      <h4 className="font-semibold">{item.title}</h4>
                    </div>
                    <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{item.details}</p>
                  </div>
                ))}
              </div>

              {/* Installation Steps */}
              <div className={`p-6 rounded-xl ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <h3 className="text-xl font-semibold mb-4">Installation Steps</h3>
                <ol className="space-y-4">
                  {[
                    'Subscribe to Plus or Pro plan',
                    'Click "Install Extension" for your browser',
                    'Complete the installation process',
                    'Log in with your SecureCard account',
                    'Start enjoying protected transactions'
                  ].map((step, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <button
                onClick={() => setShowLearnMore(false)}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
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