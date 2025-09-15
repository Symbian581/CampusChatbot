import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import LanguageSettings from './components/LanguageSettings';
import NotificationSettings from './components/NotificationSettings';
import PrivacySettings from './components/PrivacySettings';
import DisplaySettings from './components/DisplaySettings';
import AccountSettings from './components/AccountSettings';
import ExportSettings from './components/ExportSettings';
import AccessibilitySettings from './components/AccessibilitySettings';

const UserSettings = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('language');
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [user, setUser] = useState(null);

  const settingSections = [
    {
      id: 'language',
      label: 'Language',
      icon: 'Globe',
      description: 'Language and translation preferences'
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: 'Bell',
      description: 'Email, browser, and alert settings'
    },
    {
      id: 'privacy',
      label: 'Privacy & Data',
      icon: 'Shield',
      description: 'Data retention and sharing controls'
    },
    {
      id: 'display',
      label: 'Display',
      icon: 'Palette',
      description: 'Theme, font size, and appearance'
    },
    {
      id: 'account',
      label: 'Account',
      icon: 'User',
      description: 'Password, email, and security settings'
    },
    {
      id: 'export',
      label: 'Export Data',
      icon: 'Download',
      description: 'Download your conversation history'
    },
    {
      id: 'accessibility',
      label: 'Accessibility',
      icon: 'Accessibility',
      description: 'Screen reader and navigation options'
    }
  ];

  const handleLanguageChange = (languageCode) => {
    setCurrentLanguage(languageCode);
    localStorage.setItem('currentLanguage', languageCode);
  };

  const handleBackToChat = () => {
    if (hasUnsavedChanges) {
      if (window.confirm('You have unsaved changes. Are you sure you want to leave?')) {
        navigate('/main-chat-interface');
      }
    } else {
      navigate('/main-chat-interface');
    }
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'language':
        return (
          <LanguageSettings
            currentLanguage={currentLanguage}
            onLanguageChange={handleLanguageChange}
          />
        );
      case 'notifications':
        return <NotificationSettings />;
      case 'privacy':
        return <PrivacySettings />;
      case 'display':
        return <DisplaySettings />;
      case 'account':
        return <AccountSettings />;
      case 'export':
        return <ExportSettings />;
      case 'accessibility':
        return <AccessibilitySettings />;
      default:
        return <LanguageSettings currentLanguage={currentLanguage} onLanguageChange={handleLanguageChange} />;
    }
  };

  useEffect(() => {
    // Load user data and preferences
    const savedLanguage = localStorage.getItem('currentLanguage') || 'en';
    setCurrentLanguage(savedLanguage);

    const userData = localStorage.getItem('currentUser');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      // Mock user data
      setUser({
        id: 'user_001',
        name: 'Alex Johnson',
        email: 'alex.johnson@university.edu',
        role: 'student',
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
      });
    }

    // Check for unsaved changes periodically
    const checkUnsavedChanges = () => {
      const hasChanges = sessionStorage.getItem('hasUnsavedChanges') === 'true';
      setHasUnsavedChanges(hasChanges);
    };

    const interval = setInterval(checkUnsavedChanges, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header 
        user={user}
        onLanguageChange={handleLanguageChange}
      />
      <div className="pt-16 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header Section */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleBackToChat}
                className="flex-shrink-0"
              >
                <Icon name="ArrowLeft" size={20} />
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Settings</h1>
                <p className="text-muted-foreground">Customize your CampusBot experience</p>
              </div>
            </div>

            {hasUnsavedChanges && (
              <div className="bg-warning/10 border border-warning/20 rounded-lg p-4 flex items-center space-x-3">
                <Icon name="AlertTriangle" size={20} className="text-warning" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-warning">Unsaved Changes</p>
                  <p className="text-sm text-muted-foreground">You have unsaved changes in your settings.</p>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Settings Navigation */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-lg p-4 sticky top-24">
                <h2 className="text-lg font-semibold text-foreground mb-4">Settings</h2>
                <nav className="space-y-2">
                  {settingSections?.map((section) => (
                    <button
                      key={section?.id}
                      onClick={() => setActiveSection(section?.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left transition-smooth ${
                        activeSection === section?.id
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }`}
                    >
                      <Icon 
                        name={section?.icon} 
                        size={18} 
                        className={activeSection === section?.id ? 'text-primary-foreground' : ''} 
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{section?.label}</p>
                        <p className={`text-xs truncate ${
                          activeSection === section?.id 
                            ? 'text-primary-foreground/80' 
                            : 'text-muted-foreground'
                        }`}>
                          {section?.description}
                        </p>
                      </div>
                    </button>
                  ))}
                </nav>

                {/* Quick Actions */}
                <div className="mt-6 pt-4 border-t border-border">
                  <h3 className="text-sm font-medium text-foreground mb-3">Quick Actions</h3>
                  <div className="space-y-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate('/conversation-history')}
                      iconName="History"
                      iconPosition="left"
                      className="w-full justify-start"
                    >
                      View History
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleBackToChat}
                      iconName="MessageCircle"
                      iconPosition="left"
                      className="w-full justify-start"
                    >
                      Back to Chat
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Settings Content */}
            <div className="lg:col-span-3">
              <div className="space-y-6">
                {renderActiveSection()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserSettings;