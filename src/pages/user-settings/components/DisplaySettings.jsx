import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const DisplaySettings = () => {
  const [theme, setTheme] = useState('light');
  const [fontSize, setFontSize] = useState('medium');
  const [timezone, setTimezone] = useState('America/New_York');
  const [compactMode, setCompactMode] = useState(false);
  const [showTimestamps, setShowTimestamps] = useState(true);
  const [showAvatars, setShowAvatars] = useState(true);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);

  const themeOptions = [
    { value: 'light', label: 'Light', description: 'Light theme with bright colors' },
    { value: 'dark', label: 'Dark', description: 'Dark theme for low-light environments' },
    { value: 'auto', label: 'Auto', description: 'Follow system preference' }
  ];

  const fontSizeOptions = [
    { value: 'small', label: 'Small', description: '14px - Compact text size' },
    { value: 'medium', label: 'Medium', description: '16px - Standard text size' },
    { value: 'large', label: 'Large', description: '18px - Larger text for better readability' },
    { value: 'extra-large', label: 'Extra Large', description: '20px - Maximum text size' }
  ];

  const timezoneOptions = [
    { value: 'America/New_York', label: 'Eastern Time (ET)', description: 'UTC-5/-4' },
    { value: 'America/Chicago', label: 'Central Time (CT)', description: 'UTC-6/-5' },
    { value: 'America/Denver', label: 'Mountain Time (MT)', description: 'UTC-7/-6' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)', description: 'UTC-8/-7' },
    { value: 'Europe/London', label: 'Greenwich Mean Time (GMT)', description: 'UTC+0/+1' },
    { value: 'Europe/Paris', label: 'Central European Time (CET)', description: 'UTC+1/+2' },
    { value: 'Asia/Tokyo', label: 'Japan Standard Time (JST)', description: 'UTC+9' },
    { value: 'Asia/Shanghai', label: 'China Standard Time (CST)', description: 'UTC+8' },
    { value: 'Australia/Sydney', label: 'Australian Eastern Time (AET)', description: 'UTC+10/+11' }
  ];

  const handleSaveSettings = () => {
    const settings = {
      theme,
      fontSize,
      timezone,
      compactMode,
      showTimestamps,
      showAvatars,
      animationsEnabled
    };
    localStorage.setItem('displaySettings', JSON.stringify(settings));
    
    // Apply theme immediately
    document.documentElement?.setAttribute('data-theme', theme);
    document.documentElement.style.fontSize = getFontSizeValue(fontSize);
  };

  const getFontSizeValue = (size) => {
    const sizes = {
      'small': '14px',
      'medium': '16px',
      'large': '18px',
      'extra-large': '20px'
    };
    return sizes?.[size] || '16px';
  };

  const previewMessage = {
    sender: 'CampusBot',
    content: 'This is a preview of how your messages will appear with the current display settings.',
    timestamp: new Date()
  };

  useEffect(() => {
    const savedSettings = localStorage.getItem('displaySettings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      setTheme(settings?.theme ?? 'light');
      setFontSize(settings?.fontSize ?? 'medium');
      setTimezone(settings?.timezone ?? 'America/New_York');
      setCompactMode(settings?.compactMode ?? false);
      setShowTimestamps(settings?.showTimestamps ?? true);
      setShowAvatars(settings?.showAvatars ?? true);
      setAnimationsEnabled(settings?.animationsEnabled ?? true);
    }
  }, []);

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
          <Icon name="Palette" size={20} className="text-secondary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Display Settings</h3>
          <p className="text-sm text-muted-foreground">Customize the appearance and layout</p>
        </div>
      </div>
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Select
              label="Theme"
              description="Choose your preferred color scheme"
              options={themeOptions}
              value={theme}
              onChange={setTheme}
              className="mb-4"
            />
          </div>

          <div>
            <Select
              label="Font Size"
              description="Adjust text size for better readability"
              options={fontSizeOptions}
              value={fontSize}
              onChange={setFontSize}
              className="mb-4"
            />
          </div>
        </div>

        <div>
          <Select
            label="Timezone"
            description="Set your timezone for accurate message timestamps"
            options={timezoneOptions}
            value={timezone}
            onChange={setTimezone}
            searchable
            className="mb-4"
          />
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-medium text-foreground">Interface Options</h4>
          
          <Checkbox
            label="Compact mode"
            description="Reduce spacing between messages for a denser layout"
            checked={compactMode}
            onChange={(e) => setCompactMode(e?.target?.checked)}
          />

          <Checkbox
            label="Show timestamps"
            description="Display the time when each message was sent"
            checked={showTimestamps}
            onChange={(e) => setShowTimestamps(e?.target?.checked)}
          />

          <Checkbox
            label="Show avatars"
            description="Display profile pictures next to messages"
            checked={showAvatars}
            onChange={(e) => setShowAvatars(e?.target?.checked)}
          />

          <Checkbox
            label="Enable animations"
            description="Show smooth transitions and animations"
            checked={animationsEnabled}
            onChange={(e) => setAnimationsEnabled(e?.target?.checked)}
          />
        </div>

        <div className="bg-muted/50 rounded-lg p-4">
          <h4 className="text-sm font-medium text-foreground mb-3">Preview</h4>
          <div className={`flex items-start space-x-3 ${compactMode ? 'py-1' : 'py-2'}`}>
            {showAvatars && (
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <Icon name="Bot" size={16} color="white" />
              </div>
            )}
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-sm font-medium text-foreground">{previewMessage?.sender}</span>
                {showTimestamps && (
                  <span className="text-xs text-muted-foreground">
                    {previewMessage?.timestamp?.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit',
                      timeZone: timezone 
                    })}
                  </span>
                )}
              </div>
              <div 
                className="text-foreground bg-background rounded-lg px-3 py-2 border border-border"
                style={{ fontSize: getFontSizeValue(fontSize) }}
              >
                {previewMessage?.content}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <Button
            variant="default"
            onClick={handleSaveSettings}
            iconName="Save"
            iconPosition="left"
            className="w-full sm:w-auto"
          >
            Save Display Settings
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DisplaySettings;