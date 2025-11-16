import React from 'react';
import { X, MapPin, RefreshCw } from 'lucide-react';
import { FormData, FormErrors } from '../types';

interface TransactionFormProps {
  isDarkMode: boolean;
  showPopup: boolean;
  setShowPopup: (value: boolean) => void;
  formData: FormData;
  errors: FormErrors;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: React.FormEvent) => void;
  isLoadingLocation: boolean;
  getUserLocation: () => void;
}

export const TransactionForm: React.FC<TransactionFormProps> = ({
  isDarkMode,
  showPopup,
  setShowPopup,
  formData,
  errors,
  handleInputChange,
  handleSubmit,
  isLoadingLocation,
  getUserLocation
}) => {
  if (!showPopup) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className={`relative w-full max-w-md p-4 sm:p-6 rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto ${
        isDarkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <button
          onClick={() => setShowPopup(false)}
          className="absolute top-4 right-4 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        
        <h2 className="text-xl sm:text-2xl font-bold mb-6">Analyze Transaction</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Credit Card Number */}
          <div>
            <label className="block text-sm font-medium mb-1">Credit Card Number</label>
            <input
              type="text"
              name="cc_num"
              value={formData.cc_num}
              onChange={handleInputChange}
              placeholder="Enter 16-digit card number"
              className={`w-full px-4 py-2 rounded-lg border ${
                isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
              } focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.cc_num ? 'border-red-500' : ''
              }`}
            />
            {errors.cc_num && (
              <p className="mt-1 text-sm text-red-500">{errors.cc_num}</p>
            )}
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium mb-1">Amount</label>
            <input
              type="text"
              name="amt"
              value={formData.amt}
              onChange={handleInputChange}
              placeholder="Enter amount"
              className={`w-full px-4 py-2 rounded-lg border ${
                isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
              } focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.amt ? 'border-red-500' : ''
              }`}
            />
            {errors.amt && (
              <p className="mt-1 text-sm text-red-500">{errors.amt}</p>
            )}
          </div>

          {/* ZIP Code */}
          <div>
            <label className="block text-sm font-medium mb-1">ZIP Code</label>
            <input
              type="text"
              name="zip"
              value={formData.zip}
              onChange={handleInputChange}
              placeholder="Enter 6-digit ZIP code"
              className={`w-full px-4 py-2 rounded-lg border ${
                isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
              } focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.zip ? 'border-red-500' : ''
              }`}
            />
            {errors.zip && (
              <p className="mt-1 text-sm text-red-500">{errors.zip}</p>
            )}
          </div>

          {/* User City */}
          <div>
            <label className="block text-sm font-medium mb-1">User City Name</label>
            <div className="relative">
              <input
                type="text"
                name="userCity"
                value={formData.userCity}
                onChange={handleInputChange}
                placeholder={isLoadingLocation ? "Getting your location..." : "Enter user city"}
                className={`w-full px-4 py-2 pr-10 rounded-lg border ${
                  isDarkMode 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                } focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.userCity ? 'border-red-500' : ''
                }`}
                disabled={isLoadingLocation}
              />
              <button 
                type="button"
                onClick={getUserLocation}
                disabled={isLoadingLocation}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                title="Get current location"
              >
                {isLoadingLocation ? (
                  <RefreshCw className="w-5 h-5 animate-spin" />
                ) : (
                  <MapPin className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.userCity && (
              <p className="mt-1 text-sm text-red-500">{errors.userCity}</p>
            )}
          </div>

          {/* City Population */}
          <div>
            <label className="block text-sm font-medium mb-1">City Population</label>
            <input
              type="text"
              value={formData.city_pop}
              readOnly
              className={`w-full px-4 py-2 rounded-lg border ${
                isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-gray-100 border-gray-300 text-gray-900'
              }`}
            />
          </div>

          {/* User Coordinates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">User Latitude</label>
              <input
                type="text"
                name="lat"
                value={formData.lat}
                readOnly
                className={`w-full px-4 py-2 rounded-lg border ${
                  isDarkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-gray-100 border-gray-300 text-gray-900'
                }`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">User Longitude</label>
              <input
                type="text"
                name="long"
                value={formData.long}
                readOnly
                className={`w-full px-4 py-2 rounded-lg border ${
                  isDarkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-gray-100 border-gray-300 text-gray-900'
                }`}
              />
            </div>
          </div>

          {/* Merchant City */}
          <div>
            <label className="block text-sm font-medium mb-1">Merchant City Name</label>
            <input
              type="text"
              name="merchantCity"
              value={formData.merchantCity}
              onChange={handleInputChange}
              placeholder="Enter merchant city"
              className={`w-full px-4 py-2 rounded-lg border ${
                isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
              } focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.merchantCity ? 'border-red-500' : ''
              }`}
            />
            {errors.merchantCity && (
              <p className="mt-1 text-sm text-red-500">{errors.merchantCity}</p>
            )}
          </div>

          {/* Merchant Coordinates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Merchant Latitude</label>
              <input
                type="text"
                name="merch_lat"
                value={formData.merch_lat}
                readOnly
                className={`w-full px-4 py-2 rounded-lg border ${
                  isDarkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-gray-100 border-gray-300 text-gray-900'
                }`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Merchant Longitude</label>
              <input
                type="text"
                name="merch_long"
                value={formData.merch_long}
                readOnly
                className={`w-full px-4 py-2 rounded-lg border ${
                  isDarkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-gray-100 border-gray-300 text-gray-900'
                }`}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 transform hover:scale-[1.02] transition-all duration-300"
          >
            Analyze Transaction
          </button>
        </form>
      </div>
    </div>
  );
};