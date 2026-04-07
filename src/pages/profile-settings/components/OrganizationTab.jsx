import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const OrganizationTab = () => {
  const [orgInfo, setOrgInfo] = useState({
    companyName: 'EventHub Solutions',
    industry: 'event-management',
    companySize: '11-50',
    website: 'https://eventhubsolutions.com',
    address: '123 Business Ave, Suite 100',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'US',
    phone: '+1 (555) 987-6543',
    description: 'Full-service event management company specializing in corporate conferences, trade shows, and networking events. We help businesses create memorable experiences that drive engagement and results.',
    logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop',
    defaultEventSettings: {
      timezone: 'America/New_York',
      currency: 'USD',
      language: 'en',
      eventType: 'conference',
      capacity: '100'
    }
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const industryOptions = [
    { value: 'event-management', label: 'Event Management' },
    { value: 'technology', label: 'Technology' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'education', label: 'Education' },
    { value: 'finance', label: 'Finance' },
    { value: 'marketing', label: 'Marketing & Advertising' },
    { value: 'non-profit', label: 'Non-Profit' },
    { value: 'other', label: 'Other' }
  ];

  const companySizeOptions = [
    { value: '1-10', label: '1-10 employees' },
    { value: '11-50', label: '11-50 employees' },
    { value: '51-200', label: '51-200 employees' },
    { value: '201-500', label: '201-500 employees' },
    { value: '500+', label: '500+ employees' }
  ];

  const countryOptions = [
    { value: 'US', label: 'United States' },
    { value: 'CA', label: 'Canada' },
    { value: 'UK', label: 'United Kingdom' },
    { value: 'AU', label: 'Australia' },
    { value: 'DE', label: 'Germany' },
    { value: 'FR', label: 'France' }
  ];

  const timezoneOptions = [
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'Europe/London', label: 'Greenwich Mean Time (GMT)' },
    { value: 'Europe/Paris', label: 'Central European Time (CET)' }
  ];

  const currencyOptions = [
    { value: 'USD', label: 'US Dollar ($)' },
    { value: 'EUR', label: 'Euro (€)' },
    { value: 'GBP', label: 'British Pound (£)' },
    { value: 'CAD', label: 'Canadian Dollar (C$)' },
    { value: 'AUD', label: 'Australian Dollar (A$)' }
  ];

  const eventTypeOptions = [
    { value: 'conference', label: 'Conference' },
    { value: 'workshop', label: 'Workshop' },
    { value: 'seminar', label: 'Seminar' },
    { value: 'networking', label: 'Networking Event' },
    { value: 'trade-show', label: 'Trade Show' },
    { value: 'webinar', label: 'Webinar' }
  ];

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setOrgInfo(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setOrgInfo(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
    setIsEditing(false);
  };

  const handleLogoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setOrgInfo(prev => ({
          ...prev,
          logo: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8">
      {/* Company Logo */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Company Logo</h3>
        <div className="flex items-center space-x-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted border-2 border-border">
              <Image
                src={orgInfo.logo}
                alt="Company Logo"
                className="w-full h-full object-cover"
              />
            </div>
            {isEditing && (
              <label className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center cursor-pointer hover:bg-primary/90 transition-colors">
                <Icon name="Upload" size={16} color="white" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>
          <div className="flex-1">
            <h4 className="font-medium text-foreground">{orgInfo.companyName}</h4>
            <p className="text-sm text-muted-foreground">Company Logo</p>
            <p className="text-xs text-muted-foreground mt-1">
              PNG or SVG recommended. Max size 2MB. Square format preferred.
            </p>
          </div>
        </div>
      </div>

      {/* Company Information */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Company Information</h3>
          {!isEditing ? (
            <Button
              variant="outline"
              iconName="Edit"
              iconPosition="left"
              onClick={() => setIsEditing(true)}
            >
              Edit Details
            </Button>
          ) : (
            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={() => setIsEditing(false)}
                disabled={isSaving}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                loading={isSaving}
                iconName="Save"
                iconPosition="left"
                onClick={handleSave}
              >
                Save Changes
              </Button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Company Name"
            type="text"
            value={orgInfo.companyName}
            onChange={(e) => handleInputChange('companyName', e.target.value)}
            disabled={!isEditing}
            required
          />
          <Select
            label="Industry"
            options={industryOptions}
            value={orgInfo.industry}
            onChange={(value) => handleInputChange('industry', value)}
            disabled={!isEditing}
          />
          <Select
            label="Company Size"
            options={companySizeOptions}
            value={orgInfo.companySize}
            onChange={(value) => handleInputChange('companySize', value)}
            disabled={!isEditing}
          />
          <Input
            label="Website"
            type="url"
            value={orgInfo.website}
            onChange={(e) => handleInputChange('website', e.target.value)}
            disabled={!isEditing}
          />
          <Input
            label="Phone Number"
            type="tel"
            value={orgInfo.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            disabled={!isEditing}
            className="md:col-span-2"
          />
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-foreground mb-2">
            Company Description
          </label>
          <textarea
            value={orgInfo.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            disabled={!isEditing}
            rows={4}
            className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed resize-none"
            placeholder="Describe your company and services..."
          />
        </div>
      </div>

      {/* Address Information */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Business Address</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Street Address"
            type="text"
            value={orgInfo.address}
            onChange={(e) => handleInputChange('address', e.target.value)}
            disabled={!isEditing}
            className="md:col-span-2"
          />
          <Input
            label="City"
            type="text"
            value={orgInfo.city}
            onChange={(e) => handleInputChange('city', e.target.value)}
            disabled={!isEditing}
          />
          <Input
            label="State/Province"
            type="text"
            value={orgInfo.state}
            onChange={(e) => handleInputChange('state', e.target.value)}
            disabled={!isEditing}
          />
          <Input
            label="ZIP/Postal Code"
            type="text"
            value={orgInfo.zipCode}
            onChange={(e) => handleInputChange('zipCode', e.target.value)}
            disabled={!isEditing}
          />
          <Select
            label="Country"
            options={countryOptions}
            value={orgInfo.country}
            onChange={(value) => handleInputChange('country', value)}
            disabled={!isEditing}
          />
        </div>
      </div>

      {/* Default Event Settings */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Default Event Settings</h3>
        <p className="text-sm text-muted-foreground mb-6">
          These settings will be used as defaults when creating new events.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Default Timezone"
            options={timezoneOptions}
            value={orgInfo.defaultEventSettings.timezone}
            onChange={(value) => handleInputChange('defaultEventSettings.timezone', value)}
            disabled={!isEditing}
          />
          <Select
            label="Default Currency"
            options={currencyOptions}
            value={orgInfo.defaultEventSettings.currency}
            onChange={(value) => handleInputChange('defaultEventSettings.currency', value)}
            disabled={!isEditing}
          />
          <Select
            label="Default Event Type"
            options={eventTypeOptions}
            value={orgInfo.defaultEventSettings.eventType}
            onChange={(value) => handleInputChange('defaultEventSettings.eventType', value)}
            disabled={!isEditing}
          />
          <Input
            label="Default Capacity"
            type="number"
            value={orgInfo.defaultEventSettings.capacity}
            onChange={(e) => handleInputChange('defaultEventSettings.capacity', e.target.value)}
            disabled={!isEditing}
            min="1"
          />
        </div>
      </div>
    </div>
  );
};

export default OrganizationTab;