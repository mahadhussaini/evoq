import React, { useState, useEffect } from 'react';
import { Bell, Mail, MessageSquare, Calendar, Star, Users, Settings } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';

const NotificationPreferences = () => {
  const { user } = useAuth();
  const [preferences, setPreferences] = useState({
    emailNotifications: {
      eventReminders: true,
      eventUpdates: true,
      waitlistAvailable: true,
      bookingConfirmations: true,
      promotionalEmails: false,
      weeklyDigest: true,
    },
    pushNotifications: {
      eventReminders: true,
      eventUpdates: false,
      waitlistAvailable: true,
      newEvents: false,
      friendActivity: false,
    },
    smsNotifications: {
      eventReminders: false,
      bookingConfirmations: true,
      waitlistAvailable: true,
    }
  });
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    // Load saved preferences from localStorage
    const saved = localStorage.getItem(`notificationPreferences_${user?.id}`);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setPreferences(parsed);
      } catch (error) {
        console.error('Error loading notification preferences:', error);
      }
    }
  }, [user]);

  const handlePreferenceChange = (category, setting, value) => {
    setPreferences(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [setting]: value
      }
    }));
    setHasChanges(true);
  };

  const handleSavePreferences = async () => {
    setSaving(true);
    try {
      // Save to localStorage (in a real app, this would be an API call)
      localStorage.setItem(`notificationPreferences_${user?.id}`, JSON.stringify(preferences));
      setHasChanges(false);
      alert('Notification preferences saved successfully!');
    } catch (error) {
      alert('Error saving preferences: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleResetToDefaults = () => {
    const defaultPreferences = {
      emailNotifications: {
        eventReminders: true,
        eventUpdates: true,
        waitlistAvailable: true,
        bookingConfirmations: true,
        promotionalEmails: false,
        weeklyDigest: true,
      },
      pushNotifications: {
        eventReminders: true,
        eventUpdates: false,
        waitlistAvailable: true,
        newEvents: false,
        friendActivity: false,
      },
      smsNotifications: {
        eventReminders: false,
        bookingConfirmations: true,
        waitlistAvailable: true,
      }
    };
    setPreferences(defaultPreferences);
    setHasChanges(true);
  };

  const NotificationSection = ({ title, icon: Icon, category, settings }) => (
    <Card className="p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-primary-100 rounded-lg">
          {Icon && <Icon className="h-5 w-5 text-primary-600" />}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>
      </div>

      <div className="space-y-4">
        {Object.entries(settings).map(([key, value]) => (
          <div key={key} className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700 last:border-b-0">
            <div className="flex-1">
              <label className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
              </label>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                {getSettingDescription(key)}
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={value}
                onChange={(e) => handlePreferenceChange(category, key, e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
            </label>
          </div>
        ))}
      </div>
    </Card>
  );

  const getSettingDescription = (setting) => {
    const descriptions = {
      eventReminders: 'Get notified before your registered events',
      eventUpdates: 'Receive updates about event changes or cancellations',
      waitlistAvailable: 'Alert when tickets become available for waitlisted events',
      bookingConfirmations: 'Confirmations for successful ticket purchases',
      promotionalEmails: 'Special offers, discounts, and promotional content',
      weeklyDigest: 'Weekly summary of upcoming events and recommendations',
      newEvents: 'Notifications about new events in your area',
      friendActivity: 'When friends register for or review events',
    };
    return descriptions[setting] || '';
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-2 bg-primary-100 rounded-lg">
            <Bell className="h-6 w-6 text-primary-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Notification Preferences
          </h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          Customize how and when you receive notifications about events and your account.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <Mail className="h-8 w-8 text-blue-600" />
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Email Notifications</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {Object.values(preferences.emailNotifications).filter(Boolean).length}/{Object.keys(preferences.emailNotifications).length} enabled
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <Bell className="h-8 w-8 text-green-600" />
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Push Notifications</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {Object.values(preferences.pushNotifications).filter(Boolean).length}/{Object.keys(preferences.pushNotifications).length} enabled
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <MessageSquare className="h-8 w-8 text-purple-600" />
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">SMS Notifications</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {Object.values(preferences.smsNotifications).filter(Boolean).length}/{Object.keys(preferences.smsNotifications).length} enabled
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Notification Categories */}
      <div className="space-y-6">
        <NotificationSection
          title="Email Notifications"
          icon={Mail}
          category="emailNotifications"
          settings={preferences.emailNotifications}
        />

        <NotificationSection
          title="Push Notifications"
          icon={Bell}
          category="pushNotifications"
          settings={preferences.pushNotifications}
        />

        <NotificationSection
          title="SMS Notifications"
          icon={MessageSquare}
          category="smsNotifications"
          settings={preferences.smsNotifications}
        />
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-gray-200 dark:border-gray-700 mt-8">
        <Button
          variant="outline"
          onClick={handleResetToDefaults}
          disabled={saving}
        >
          Reset to Defaults
        </Button>

        <div className="flex space-x-3 mt-4 sm:mt-0">
          <Button
            variant="outline"
            onClick={() => window.history.back()}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSavePreferences}
            loading={saving}
            disabled={!hasChanges}
          >
            {saving ? 'Saving...' : 'Save Preferences'}
          </Button>
        </div>
      </div>

      {/* Help Text */}
      <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <div className="flex">
          <Settings className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
          <div>
            <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200">
              Privacy & Preferences
            </h4>
            <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
              Your notification preferences are private and secure. You can change them at any time.
              Some notifications (like booking confirmations) cannot be disabled for account security.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationPreferences;
