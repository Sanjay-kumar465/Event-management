import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const RegistrationForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    organization: '',
    jobTitle: '',
    dietaryRestrictions: '',
    sessionPreferences: [],
    networkingInterests: [],
    emergencyContact: '',
    emergencyPhone: '',
    agreeToTerms: false,
    subscribeNewsletter: false
  });

  const [errors, setErrors] = useState({});

  const sessionOptions = [
    { value: 'keynote', label: 'Keynote Presentations' },
    { value: 'workshops', label: 'Interactive Workshops' },
    { value: 'panels', label: 'Panel Discussions' },
    { value: 'networking', label: 'Networking Sessions' },
    { value: 'exhibitions', label: 'Exhibition Tours' }
  ];

  const networkingOptions = [
    { value: 'technology', label: 'Technology & Innovation' },
    { value: 'business', label: 'Business Development' },
    { value: 'marketing', label: 'Marketing & Sales' },
    { value: 'leadership', label: 'Leadership & Management' },
    { value: 'startups', label: 'Startups & Entrepreneurship' }
  ];

  const dietaryOptions = [
    { value: 'none', label: 'No restrictions' },
    { value: 'vegetarian', label: 'Vegetarian' },
    { value: 'vegan', label: 'Vegan' },
    { value: 'gluten-free', label: 'Gluten-free' },
    { value: 'dairy-free', label: 'Dairy-free' },
    { value: 'other', label: 'Other (please specify)' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.organization.trim()) newErrors.organization = 'Organization is required';
    if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms and conditions';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="bg-card rounded-lg card-shadow p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="UserPlus" size={24} className="text-accent" />
        <h2 className="text-xl font-semibold text-foreground">Registration Information</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <div>
          <h3 className="text-lg font-medium text-foreground mb-4">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="First Name"
              type="text"
              placeholder="Enter your first name"
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
              error={errors.firstName}
              required
            />
            <Input
              label="Last Name"
              type="text"
              placeholder="Enter your last name"
              value={formData.lastName}
              onChange={(e) => handleInputChange('lastName', e.target.value)}
              error={errors.lastName}
              required
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <Input
              label="Email Address"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              error={errors.email}
              required
            />
            <Input
              label="Phone Number"
              type="tel"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              error={errors.phone}
              required
            />
          </div>
        </div>

        {/* Professional Information */}
        <div>
          <h3 className="text-lg font-medium text-foreground mb-4">Professional Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Organization"
              type="text"
              placeholder="Enter your organization"
              value={formData.organization}
              onChange={(e) => handleInputChange('organization', e.target.value)}
              error={errors.organization}
              required
            />
            <Input
              label="Job Title"
              type="text"
              placeholder="Enter your job title"
              value={formData.jobTitle}
              onChange={(e) => handleInputChange('jobTitle', e.target.value)}
            />
          </div>
        </div>

        {/* Event Preferences */}
        <div>
          <h3 className="text-lg font-medium text-foreground mb-4">Event Preferences</h3>
          <div className="space-y-4">
            <Select
              label="Dietary Restrictions"
              placeholder="Select dietary restrictions"
              options={dietaryOptions}
              value={formData.dietaryRestrictions}
              onChange={(value) => handleInputChange('dietaryRestrictions', value)}
            />
            
            <Select
              label="Session Preferences"
              description="Select sessions you're most interested in"
              placeholder="Choose your preferred sessions"
              options={sessionOptions}
              value={formData.sessionPreferences}
              onChange={(value) => handleInputChange('sessionPreferences', value)}
              multiple
              searchable
            />
            
            <Select
              label="Networking Interests"
              description="Help us connect you with like-minded attendees"
              placeholder="Select your networking interests"
              options={networkingOptions}
              value={formData.networkingInterests}
              onChange={(value) => handleInputChange('networkingInterests', value)}
              multiple
              searchable
            />
          </div>
        </div>

        {/* Emergency Contact */}
        <div>
          <h3 className="text-lg font-medium text-foreground mb-4">Emergency Contact</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Emergency Contact Name"
              type="text"
              placeholder="Enter emergency contact name"
              value={formData.emergencyContact}
              onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
            />
            <Input
              label="Emergency Contact Phone"
              type="tel"
              placeholder="Enter emergency contact phone"
              value={formData.emergencyPhone}
              onChange={(e) => handleInputChange('emergencyPhone', e.target.value)}
            />
          </div>
        </div>

        {/* Terms and Conditions */}
        <div className="space-y-4">
          <Checkbox
            label="I agree to the Terms and Conditions and Privacy Policy"
            checked={formData.agreeToTerms}
            onChange={(e) => handleInputChange('agreeToTerms', e.target.checked)}
            error={errors.agreeToTerms}
            required
          />
          
          <Checkbox
            label="Subscribe to event updates and newsletter"
            description="Receive updates about this event and future events"
            checked={formData.subscribeNewsletter}
            onChange={(e) => handleInputChange('subscribeNewsletter', e.target.checked)}
          />
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <Button
            type="submit"
            variant="default"
            size="lg"
            loading={loading}
            fullWidth
            iconName="UserPlus"
            iconPosition="left"
          >
            Complete Registration
          </Button>
        </div>
      </form>
    </div>
  );
};

export default RegistrationForm;