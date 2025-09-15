import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UniversityBranding from './components/UniversityBranding';
import LoginForm from './components/LoginForm';
import LanguageSelector from './components/LanguageSelector';
import TrustSignals from './components/TrustSignals';
import DemoCredentials from './components/DemoCredentials';

const Login = () => {
  const navigate = useNavigate();
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    // Check if user is already logged in
    const user = localStorage.getItem('user');
    if (user) {
      navigate('/main-chat-interface');
    }

    // Load saved language preference
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }
  }, [navigate]);

  const handleLanguageChange = (languageCode) => {
    setCurrentLanguage(languageCode);
    localStorage.setItem('selectedLanguage', languageCode);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header with Language Selector */}
      <div className="w-full p-4 flex justify-end">
        <LanguageSelector 
          currentLanguage={currentLanguage}
          onLanguageChange={handleLanguageChange}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          {/* University Branding */}
          <UniversityBranding />

          {/* Login Form */}
          <div className="bg-card border border-border rounded-xl shadow-floating p-6">
            <LoginForm 
              onLanguageChange={handleLanguageChange}
              currentLanguage={currentLanguage}
            />
            
            {/* Demo Credentials */}
            <DemoCredentials />
          </div>

          {/* Trust Signals */}
          <TrustSignals />
        </div>
      </div>

      {/* Background Pattern */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
      </div>
    </div>
  );
};

export default Login;