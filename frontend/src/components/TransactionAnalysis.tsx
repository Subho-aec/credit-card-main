import React from 'react';
import { X, DollarSign, MapPin, CreditCard, CheckCircle, AlertTriangle, ShieldAlert } from 'lucide-react';
import { FormData } from '../types';

interface TransactionAnalysisProps {
  isDarkMode: boolean;
  showAnalysis: boolean;
  setShowAnalysis: (value: boolean) => void;
  formData: FormData;
  riskScore: number | null;
}

export const TransactionAnalysis: React.FC<TransactionAnalysisProps> = ({
  isDarkMode,
  showAnalysis,
  setShowAnalysis,
  formData,
  riskScore
}) => {
  if (!showAnalysis) return null;

  const fraudStatus = riskScore === 1 ? "Fraudulent Transaction" : "No Fraud Detected";
  const fraudColor = riskScore === 1 ? "text-red-600" : "text-green-600";
  const fraudIcon = riskScore === 1 ? (
    <ShieldAlert className="w-6 h-6 text-red-600" />
  ) : (
    <CheckCircle className="w-6 h-6 text-green-600" />
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-2">
      <div className={`relative w-full max-w-4xl p-4 rounded-2xl shadow-xl max-h-[80vh] overflow-y-auto ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <button
          onClick={() => setShowAnalysis(false)}
          className="absolute top-4 right-4 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-4">
          {/* Header with Risk Score */}
          <div className="text-center">
            <h2 className="text-xl font-bold mb-2">Transaction Risk Analysis</h2>
            <div className="flex items-center justify-center space-x-2">
              {fraudIcon}
              <span className={`text-2xl font-bold ${fraudColor}`}>
                {fraudStatus}
              </span>
            </div>
          </div>

          {/* Transaction Details Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[ 
              { icon: <DollarSign className="w-4 h-4 text-blue-500" />, label: "Amount", value: `$${formData.amt}` },
              { icon: <MapPin className="w-4 h-4 text-purple-500" />, label: "Location", value: formData.userCity },
              { icon: <CreditCard className="w-4 h-4 text-yellow-500" />, label: "Card", value: formData.cc_num },
              { icon: <MapPin className="w-4 h-4 text-green-500" />, label: "Merchant", value: formData.merchantCity },
            ].map((item, index) => (
              <div key={index} className={`p-3 rounded-md text-sm ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-1">
                  {item.icon}
                  <span className="opacity-70">{item.label}</span>
                </div>
                <p className="font-semibold">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Risk Factors */}
          <div className={`p-3 rounded-md ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h3 className="text-sm font-semibold mb-2">Risk Analysis Factors</h3>
            <div className="space-y-2">
              {[  
                { factor: "Location Match", status: "Safe", details: "Transaction location matches usual pattern" },
                { factor: "Amount Range", status: "Warning", details: "Amount is higher than usual for this merchant type" },
                { factor: "Distance Check", status: "Safe", details: "Distance between user and merchant is within normal range" }
              ].map((factor, index) => (
                <div key={index} className="flex items-start space-x-2 text-sm">
                  {factor.status === 'Safe' ? (
                    <CheckCircle className="w-4 h-4 text-green-500 mt-1" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-yellow-500 mt-1" />
                  )}
                  <div>
                    <p className="font-medium">{factor.factor}</p>
                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {factor.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <div className="flex">
            <button
              onClick={() => setShowAnalysis(false)}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-md text-sm hover:opacity-90 transition-opacity"
            >
              Close Analysis
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
