import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ user = null, onLanguageChange = () => {}, adminNotifications = 0 }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const languageRef = useRef(null);
  const userMenuRef = useRef(null);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  ];

  const navigationItems = [
    { label: 'Chat', path: '/main-chat-interface', icon: 'MessageCircle' },
    { label: 'History', path: '/conversation-history', icon: 'History' },
    { label: 'Settings', path: '/user-settings', icon: 'Settings' },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (languageRef?.current && !languageRef?.current?.contains(event?.target)) {
        setIsLanguageOpen(false);
      }
      if (userMenuRef?.current && !userMenuRef?.current?.contains(event?.target)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleLanguageSelect = (languageCode) => {
    setCurrentLanguage(languageCode);
    setIsLanguageOpen(false);
    onLanguageChange(languageCode);
  };

  const handleLogout = () => {
    setIsUserMenuOpen(false);
    navigate('/login');
  };

  const handleAdminAccess = () => {
    setIsUserMenuOpen(false);
    navigate('/admin-dashboard');
  };

  const isActive = (path) => location?.pathname === path;
  const currentLang = languages?.find(lang => lang?.code === currentLanguage);

  // Don't render header on authentication pages
  if (location?.pathname === '/login' || location?.pathname === '/register') {
    return null;
  }

  return (
    <header className="fixed top-0 left-0 right-0 bg-card border-b border-border z-100 shadow-floating">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => handleNavigation('/main-chat-interface')}
              className="flex items-center space-x-3 hover:opacity-80 transition-smooth"
            >
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Bot" size={20} color="white" />
              </div>
              <span className="text-xl font-semibold text-foreground">SmartCampus Chatbot</span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                  isActive(item?.path)
                    ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.label}</span>
              </button>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Language Switcher */}
            <div className="relative" ref={languageRef}>
              <button
                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
              >
                <span className="text-base">{currentLang?.flag}</span>
                <span className="hidden sm:inline">{currentLang?.name}</span>
                <Icon name="ChevronDown" size={14} />
              </button>

              {isLanguageOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-md shadow-floating z-200 animate-fade-in">
                  <div className="py-1">
                    {languages?.map((language) => (
                      <button
                        key={language?.code}
                        onClick={() => handleLanguageSelect(language?.code)}
                        className={`w-full flex items-center space-x-3 px-4 py-2 text-sm hover:bg-muted transition-smooth ${
                          currentLanguage === language?.code
                            ? 'text-primary bg-primary/10' :'text-popover-foreground'
                        }`}
                      >
                        <span className="text-base">{language?.flag}</span>
                        <span>{language?.name}</span>
                        {currentLanguage === language?.code && (
                          <Icon name="Check" size={14} className="ml-auto" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile */}
            {user && (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                >
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <Icon name="User" size={16} color="white" />
                  </div>
                  <span className="hidden sm:inline max-w-24 truncate">
                    {user?.name || 'User'}
                  </span>
                  {adminNotifications > 0 && (
                    <div className="w-2 h-2 bg-error rounded-full animate-pulse-gentle"></div>
                  )}
                  <Icon name="ChevronDown" size={14} />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-md shadow-floating z-200 animate-fade-in">
                    <div className="py-1">
                      <div className="px-4 py-2 border-b border-border">
                        <p className="text-sm font-medium text-popover-foreground truncate">
                          {user?.name || 'User'}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {user?.email || 'user@example.com'}
                        </p>
                      </div>
                      
                      <button
                        onClick={() => handleNavigation('/user-settings')}
                        className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-smooth"
                      >
                        <Icon name="Settings" size={14} />
                        <span>Settings</span>
                      </button>

                      {user?.role === 'admin' && (
                        <button
                          onClick={handleAdminAccess}
                          className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-smooth"
                        >
                          <Icon name="Shield" size={14} />
                          <span>Admin Dashboard</span>
                          {adminNotifications > 0 && (
                            <span className="ml-auto bg-error text-error-foreground text-xs px-2 py-1 rounded-full">
                              {adminNotifications}
                            </span>
                          )}
                        </button>
                      )}

                      <div className="border-t border-border mt-1 pt-1">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-destructive hover:bg-destructive/10 transition-smooth"
                        >
                          <Icon name="LogOut" size={14} />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {/* Mobile menu toggle logic */}}
              >
                <Icon name="Menu" size={20} />
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-100">
        <div className="flex items-center justify-around py-2">
          {navigationItems?.map((item) => (
            <button
              key={item?.path}
              onClick={() => handleNavigation(item?.path)}
              className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-md transition-smooth ${
                isActive(item?.path)
                  ? 'text-primary' :'text-muted-foreground'
              }`}
            >
              <Icon name={item?.icon} size={20} />
              <span className="text-xs font-medium">{item?.label}</span>
            </button>
          ))}
          
          {user?.role === 'admin' && (
            <button
              onClick={handleAdminAccess}
              className="flex flex-col items-center space-y-1 px-3 py-2 rounded-md text-muted-foreground transition-smooth relative"
            >
              <Icon name="Shield" size={20} />
              <span className="text-xs font-medium">Admin</span>
              {adminNotifications > 0 && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-error text-error-foreground text-xs rounded-full flex items-center justify-center">
                  {adminNotifications > 9 ? '9+' : adminNotifications}
                </div>
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;