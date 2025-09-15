import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import RegistrationForm from './components/RegistrationForm';
import ComplianceInfo from './components/ComplianceInfo';
import AlternativeOptions from './components/AlternativeOptions';
import Icon from '../../components/AppIcon';
import Image from '../../components/AppImage';

const Register = () => {
  const navigate = useNavigate();
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    // Check for saved language preference
    const savedLanguage = localStorage.getItem('preferredLanguage');
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    } else {
      // Detect browser language
      const browserLanguage = navigator.language?.split('-')?.[0];
      const supportedLanguages = ['en', 'es', 'fr', 'de', 'zh', 'ar'];
      if (supportedLanguages?.includes(browserLanguage)) {
        setCurrentLanguage(browserLanguage);
      }
    }
  }, []);

  const handleLanguageChange = (languageCode) => {
    setCurrentLanguage(languageCode);
    localStorage.setItem('preferredLanguage', languageCode);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        currentLanguage={currentLanguage}
        onLanguageChange={handleLanguageChange}
      />
      <div className="pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* Left Column - Branding & Info */}
            <div className="space-y-8">
              {/* University Branding */}
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start space-x-4 mb-6">
                  <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center shadow-floating">
                    <Icon name="GraduationCap" size={32} color="white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-foreground">CampusBot</h1>
                    <p className="text-muted-foreground">University Support Assistant</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h2 className="text-2xl font-semibold text-foreground">
                    Join Your Campus Community
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Create your account to access personalized support, save your conversation history, 
                    and connect with campus services in your preferred language.
                  </p>
                </div>
              </div>

              {/* Campus Image */}
              <div className="hidden lg:block">
                <div className="relative overflow-hidden rounded-xl shadow-floating">
                  <Image
                    src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="University campus with students walking"
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
              </div>

              {/* Features Highlight */}
              <div className="hidden lg:block space-y-6">
                <h3 className="text-xl font-semibold text-foreground">Why Create an Account?</h3>
                
                <div className="grid grid-cols-1 gap-4">
                  {[
                    {
                      icon: 'MessageSquare',
                      title: 'Personalized Support',
                      description: 'Get tailored responses based on your student profile and academic needs'
                    },
                    {
                      icon: 'Clock',
                      title: '24/7 Availability',
                      description: 'Access campus information and support anytime, anywhere on any device'
                    },
                    {
                      icon: 'Globe',
                      title: 'Multi-Language Support',
                      description: 'Chat in your preferred language with automatic translation capabilities'
                    },
                    {
                      icon: 'Users',
                      title: 'Human Escalation',
                      description: 'Connect with real campus staff when you need specialized assistance'
                    }
                  ]?.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-card rounded-lg border border-border">
                      <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon name={feature?.icon} size={20} className="text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-foreground">{feature?.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{feature?.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Compliance Information */}
              <ComplianceInfo />
            </div>

            {/* Right Column - Registration Form */}
            <div className="space-y-8">
              <div className="bg-card border border-border rounded-xl shadow-floating p-8">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-foreground mb-2">Create Your Account</h2>
                  <p className="text-muted-foreground">
                    Fill in your details to get started with personalized campus support
                  </p>
                </div>

                <RegistrationForm 
                  currentLanguage={currentLanguage}
                  onLanguageChange={handleLanguageChange}
                />
              </div>

              {/* Alternative Options */}
              <AlternativeOptions />

              {/* Trust Signals */}
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <Icon name="Shield" size={16} className="text-success" />
                    <span className="text-xs text-muted-foreground">SSL Secured</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Lock" size={16} className="text-success" />
                    <span className="text-xs text-muted-foreground">FERPA Compliant</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Eye" size={16} className="text-success" />
                    <span className="text-xs text-muted-foreground">Privacy Protected</span>
                  </div>
                </div>
                
                <p className="text-xs text-muted-foreground">
                  © {new Date()?.getFullYear()} CampusBot. All rights reserved. 
                  Your data is protected and never shared without consent.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;