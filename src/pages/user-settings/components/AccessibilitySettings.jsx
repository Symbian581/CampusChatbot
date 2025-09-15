import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const AccessibilitySettings = () => {
  const [screenReaderOptimized, setScreenReaderOptimized] = useState(false);
  const [keyboardNavigation, setKeyboardNavigation] = useState(true);
  const [highContrast, setHighContrast] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [focusIndicators, setFocusIndicators] = useState(true);
  const [textToSpeech, setTextToSpeech] = useState(false);
  const [speechRate, setSpeechRate] = useState('normal');
  const [speechVoice, setSpeechVoice] = useState('default');
  const [largeClickTargets, setLargeClickTargets] = useState(false);

  const speechRateOptions = [
    { value: 'slow', label: 'Slow', description: '0.7x speed' },
    { value: 'normal', label: 'Normal', description: '1.0x speed' },
    { value: 'fast', label: 'Fast', description: '1.3x speed' }
  ];

  const speechVoiceOptions = [
    { value: 'default', label: 'Default Voice', description: 'System default voice' },
    { value: 'male', label: 'Male Voice', description: 'Male narrator voice' },
    { value: 'female', label: 'Female Voice', description: 'Female narrator voice' }
  ];

  const handleSaveSettings = () => {
    const settings = {
      screenReaderOptimized,
      keyboardNavigation,
      highContrast,
      reducedMotion,
      focusIndicators,
      textToSpeech,
      speechRate,
      speechVoice,
      largeClickTargets
    };
    localStorage.setItem('accessibilitySettings', JSON.stringify(settings));
    
    // Apply settings immediately
    applyAccessibilitySettings(settings);
  };

  const applyAccessibilitySettings = (settings) => {
    const root = document.documentElement;
    
    // High contrast mode
    if (settings?.highContrast) {
      root.classList?.add('high-contrast');
    } else {
      root.classList?.remove('high-contrast');
    }
    
    // Reduced motion
    if (settings?.reducedMotion) {
      root.classList?.add('reduce-motion');
    } else {
      root.classList?.remove('reduce-motion');
    }
    
    // Large click targets
    if (settings?.largeClickTargets) {
      root.classList?.add('large-targets');
    } else {
      root.classList?.remove('large-targets');
    }
    
    // Focus indicators
    if (settings?.focusIndicators) {
      root.classList?.add('enhanced-focus');
    } else {
      root.classList?.remove('enhanced-focus');
    }
  };

  const testTextToSpeech = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance('This is a test of the text-to-speech feature. CampusBot can read messages aloud to help with accessibility.');
      
      // Set speech rate
      switch (speechRate) {
        case 'slow':
          utterance.rate = 0.7;
          break;
        case 'fast':
          utterance.rate = 1.3;
          break;
        default:
          utterance.rate = 1.0;
      }
      
      speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-speech is not supported in your browser.');
    }
  };

  const runAccessibilityCheck = () => {
    const issues = [];
    
    if (!screenReaderOptimized) {
      issues?.push('Screen reader optimization is disabled');
    }
    if (!keyboardNavigation) {
      issues?.push('Keyboard navigation is disabled');
    }
    if (!focusIndicators) {
      issues?.push('Focus indicators are disabled');
    }
    
    if (issues?.length === 0) {
      alert('Great! Your accessibility settings are optimized for the best experience.');
    } else {
      alert(`Accessibility recommendations:\n\n• ${issues?.join('\n• ')}\n\nConsider enabling these features for better accessibility.`);
    }
  };

  useEffect(() => {
    const savedSettings = localStorage.getItem('accessibilitySettings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      setScreenReaderOptimized(settings?.screenReaderOptimized ?? false);
      setKeyboardNavigation(settings?.keyboardNavigation ?? true);
      setHighContrast(settings?.highContrast ?? false);
      setReducedMotion(settings?.reducedMotion ?? false);
      setFocusIndicators(settings?.focusIndicators ?? true);
      setTextToSpeech(settings?.textToSpeech ?? false);
      setSpeechRate(settings?.speechRate ?? 'normal');
      setSpeechVoice(settings?.speechVoice ?? 'default');
      setLargeClickTargets(settings?.largeClickTargets ?? false);
      
      // Apply settings on load
      applyAccessibilitySettings(settings);
    }
  }, []);

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
          <Icon name="Accessibility" size={20} className="text-accent" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Accessibility Options</h3>
          <p className="text-sm text-muted-foreground">Customize the interface for better accessibility</p>
        </div>
      </div>
      <div className="space-y-6">
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-foreground">Visual Accessibility</h4>
          
          <Checkbox
            label="Screen reader optimization"
            description="Optimize interface for screen readers with enhanced ARIA labels and descriptions"
            checked={screenReaderOptimized}
            onChange={(e) => setScreenReaderOptimized(e?.target?.checked)}
          />

          <Checkbox
            label="High contrast mode"
            description="Increase contrast between text and background for better visibility"
            checked={highContrast}
            onChange={(e) => setHighContrast(e?.target?.checked)}
          />

          <Checkbox
            label="Enhanced focus indicators"
            description="Show prominent visual indicators when navigating with keyboard"
            checked={focusIndicators}
            onChange={(e) => setFocusIndicators(e?.target?.checked)}
          />

          <Checkbox
            label="Large click targets"
            description="Increase the size of buttons and interactive elements"
            checked={largeClickTargets}
            onChange={(e) => setLargeClickTargets(e?.target?.checked)}
          />
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-medium text-foreground">Motion & Animation</h4>
          
          <Checkbox
            label="Reduce motion"
            description="Minimize animations and transitions that may cause discomfort"
            checked={reducedMotion}
            onChange={(e) => setReducedMotion(e?.target?.checked)}
          />
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-medium text-foreground">Navigation</h4>
          
          <Checkbox
            label="Enhanced keyboard navigation"
            description="Enable full keyboard navigation with skip links and shortcuts"
            checked={keyboardNavigation}
            onChange={(e) => setKeyboardNavigation(e?.target?.checked)}
          />
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-medium text-foreground">Audio Assistance</h4>
          
          <Checkbox
            label="Text-to-speech"
            description="Enable reading messages aloud using browser speech synthesis"
            checked={textToSpeech}
            onChange={(e) => setTextToSpeech(e?.target?.checked)}
          />

          {textToSpeech && (
            <div className="ml-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label="Speech Rate"
                  description="How fast text should be read"
                  options={speechRateOptions}
                  value={speechRate}
                  onChange={setSpeechRate}
                />

                <Select
                  label="Voice Type"
                  description="Preferred voice for text-to-speech"
                  options={speechVoiceOptions}
                  value={speechVoice}
                  onChange={setSpeechVoice}
                />
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={testTextToSpeech}
                iconName="Volume2"
                iconPosition="left"
              >
                Test Text-to-Speech
              </Button>
            </div>
          )}
        </div>

        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={16} className="text-muted-foreground mt-0.5" />
            <div className="text-sm text-muted-foreground">
              <p className="font-medium mb-1">Accessibility Information</p>
              <p>CampusBot is designed to be accessible to all users. These settings help customize the experience for different accessibility needs. For additional support, contact our accessibility team.</p>
            </div>
          </div>
        </div>

        <div className="bg-background border border-border rounded-lg p-4">
          <h4 className="text-sm font-medium text-foreground mb-3">Keyboard Shortcuts</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Focus chat input:</span>
              <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">Ctrl + /</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Send message:</span>
              <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">Ctrl + Enter</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Open settings:</span>
              <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">Ctrl + ,</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Toggle sidebar:</span>
              <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">Ctrl + B</kbd>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-border flex flex-col sm:flex-row gap-3">
          <Button
            variant="default"
            onClick={handleSaveSettings}
            iconName="Save"
            iconPosition="left"
            className="flex-1 sm:flex-none"
          >
            Save Accessibility Settings
          </Button>
          
          <Button
            variant="outline"
            onClick={runAccessibilityCheck}
            iconName="CheckCircle"
            iconPosition="left"
            className="flex-1 sm:flex-none"
          >
            Check Accessibility
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AccessibilitySettings;