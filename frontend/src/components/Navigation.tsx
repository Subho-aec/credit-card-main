import React from 'react';
import { Shield, Sun, Moon, Menu, X, LogIn, UserPlus } from 'lucide-react';

interface NavigationProps {
  isDarkMode: boolean;
  setIsDarkMode: (value: boolean) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (value: boolean) => void;
  scrollToSection: (sectionId: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  isDarkMode,
  setIsDarkMode,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  scrollToSection
}) => {
  return (
    <nav className={`sticky top-0 z-50 backdrop-blur-lg bg-opacity-80 ${isDarkMode ? 'bg-gray-900/80' : 'bg-white/80'}`}>
      <div className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-xl">
              <Shield className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
            </div>
            <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              SecureCard
            </span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {[
                { label: 'Features', id: 'features' },
                { label: 'How it Works', id: 'how-it-works' },
                { label: 'Pricing', id: 'pricing' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative group ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} hover:text-blue-600 transition-colors`}
                >
                  {item.label}
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
                </button>
              ))}
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all hover:text-blue-600">
                <LogIn className="w-4 h-4" />
                <span>Login</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 rounded-lg font-medium bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90 transition-opacity">
                <UserPlus className="w-4 h-4" />
                <span>Sign Up</span>
              </button>
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-2 rounded-full transition-colors duration-300 ${
                  isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-full transition-colors duration-300 ${
                isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className={`md:hidden absolute left-0 right-0 shadow-lg z-50 ${
          isDarkMode ? 'bg-gray-900' : 'bg-white'
        }`}>
          <div className="container mx-auto px-4 py-4 space-y-4">
            <div className="flex flex-col space-y-4">
              {['features', 'how-it-works', 'pricing'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`py-2 text-left hover:text-blue-600 transition-colors capitalize ${
                    isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-50'
                  } rounded-lg px-3`}
                >
                  {section.replace(/-/g, ' ')}
                </button>
              ))}
            </div>
            <div className="pt-4 space-y-3 border-t border-gray-200 dark:border-gray-700">
              <button className="flex items-center space-x-2 w-full px-3 py-2 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <LogIn className="w-4 h-4" />
                <span>Login</span>
              </button>
              <button className="flex items-center space-x-2 w-full px-3 py-2 rounded-lg font-medium bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90 transition-opacity">
                <UserPlus className="w-4 h-4" />
                <span>Sign Up</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};