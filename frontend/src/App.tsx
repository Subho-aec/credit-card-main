import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Pricing } from './components/Pricing';
import { ExtensionPromo } from './components/ExtensionPromo';
import { WebScraper } from './components/WebScraper';
import { TransactionForm } from './components/TransactionForm';
import { TransactionAnalysis } from './components/TransactionAnalysis';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';
import { FormData, FormErrors } from './types';
import { validateForm } from './utils/validation';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState<FormData>({
    cc_num: '',
    amt: '',
    zip: '',
    userCity: '',
    lat: '',
    long: '',
    city_pop: '',
    unix_time: Math.floor(Date.now() / 1000).toString(),
    merchantCity: '',
    merch_lat: '',
    merch_long: ''
  });

  const [riskScore, setRiskScore] = useState<number | null>(null);
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    // Get user's current location when the form is opened
    if (showPopup) {
      getUserLocation();
    }
  }, [showPopup]);

  const getUserLocation = () => {
    setIsLoadingLocation(true);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          
          setFormData(prev => ({
            ...prev,
            lat: latitude.toString(),
            long: longitude.toString(),
            unix_time: Math.floor(Date.now() / 1000).toString()
          }));
          
          // Get city name from coordinates
          fetchCityFromCoordinates(latitude, longitude);
        },
        (error) => {
          console.error("Error getting location:", error);
          setIsLoadingLocation(false);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    } else {
      console.error("Geolocation is not supported by this browser.");
      setIsLoadingLocation(false);
    }
  };

  const fetchCityFromCoordinates = async (latitude: number, longitude: number) => {
    try {
      const response = await fetch(`https://api.openweathermap.org/geo/1.0/reverse?lat=${latitude}&lon=${longitude}&limit=1&appid=7f329f082872caadb9b599a92cd1fc2b`);
      const data = await response.json();
      
      if (data.length > 0) {
        const cityName = data[0].name;
        setFormData(prev => ({
          ...prev,
          userCity: cityName,
          unix_time: Math.floor(Date.now() / 1000).toString()
        }));
        
        // After getting the city name, fetch its population
        fetchCityPopulation(cityName);
      }
    } catch (error) {
      console.error('Error fetching city name:', error);
    } finally {
      setIsLoadingLocation(false);
    }
  };

  const fetchCityPopulation = async (city: string) => {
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
                    text: `Population of ${city} only in digits no other word`,
                  },
                ],
              },
            ],
          }),
        }
      );

      const data = await response.json();
      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        const populationText = data.candidates[0].content.parts[0].text;
        const population = populationText.replace(/\D/g, "");
        setFormData(prev => ({
          ...prev,
          city_pop: population,
          unix_time: Math.floor(Date.now() / 1000).toString()
        }));
      }
    } catch (error) {
      console.error("Error fetching population:", error);
    }
  };

  const fetchGeocode = async (city: string, type: 'user' | 'merchant') => {
    try {
      const response = await fetch(`http://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=7f329f082872caadb9b599a92cd1fc2b`);
      const data = await response.json();
      
      if (data.length > 0) {
        const { lat, lon } = data[0];
        
        if (type === 'user') {
          setFormData(prev => ({
            ...prev,
            lat: lat.toString(),
            long: lon.toString(),
            unix_time: Math.floor(Date.now() / 1000).toString()
          }));
        } else {
          setFormData(prev => ({
            ...prev,
            merch_lat: lat.toString(),
            merch_long: lon.toString(),
            unix_time: Math.floor(Date.now() / 1000).toString()
          }));
        }
      }
    } catch (error) {
      console.error('Error fetching geocode:', error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    setErrors(prev => ({ ...prev, [name]: '' }));

    let updatedValue = value;
    switch (name) {
      case 'cc_num':
        updatedValue = value.replace(/\D/g, '').slice(0, 16);
        break;
      case 'zip':
        updatedValue = value.replace(/\D/g, '').slice(0, 6);
        break;
      case 'amt':
        if (!/^\d*\.?\d*$/.test(value)) return;
        break;
      case 'userCity':
      case 'merchantCity':
        if (!/^[a-zA-Z\s.,'-]*$/.test(value)) return;
        break;
    }

    setFormData(prev => ({
      ...prev,
      [name]: updatedValue,
      unix_time: Math.floor(Date.now() / 1000).toString()
    }));

    if (name === 'userCity' && value.length > 2) {
      fetchGeocode(value, 'user');
      fetchCityPopulation(value);
    }
    if (name === 'merchantCity' && value.length > 2) {
      fetchGeocode(value, 'merchant');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      const importantData = {
        cc_num: formData.cc_num,
        amt: formData.amt,
        zip: formData.zip,
        lat: formData.lat,
        long: formData.long,
        city_pop: formData.city_pop,
        unix_time: formData.unix_time,
        merch_lat: formData.merch_lat,
        merch_long: formData.merch_long
      };

      // Sending data to backend
      try {
        const response = await fetch('http://localhost:5000/predict', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(importantData),
        });

        const result = await response.json();
        if (response.ok) {
          setRiskScore(result.prediction); // Update risk score
          setShowPopup(false);
          setShowAnalysis(true);
        } else {
          console.error(result.error);
        }
      } catch (error) {
        console.error('Error sending data to backend:', error);
      }
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      <Navigation
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        scrollToSection={scrollToSection}
      />

      <main className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <Hero isDarkMode={isDarkMode} setShowPopup={setShowPopup} />
        <WebScraper isDarkMode={isDarkMode} />
        <Features isDarkMode={isDarkMode} />
        <HowItWorks isDarkMode={isDarkMode} />
        <Pricing isDarkMode={isDarkMode} />
        <ExtensionPromo isDarkMode={isDarkMode} />
      </main>

      <TransactionForm
        isDarkMode={isDarkMode}
        showPopup={showPopup}
        setShowPopup={setShowPopup}
        formData={formData}
        errors={errors}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
        isLoadingLocation={isLoadingLocation}
        getUserLocation={getUserLocation}
      />

      <TransactionAnalysis
        isDarkMode={isDarkMode}
        showAnalysis={showAnalysis}
        setShowAnalysis={setShowAnalysis}
        formData={formData}
        riskScore={riskScore}
      />

      <Chatbot isDarkMode={isDarkMode} />

      <Footer isDarkMode={isDarkMode} />
    </div>
  );
}

export default App;