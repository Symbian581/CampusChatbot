import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const LanguageSettings = ({ currentLanguage, onLanguageChange }) => {
  const [selectedLanguage, setSelectedLanguage] = useState(currentLanguage || 'en');
  const [autoDetect, setAutoDetect] = useState(false);
  const [translationEnabled, setTranslationEnabled] = useState(true);

  const languageOptions = [
    { value: 'en', label: 'English', description: 'English (United States)' },
    { value: 'es', label: 'Español', description: 'Spanish (Spain)' },
    { value: 'fr', label: 'Français', description: 'French (France)' },
    { value: 'de', label: 'Deutsch', description: 'German (Germany)' },
    { value: 'zh', label: '中文', description: 'Chinese (Simplified)' },
    { value: 'ar', label: 'العربية', description: 'Arabic (Saudi Arabia)' },
    { value: 'pt', label: 'Português', description: 'Portuguese (Brazil)' },
    { value: 'ru', label: 'Русский', description: 'Russian (Russia)' },
    { value: 'ja', label: '日本語', description: 'Japanese (Japan)' },
    { value: 'ko', label: '한국어', description: 'Korean (South Korea)' }
  ];

  const handleLanguageChange = (value) => {
    setSelectedLanguage(value);
    onLanguageChange(value);
    localStorage.setItem('preferredLanguage', value);
  };

  const handleSaveSettings = () => {
    localStorage.setItem('autoDetectLanguage', autoDetect?.toString());
    localStorage.setItem('translationEnabled', translationEnabled?.toString());
  };

  useEffect(() => {
    const savedAutoDetect = localStorage.getItem('autoDetectLanguage') === 'true';
    const savedTranslation = localStorage.getItem('translationEnabled') !== 'false';
    setAutoDetect(savedAutoDetect);
    setTranslationEnabled(savedTranslation);
  }, []);

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Globe" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Language Preferences</h3>
          <p className="text-sm text-muted-foreground">Customize your language and translation settings</p>
        </div>
      </div>
      <div className="space-y-6">
        <div>
          <Select
            label="Default Language"
            description="Choose your preferred language for the interface"
            options={languageOptions}
            value={selectedLanguage}
            onChange={handleLanguageChange}
            searchable
            className="mb-4"
          />
        </div>

        <div className="space-y-4">
          <Checkbox
            label="Auto-detect language"
            description="Automatically detect and switch to the language you're typing in"
            checked={autoDetect}
            onChange={(e) => setAutoDetect(e?.target?.checked)}
          />

          <Checkbox
            label="Enable real-time translation"
            description="Translate messages from other languages automatically"
            checked={translationEnabled}
            onChange={(e) => setTranslationEnabled(e?.target?.checked)}
          />
        </div>

        <div className="pt-4 border-t border-border">
          <Button
            variant="default"
            onClick={handleSaveSettings}
            iconName="Save"
            iconPosition="left"
            className="w-full sm:w-auto"
          >
            Save Language Settings
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LanguageSettings;