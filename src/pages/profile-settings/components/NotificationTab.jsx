import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const NotificationTab = () => {
  const [notifications, setNotifications] = useState({
    email: {
      eventUpdates: true,
      attendeeRegistrations: true,
      paymentNotifications: true,
      marketingEmails: false,
      weeklyReports: true,
      systemAlerts: true
    },
    push: {
      eventReminders: true,
      attendeeMessages: true,
      paymentAlerts: true,
      systemNotifications: true
    },
    sms: {
      criticalAlerts: true,
      eventReminders: false,
      paymentFailures: true
    },
    preferences: {
      emailFrequency: 'immediate',
      digestTime: '09:00',
      timezone: 'America/New_York',
      quietHours: true,
      quietStart: '22:00',
      quietEnd: '08:00'
    }
  });

  const [isSaving, setIsSaving] = useState(false);

  const frequencyOptions = [
    { value: 'immediate', label: 'Immediate' },
    { value: 'hourly', label: 'Hourly Digest' },
    { value: 'daily', label: 'Daily Digest' },
    { value: 'weekly', label: 'Weekly Digest' }
  ];

  const timeOptions = Array.from({ length: 24 }, (_, i) => {
    const hour = i.toString().padStart(2, '0');
    return { value: `${hour}:00`, label: `${hour}:00` };
  });

  const timezoneOptions = [
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'Europe/London', label: 'Greenwich Mean Time (GMT)' },
    { value: 'Europe/Paris', label: 'Central European Time (CET)' }
  ];

  const handleNotificationChange = (category, setting, value) => {
    setNotifications(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [setting]: value
      }
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
  };

  const NotificationSection = ({ title, description, category, settings }) => (
    <div className="bg-card rounded-lg p-6 card-shadow">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      </div>
      <div className="space-y-4">
        {settings.map(({ key, label, description }) => (
          <div key={key} className="flex items-start space-x-3">
            <Checkbox
              checked={notifications[category][key]}
              onChange={(e) => handleNotificationChange(category, key, e.target.checked)}
            />
            <div className="flex-1 min-w-0">
              <label className="text-sm font-medium text-foreground cursor-pointer">
                {label}
              </label>
              {description && (
                <p className="text-xs text-muted-foreground mt-1">{description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          variant="default"
          loading={isSaving}
          iconName="Save"
          iconPosition="left"
          onClick={handleSave}
        >
          Save Preferences
        </Button>
      </div>

      {/* Email Notifications */}
      <NotificationSection
        title="Email Notifications"
        description="Choose which email notifications you'd like to receive"
        category="email"
        settings={[
          {
            key: 'eventUpdates',
            label: 'Event Updates',
            description: 'Notifications about changes to your events'
          },
          {
            key: 'attendeeRegistrations',
            label: 'Attendee Registrations',
            description: 'New registrations and cancellations'
          },
          {
            key: 'paymentNotifications',
            label: 'Payment Notifications',
            description: 'Payment confirmations and failures'
          },
          {
            key: 'weeklyReports',
            label: 'Weekly Reports',
            description: 'Summary of your event performance'
          },
          {
            key: 'systemAlerts',
            label: 'System Alerts',
            description: 'Important system updates and maintenance notices'
          },
          {
            key: 'marketingEmails',
            label: 'Marketing Emails',
            description: 'Product updates and promotional content'
          }
        ]}
      />

      {/* Push Notifications */}
      <NotificationSection
        title="Push Notifications"
        description="Browser and mobile app notifications"
        category="push"
        settings={[
          {
            key: 'eventReminders',
            label: 'Event Reminders',
            description: 'Reminders before your events start'
          },
          {
            key: 'attendeeMessages',
            label: 'Attendee Messages',
            description: 'Messages from event attendees'
          },
          {
            key: 'paymentAlerts',
            label: 'Payment Alerts',
            description: 'Instant payment notifications'
          },
          {
            key: 'systemNotifications',
            label: 'System Notifications',
            description: 'Critical system alerts and updates'
          }
        ]}
      />

      {/* SMS Notifications */}
      <NotificationSection
        title="SMS Notifications"
        description="Text message notifications for critical updates"
        category="sms"
        settings={[
          {
            key: 'criticalAlerts',
            label: 'Critical Alerts',
            description: 'Urgent system issues and security alerts'
          },
          {
            key: 'eventReminders',
            label: 'Event Reminders',
            description: 'SMS reminders before events'
          },
          {
            key: 'paymentFailures',
            label: 'Payment Failures',
            description: 'Failed payment notifications'
          }
        ]}
      />

      {/* Notification Preferences */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Notification Preferences</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Email Frequency"
            description="How often to receive email notifications"
            options={frequencyOptions}
            value={notifications.preferences.emailFrequency}
            onChange={(value) => handleNotificationChange('preferences', 'emailFrequency', value)}
          />
          <Select
            label="Daily Digest Time"
            description="When to receive daily digest emails"
            options={timeOptions}
            value={notifications.preferences.digestTime}
            onChange={(value) => handleNotificationChange('preferences', 'digestTime', value)}
          />
          <Select
            label="Timezone"
            description="Your timezone for scheduling notifications"
            options={timezoneOptions}
            value={notifications.preferences.timezone}
            onChange={(value) => handleNotificationChange('preferences', 'timezone', value)}
            className="md:col-span-2"
          />
        </div>
      </div>

      {/* Quiet Hours */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <div className="flex items-start space-x-3 mb-6">
          <Checkbox
            checked={notifications.preferences.quietHours}
            onChange={(e) => handleNotificationChange('preferences', 'quietHours', e.target.checked)}
          />
          <div className="flex-1">
            <label className="text-lg font-semibold text-foreground cursor-pointer">
              Enable Quiet Hours
            </label>
            <p className="text-sm text-muted-foreground mt-1">
              Pause non-critical notifications during specified hours
            </p>
          </div>
        </div>

        {notifications.preferences.quietHours && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-8">
            <Select
              label="Quiet Hours Start"
              options={timeOptions}
              value={notifications.preferences.quietStart}
              onChange={(value) => handleNotificationChange('preferences', 'quietStart', value)}
            />
            <Select
              label="Quiet Hours End"
              options={timeOptions}
              value={notifications.preferences.quietEnd}
              onChange={(value) => handleNotificationChange('preferences', 'quietEnd', value)}
            />
          </div>
        )}
      </div>

      {/* Notification Preview */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Notification Preview</h3>
        <div className="space-y-4">
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <Icon name="Calendar" size={16} color="white" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-foreground">New Event Registration</h4>
                <p className="text-sm text-muted-foreground">
                  Sarah Johnson registered for "Tech Conference 2024"
                </p>
                <p className="text-xs text-muted-foreground mt-1">2 minutes ago</p>
              </div>
            </div>
          </div>
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center">
                <Icon name="DollarSign" size={16} color="white" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-foreground">Payment Received</h4>
                <p className="text-sm text-muted-foreground">
                  $299.00 payment received for ticket #TK-2024-001
                </p>
                <p className="text-xs text-muted-foreground mt-1">5 minutes ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationTab;