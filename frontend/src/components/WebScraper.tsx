import React, { useState } from 'react';
import { Globe, Search, AlertTriangle, CheckCircle, Shield, XCircle } from 'lucide-react';

interface WebScraperProps {
  isDarkMode: boolean;
}

interface SecurityAnalysis {
  legitimacy: {
    status: string;
    details: string;
  };
  security: string[];
  risks: string[];
  transactionSafety: {
    safe: boolean;
    recommendation: string;
  };
}

export const WebScraper: React.FC<WebScraperProps> = ({ isDarkMode }) => {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SecurityAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const parseAnalysisResponse = (text: string): SecurityAnalysis => {
    try {
      // Default structure
      const analysis: SecurityAnalysis = {
        legitimacy: {
          status: 'Unknown',
          details: ''
        },
        security: [],
        risks: [],
        transactionSafety: {
          safe: false,
          recommendation: ''
        }
      };

      // Split response into sections
      const sections = text.split('\n').filter(line => line.trim());

      sections.forEach(section => {
        if (section.toLowerCase().includes('legitimacy')) {
          analysis.legitimacy.status = section.includes('legitimate') ? 'Legitimate' : 'Suspicious';
          analysis.legitimacy.details = section;
        } else if (section.toLowerCase().includes('security feature')) {
          analysis.security.push(section.replace(/^[0-9]+\.\s*/, '').trim());
        } else if (section.toLowerCase().includes('risk')) {
          analysis.risks.push(section.replace(/^[0-9]+\.\s*/, '').trim());
        } else if (section.toLowerCase().includes('transaction') || section.toLowerCase().includes('safe')) {
          analysis.transactionSafety.safe = section.toLowerCase().includes('safe');
          analysis.transactionSafety.recommendation = section;
        }
      });

      return analysis;
    } catch (err) {
      console.error('Error parsing analysis:', err);
      throw new Error('Failed to parse security analysis');
    }
  };

  const analyzeWebsite = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyBVEFqvPgkR2iht2C4OoEl51tLCnnoOE44",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Analyze this website: ${url}
                    Format the response exactly as follows:
                    Legitimacy: [State if the website appears legitimate or illlegitimate and why]`,
                  },
                ],
              },
            ],
            generationConfig: {
              temperature: 0.3,
              topK: 40,
              topP: 0.8,
              maxOutputTokens: 1024,
            },
          }),
        }
      );

      const data = await response.json();
      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        const parsedResult = parseAnalysisResponse(data.candidates[0].content.parts[0].text);
        setResult(parsedResult);
      } else {
        throw new Error('Invalid response format');
      }
    } catch {
      setError('Failed to analyze website. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getResultBackgroundColor = () => {
    if (!result) return '';
    
    if (isDarkMode) {
      return result.legitimacy.status === 'Legitimate' 
        ? 'bg-red-900/50' 
        : 'bg-green-900/50';
    }
    
    return result.legitimacy.status === 'Legitimate'
      ? 'bg-red-100'
      : 'bg-green-100';
  };

  return (
    <section className="py-16 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-blue-600/10 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full filter blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Website Security
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Scanner</span>
          </h2>
          <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Check any website's security profile before making transactions
          </p>
        </div>

        <div className={`max-w-2xl mx-auto rounded-2xl p-8 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-xl`}>
          <form onSubmit={analyzeWebsite} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Website URL</label>
              <div className="relative">
                <Globe className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Enter website URL (e.g., https://example.com)"
                  className={`w-full pl-12 pr-4 py-3 rounded-lg border ${
                    isDarkMode
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-4 rounded-lg font-medium flex items-center justify-center space-x-2 ${
                isLoading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90'
              } transition-all duration-300`}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  <span>Analyze Website</span>
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="mt-6 p-4 rounded-lg bg-red-100 border border-red-200 text-red-700 flex items-start space-x-2">
              <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          {result && (
            <div className={`mt-6 p-6 rounded-xl transition-colors duration-300 ${getResultBackgroundColor()}`}>
              <div className="flex items-center space-x-2 mb-6">
                <Shield className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-semibold">Security Analysis Report</h3>
              </div>

              {/* Legitimacy Status */}
              <div className="mb-6">
                <div className="flex items-center space-x-2 mb-2">
                  {result.legitimacy.status === 'Legitimate' ? (
                    <XCircle className="w-5 h-5 text-red-600" />
                    
                  ) : (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                  )}
                  <h4 className="font-medium">Website Legitimacy</h4>
                </div>
                <p className={`ml-7 ${
                  isDarkMode 
                    ? result.legitimacy.status === 'Legitimate' ? 'text-green-100' :  'text-red-100' 
                    : result.legitimacy.status === 'Legitimate' ? 'text-red-800' : 'text-green-800'  
                }`}>
                  {result.legitimacy.details}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};