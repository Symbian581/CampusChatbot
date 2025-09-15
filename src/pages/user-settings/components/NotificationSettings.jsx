import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const NotificationSettings = () => {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [browserNotifications, setBrowserNotifications] = useState(false);
  const [escalationAlerts, setEscalationAlerts] = useState(true);
  const [messageSound, setMessageSound] = useState(true);
  const [notificationFrequency, setNotificationFrequency] = useState('immediate');
  const [quietHours, setQuietHours] = useState(false);
  const [quietStart, setQuietStart] = useState('22:00');
  const [quietEnd, setQuietEnd] = useState('08:00');

  const frequencyOptions = [
    { value: 'immediate', label: 'Immediate', description: 'Get notified instantly' },
    { value: 'hourly', label: 'Hourly digest', description: 'Summary every hour' },
    { value: 'daily', label: 'Daily digest', description: 'Summary once per day' },
    { value: 'weekly', label: 'Weekly digest', description: 'Summary once per week' }
  ];

  const handleSaveSettings = () => {
    const settings = {
      emailNotifications,
      browserNotifications,
      escalationAlerts,
      messageSound,
      notificationFrequency,
      quietHours,
      quietStart,
      quietEnd
    };
    localStorage.setItem('notificationSettings', JSON.stringify(settings));
  };

  const requestBrowserPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      setBrowserNotifications(permission === 'granted');
    }
  };

  useEffect(() => {
    const savedSettings = localStorage.getItem('notificationSettings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      setEmailNotifications(settings?.emailNotifications ?? true);
      setBrowserNotifications(settings?.browserNotifications ?? false);
      setEscalationAlerts(settings?.escalationAlerts ?? true);
      setMessageSound(settings?.messageSound ?? true);
      setNotificationFrequency(settings?.notificationFrequency ?? 'immediate');
      setQuietHours(settings?.quietHours ?? false);
      setQuietStart(settings?.quietStart ?? '22:00');
      setQuietEnd(settings?.quietEnd ?? '08:00');
    }
  }, []);

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
          <Icon name="Bell" size={20} className="text-accent" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Notification Settings</h3>
          <p className="text-sm text-muted-foreground">Control how and when you receive notifications</p>
        </div>
      </div>
      <div className="space-y-6">
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-foreground">Notification Types</h4>
          
          <Checkbox
            label="Email notifications"
            description="Receive notifications via email"
            checked={emailNotifications}
            onChange={(e) => setEmailNotifications(e?.target?.checked)}
          />

          <div className="space-y-2">
            <Checkbox
              label="Browser notifications"
              description="Show desktop notifications in your browser"
              checked={browserNotifications}
              onChange={(e) => setBrowserNotifications(e?.target?.checked)}
            />
            {!browserNotifications && (
              <Button
                variant="outline"
                size="sm"
                onClick={requestBrowserPermission}
                iconName="Bell"
                iconPosition="left"
                className="ml-6"
              >
                Enable Browser Notifications
              </Button>
            )}
          </div>

          <Checkbox
            label="Escalation alerts"
            description="Get notified when your chat is escalated to an admin"
            checked={escalationAlerts}
            onChange={(e) => setEscalationAlerts(e?.target?.checked)}
          />

          <Checkbox
            label="Message sounds"
            description="Play sound when receiving new messages"
            checked={messageSound}
            onChange={(e) => setMessageSound(e?.target?.checked)}
          />
        </div>

        <div>
          <Select
            label="Notification Frequency"
            description="How often you want to receive notifications"
            options={frequencyOptions}
            value={notificationFrequency}
            onChange={setNotificationFrequency}
            className="mb-4"
          />
        </div>

        <div className="space-y-4">
          <Checkbox
            label="Enable quiet hours"
            description="Disable notifications during specific hours"
            checked={quietHours}
            onChange={(e) => setQuietHours(e?.target?.checked)}
          />

          {quietHours && (
            <div className="ml-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Quiet hours start
                </label>
                <input
                  type="time"
                  value={quietStart}
                  onChange={(e) => setQuietStart(e?.target?.value)}
                  className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Quiet hours end
                </label>
                <input
                  type="time"
                  value={quietEnd}
                  onChange={(e) => setQuietEnd(e?.target?.value)}
                  className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-border">
          <Button
            variant="default"
            onClick={handleSaveSettings}
            iconName="Save"
            iconPosition="left"
            className="w-full sm:w-auto"
          >
            Save Notification Settings
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;