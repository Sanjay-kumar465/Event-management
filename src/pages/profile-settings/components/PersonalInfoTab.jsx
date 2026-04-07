import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const PersonalInfoTab = () => {
  const [personalInfo, setPersonalInfo] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@eventhub.com',
    phone: '+1 (555) 123-4567',
    bio: 'Experienced event organizer with over 8 years in corporate and community event management. Specialized in large-scale conferences and networking events.',
    website: 'https://johndoe-events.com',
    linkedin: 'https://linkedin.com/in/johndoe',
    twitter: '@johndoe_events',
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleInputChange = (field, value) => {
    setPersonalInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
    setIsEditing(false);
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPersonalInfo(prev => ({
          ...prev,
          profileImage: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8">
      {/* Profile Photo Section */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Profile Photo</h3>
        <div className="flex items-center space-x-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full overflow-hidden bg-muted">
              <Image
                src={personalInfo.profileImage}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            {isEditing && (
              <label className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center cursor-pointer hover:bg-primary/90 transition-colors">
                <Icon name="Camera" size={16} color="white" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>
          <div className="flex-1">
            <h4 className="font-medium text-foreground">{personalInfo.firstName} {personalInfo.lastName}</h4>
            <p className="text-sm text-muted-foreground">Event Organizer</p>
            <p className="text-xs text-muted-foreground mt-1">
              JPG, PNG or GIF. Max size 2MB. Recommended 400x400px.
            </p>
          </div>
        </div>
      </div>

      {/* Basic Information */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Basic Information</h3>
          {!isEditing ? (
            <Button
              variant="outline"
              iconName="Edit"
              iconPosition="left"
              onClick={() => setIsEditing(true)}
            >
              Edit Profile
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
            label="First Name"
            type="text"
            value={personalInfo.firstName}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
            disabled={!isEditing}
            required
          />
          <Input
            label="Last Name"
            type="text"
            value={personalInfo.lastName}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            disabled={!isEditing}
            required
          />
          <Input
            label="Email Address"
            type="email"
            value={personalInfo.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            disabled={!isEditing}
            description="This email will be used for account notifications"
            required
          />
          <Input
            label="Phone Number"
            type="tel"
            value={personalInfo.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            disabled={!isEditing}
          />
          <Input
            label="Website"
            type="url"
            value={personalInfo.website}
            onChange={(e) => handleInputChange('website', e.target.value)}
            disabled={!isEditing}
            className="md:col-span-2"
          />
        </div>
      </div>

      {/* Bio Section */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Professional Bio</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Bio Description
            </label>
            <textarea
              value={personalInfo.bio}
              onChange={(e) => handleInputChange('bio', e.target.value)}
              disabled={!isEditing}
              rows={4}
              className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed resize-none"
              placeholder="Tell attendees about your experience and expertise..."
            />
            <p className="text-xs text-muted-foreground mt-1">
              {personalInfo.bio.length}/500 characters
            </p>
          </div>
        </div>
      </div>

      {/* Social Media Links */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Social Media</h3>
        <div className="space-y-4">
          <Input
            label="LinkedIn Profile"
            type="url"
            value={personalInfo.linkedin}
            onChange={(e) => handleInputChange('linkedin', e.target.value)}
            disabled={!isEditing}
            placeholder="https://linkedin.com/in/yourprofile"
          />
          <Input
            label="Twitter Handle"
            type="text"
            value={personalInfo.twitter}
            onChange={(e) => handleInputChange('twitter', e.target.value)}
            disabled={!isEditing}
            placeholder="@yourusername"
          />
        </div>
      </div>

      {/* Profile Preview */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Public Profile Preview</h3>
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-background">
              <Image
                src={personalInfo.profileImage}
                alt="Profile Preview"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-foreground">
                {personalInfo.firstName} {personalInfo.lastName}
              </h4>
              <p className="text-sm text-muted-foreground">Event Organizer</p>
              <p className="text-sm text-foreground mt-2 line-clamp-3">
                {personalInfo.bio}
              </p>
              <div className="flex items-center space-x-4 mt-3">
                {personalInfo.website && (
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <Icon name="Globe" size={12} />
                    <span>Website</span>
                  </div>
                )}
                {personalInfo.linkedin && (
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <Icon name="Linkedin" size={12} />
                    <span>LinkedIn</span>
                  </div>
                )}
                {personalInfo.twitter && (
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <Icon name="Twitter" size={12} />
                    <span>Twitter</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoTab;