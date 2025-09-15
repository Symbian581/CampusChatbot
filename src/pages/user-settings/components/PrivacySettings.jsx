import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const PrivacySettings = () => {
  const [dataRetention, setDataRetention] = useState('1year');
  const [analyticsParticipation, setAnalyticsParticipation] = useState(true);
  const [dataSharing, setDataSharing] = useState(false);
  const [conversationBackup, setConversationBackup] = useState(true);
  const [thirdPartyIntegration, setThirdPartyIntegration] = useState(false);
  const [personalizedExperience, setPersonalizedExperience] = useState(true);

  const retentionOptions = [
    { value: '30days', label: '30 Days', description: 'Delete conversations after 30 days' },
    { value: '90days', label: '90 Days', description: 'Delete conversations after 90 days' },
    { value: '6months', label: '6 Months', description: 'Delete conversations after 6 months' },
    { value: '1year', label: '1 Year', description: 'Delete conversations after 1 year' },
    { value: 'never', label: 'Never', description: 'Keep conversations indefinitely' }
  ];

  const handleSaveSettings = () => {
    const settings = {
      dataRetention,
      analyticsParticipation,
      dataSharing,
      conversationBackup,
      thirdPartyIntegration,
      personalizedExperience
    };
    localStorage.setItem('privacySettings', JSON.stringify(settings));
  };

  const handleDeleteAllData = () => {
    if (window.confirm('Are you sure you want to delete all your conversation data? This action cannot be undone.')) {
      localStorage.removeItem('conversationHistory');
      localStorage.removeItem('userPreferences');
      alert('All conversation data has been deleted.');
    }
  };

  useEffect(() => {
    const savedSettings = localStorage.getItem('privacySettings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      setDataRetention(settings?.dataRetention ?? '1year');
      setAnalyticsParticipation(settings?.analyticsParticipation ?? true);
      setDataSharing(settings?.dataSharing ?? false);
      setConversationBackup(settings?.conversationBackup ?? true);
      setThirdPartyIntegration(settings?.thirdPartyIntegration ?? false);
      setPersonalizedExperience(settings?.personalizedExperience ?? true);
    }
  }, []);

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
          <Icon name="Shield" size={20} className="text-warning" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Privacy & Data</h3>
          <p className="text-sm text-muted-foreground">Control how your data is stored and used</p>
        </div>
      </div>
      <div className="space-y-6">
        <div>
          <Select
            label="Data Retention Period"
            description="How long to keep your conversation history"
            options={retentionOptions}
            value={dataRetention}
            onChange={setDataRetention}
            className="mb-4"
          />
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-medium text-foreground">Data Usage Preferences</h4>
          
          <Checkbox
            label="Analytics participation"
            description="Help improve CampusBot by sharing anonymous usage data"
            checked={analyticsParticipation}
            onChange={(e) => setAnalyticsParticipation(e?.target?.checked)}
          />

          <Checkbox
            label="Data sharing with partners"
            description="Allow sharing anonymized data with educational partners"
            checked={dataSharing}
            onChange={(e) => setDataSharing(e?.target?.checked)}
          />

          <Checkbox
            label="Conversation backup"
            description="Automatically backup your conversations to secure cloud storage"
            checked={conversationBackup}
            onChange={(e) => setConversationBackup(e?.target?.checked)}
          />

          <Checkbox
            label="Third-party integrations"
            description="Allow CampusBot to integrate with other campus services"
            checked={thirdPartyIntegration}
            onChange={(e) => setThirdPartyIntegration(e?.target?.checked)}
          />

          <Checkbox
            label="Personalized experience"
            description="Use your data to provide personalized responses and suggestions"
            checked={personalizedExperience}
            onChange={(e) => setPersonalizedExperience(e?.target?.checked)}
          />
        </div>

        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={16} className="text-muted-foreground mt-0.5" />
            <div className="text-sm text-muted-foreground">
              <p className="font-medium mb-1">Data Protection Notice</p>
              <p>Your privacy is important to us. All data is encrypted and stored securely. We comply with FERPA and other educational privacy regulations. You can request a copy of your data or delete it at any time.</p>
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
            Save Privacy Settings
          </Button>
          
          <Button
            variant="destructive"
            onClick={handleDeleteAllData}
            iconName="Trash2"
            iconPosition="left"
            className="flex-1 sm:flex-none"
          >
            Delete All Data
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PrivacySettings;