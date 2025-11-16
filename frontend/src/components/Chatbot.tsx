import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, MinusCircle } from 'lucide-react';

interface Message {
  text: string;
  isBot: boolean;
  timestamp: Date;
}

interface ChatbotProps {
  isDarkMode: boolean;
}

export const Chatbot: React.FC<ChatbotProps> = ({ isDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hi! I'm your fraud protection assistant. How can I help you today?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const validateQuery = (query: string): boolean => {
    const fraudKeywords = [
      'fraud', 'security', 'transaction', 'credit card', 'payment', 'stolen', 'suspicious',
      'charge', 'unauthorized', 'protection', 'secure', 'safety', 'theft', 'scam'
    ];

    return fraudKeywords.some(keyword => 
      query.toLowerCase().includes(keyword.toLowerCase())
    );
  };

  const formatResponse = (text: string): string => {
    // Remove any existing markdown-style formatting
    let cleanText = text.replace(/[*_~]/g, '');
    
    // Split into sentences and create bullet points
    const sentences = cleanText.split(/[.!?]/).filter(s => s.trim().length > 0);
    
    // Format as bullet points, max 3 points
    return sentences.slice(0, 3)
      .map(s => `• ${s.trim()}`)
      .join('\n');
  };

  const handleSend = async () => {
    if (!message.trim()) return;

    if (!validateQuery(message)) {
      setMessages(prev => [...prev, 
        { text: message, isBot: false, timestamp: new Date() },
        { 
          text: "I can only help with credit card fraud and security questions. Please ask about these topics.", 
          isBot: true, 
          timestamp: new Date() 
        }
      ]);
      setMessage('');
      return;
    }

    const userMessage = message;
    setMessage('');
    setMessages(prev => [...prev, { text: userMessage, isBot: false, timestamp: new Date() }]);
    setIsLoading(true);

    try {
      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyB1xEQDx8TkWRneO3maomPtK30EK91mlMk",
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
                    text: `You are a concise credit card security assistant. Answer the following question in 3 bullet points or less: ${userMessage}. Focus only on credit card security and fraud prevention.`,
                  },
                ],
              },
            ],
          }),
        }
      );

      const data = await response.json();
      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        const botResponse = formatResponse(data.candidates[0].content.parts[0].text);
        setMessages(prev => [...prev, { text: botResponse, isBot: true, timestamp: new Date() }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { 
        text: "Sorry, I'm having trouble connecting. Please try again later.", 
        isBot: true, 
        timestamp: new Date() 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-4 right-4 p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 z-50 ${
          isDarkMode ? 'bg-blue-600 text-white' : 'bg-white text-blue-600'
        }`}
      >
        <MessageSquare className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div
      className={`fixed bottom-4 right-4 w-80 sm:w-96 shadow-xl rounded-lg overflow-hidden transition-all duration-300 z-50 ${
        isDarkMode ? 'bg-gray-800' : 'bg-white'
      } ${isMinimized ? 'h-14' : 'h-[32rem]'}`}
    >
      {/* Header */}
      <div className={`p-4 ${isDarkMode ? 'bg-gray-700' : 'bg-blue-600'} text-white flex justify-between items-center`}>
        <div className="flex items-center space-x-2">
          <MessageSquare className="w-5 h-5" />
          <span className="font-medium">Fraud Protection Assistant</span>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="hover:opacity-80 transition-opacity"
          >
            <MinusCircle className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="hover:opacity-80 transition-opacity"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div
            ref={chatContainerRef}
            className="h-[calc(32rem-8rem)] overflow-y-auto p-4 space-y-4"
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg whitespace-pre-line ${
                    msg.isBot
                      ? isDarkMode
                        ? 'bg-gray-700 text-white'
                        : 'bg-gray-100 text-gray-800'
                      : 'bg-blue-600 text-white'
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                  <p className="text-xs mt-1 opacity-60">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className={`max-w-[80%] p-3 rounded-lg ${
                  isDarkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-800'
                }`}>
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '0s' }} />
                    <div className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <div className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className={`p-4 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className="flex space-x-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about fraud protection..."
                className={`flex-1 p-2 rounded-lg border ${
                  isDarkMode
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
              <button
                onClick={handleSend}
                disabled={isLoading}
                className={`p-2 rounded-lg ${
                  isDarkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-600 hover:bg-blue-700'
                } text-white transition-colors disabled:opacity-50`}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};