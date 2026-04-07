import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const BasicInfoStep = ({ formData, updateFormData, errors }) => {
  const eventTypes = [
    { value: 'conference', label: 'Conference' },
    { value: 'workshop', label: 'Workshop' },
    { value: 'seminar', label: 'Seminar' },
    { value: 'networking', label: 'Networking Event' },
    { value: 'webinar', label: 'Webinar' },
    { value: 'trade-show', label: 'Trade Show' },
    { value: 'product-launch', label: 'Product Launch' },
    { value: 'corporate', label: 'Corporate Event' },
    { value: 'social', label: 'Social Event' },
    { value: 'fundraiser', label: 'Fundraiser' }
  ];

  const timezones = [
    { value: 'EST', label: 'Eastern Standard Time (EST)' },
    { value: 'CST', label: 'Central Standard Time (CST)' },
    { value: 'MST', label: 'Mountain Standard Time (MST)' },
    { value: 'PST', label: 'Pacific Standard Time (PST)' },
    { value: 'UTC', label: 'Coordinated Universal Time (UTC)' }
  ];

  const venues = [
    { value: 'convention-center', label: 'Downtown Convention Center' },
    { value: 'hotel-ballroom', label: 'Grand Hotel Ballroom' },
    { value: 'conference-hall', label: 'Tech Conference Hall' },
    { value: 'university-auditorium', label: 'University Auditorium' },
    { value: 'virtual', label: 'Virtual Event' },
    { value: 'hybrid', label: 'Hybrid (In-person + Virtual)' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Info" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-foreground">Basic Information</h3>
          <p className="text-sm text-muted-foreground">Set up the fundamental details of your event</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="lg:col-span-2">
          <Input
            label="Event Name"
            type="text"
            placeholder="Enter your event name"
            value={formData.eventName || ''}
            onChange={(e) => updateFormData({ eventName: e.target.value })}
            error={errors.eventName}
            required
            description="Choose a clear, descriptive name that attendees will easily recognize"
          />
        </div>

        <Select
          label="Event Type"
          placeholder="Select event type"
          options={eventTypes}
          value={formData.eventType || ''}
          onChange={(value) => updateFormData({ eventType: value })}
          error={errors.eventType}
          required
          description="This helps us customize features for your event"
        />

        <Select
          label="Venue"
          placeholder="Select venue"
          options={venues}
          value={formData.venue || ''}
          onChange={(value) => updateFormData({ venue: value })}
          error={errors.venue}
          required
          searchable
        />

        <Input
          label="Start Date"
          type="date"
          value={formData.startDate || ''}
          onChange={(e) => updateFormData({ startDate: e.target.value })}
          error={errors.startDate}
          required
          min={new Date().toISOString().split('T')[0]}
        />

        <Input
          label="End Date"
          type="date"
          value={formData.endDate || ''}
          onChange={(e) => updateFormData({ endDate: e.target.value })}
          error={errors.endDate}
          required
          min={formData.startDate || new Date().toISOString().split('T')[0]}
        />

        <Input
          label="Start Time"
          type="time"
          value={formData.startTime || ''}
          onChange={(e) => updateFormData({ startTime: e.target.value })}
          error={errors.startTime}
          required
        />

        <Input
          label="End Time"
          type="time"
          value={formData.endTime || ''}
          onChange={(e) => updateFormData({ endTime: e.target.value })}
          error={errors.endTime}
          required
        />

        <Select
          label="Timezone"
          placeholder="Select timezone"
          options={timezones}
          value={formData.timezone || ''}
          onChange={(value) => updateFormData({ timezone: value })}
          error={errors.timezone}
          required
        />

        <Input
          label="Expected Attendees"
          type="number"
          placeholder="e.g., 100"
          value={formData.expectedAttendees || ''}
          onChange={(e) => updateFormData({ expectedAttendees: e.target.value })}
          error={errors.expectedAttendees}
          min="1"
          max="10000"
          description="Approximate number of attendees"
        />

        <div className="lg:col-span-2">
          <Input
            label="Event Location"
            type="text"
            placeholder="Enter full address or location details"
            value={formData.location || ''}
            onChange={(e) => updateFormData({ location: e.target.value })}
            error={errors.location}
            description="Full address including city, state, and zip code"
          />
        </div>

        <div className="lg:col-span-2">
          <Input
            label="Short Description"
            type="text"
            placeholder="Brief description of your event (max 150 characters)"
            value={formData.shortDescription || ''}
            onChange={(e) => updateFormData({ shortDescription: e.target.value })}
            error={errors.shortDescription}
            maxLength="150"
            description={`${formData.shortDescription?.length || 0}/150 characters`}
          />
        </div>
      </div>
    </div>
  );
};

export default BasicInfoStep;