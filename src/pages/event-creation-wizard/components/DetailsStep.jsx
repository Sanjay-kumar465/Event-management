import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const DetailsStep = ({ formData, updateFormData, errors }) => {
  const [speakers, setSpeakers] = useState(formData.speakers || []);
  const [agendaItems, setAgendaItems] = useState(formData.agendaItems || []);

  const addSpeaker = () => {
    const newSpeaker = {
      id: Date.now(),
      name: '',
      title: '',
      bio: '',
      image: ''
    };
    const updatedSpeakers = [...speakers, newSpeaker];
    setSpeakers(updatedSpeakers);
    updateFormData({ speakers: updatedSpeakers });
  };

  const updateSpeaker = (id, field, value) => {
    const updatedSpeakers = speakers.map(speaker =>
      speaker.id === id ? { ...speaker, [field]: value } : speaker
    );
    setSpeakers(updatedSpeakers);
    updateFormData({ speakers: updatedSpeakers });
  };

  const removeSpeaker = (id) => {
    const updatedSpeakers = speakers.filter(speaker => speaker.id !== id);
    setSpeakers(updatedSpeakers);
    updateFormData({ speakers: updatedSpeakers });
  };

  const addAgendaItem = () => {
    const newItem = {
      id: Date.now(),
      time: '',
      title: '',
      description: '',
      speaker: ''
    };
    const updatedAgenda = [...agendaItems, newItem];
    setAgendaItems(updatedAgenda);
    updateFormData({ agendaItems: updatedAgenda });
  };

  const updateAgendaItem = (id, field, value) => {
    const updatedAgenda = agendaItems.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    );
    setAgendaItems(updatedAgenda);
    updateFormData({ agendaItems: updatedAgenda });
  };

  const removeAgendaItem = (id) => {
    const updatedAgenda = agendaItems.filter(item => item.id !== id);
    setAgendaItems(updatedAgenda);
    updateFormData({ agendaItems: updatedAgenda });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="FileText" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-foreground">Event Details</h3>
          <p className="text-sm text-muted-foreground">Add comprehensive information about your event</p>
        </div>
      </div>

      {/* Event Description */}
      <div className="space-y-4">
        <h4 className="text-lg font-medium text-foreground">Event Description</h4>
        
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Full Description
          </label>
          <textarea
            className="w-full min-h-32 px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-vertical"
            placeholder="Provide a detailed description of your event, including what attendees can expect, key highlights, and any special features..."
            value={formData.fullDescription || ''}
            onChange={(e) => updateFormData({ fullDescription: e.target.value })}
            rows={6}
          />
          <p className="text-xs text-muted-foreground mt-1">
            {formData.fullDescription?.length || 0} characters
          </p>
        </div>

        <Input
          label="Event Image URL"
          type="url"
          placeholder="https://example.com/event-image.jpg"
          value={formData.eventImage || ''}
          onChange={(e) => updateFormData({ eventImage: e.target.value })}
          description="Add a compelling image that represents your event"
        />

        {formData.eventImage && (
          <div className="mt-4">
            <p className="text-sm font-medium text-foreground mb-2">Image Preview:</p>
            <div className="w-full max-w-md h-48 rounded-lg overflow-hidden border border-border">
              <Image 
                src={formData.eventImage} 
                alt="Event preview" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}
      </div>

      {/* Speakers Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-lg font-medium text-foreground">Speakers & Presenters</h4>
          <Button variant="outline" onClick={addSpeaker} iconName="Plus" iconPosition="left">
            Add Speaker
          </Button>
        </div>

        {speakers.length === 0 ? (
          <div className="text-center py-8 border-2 border-dashed border-border rounded-lg">
            <Icon name="Users" size={32} className="text-muted-foreground mx-auto mb-2" />
            <p className="text-muted-foreground">No speakers added yet</p>
            <p className="text-sm text-muted-foreground">Add speakers to showcase your event's expertise</p>
          </div>
        ) : (
          <div className="space-y-4">
            {speakers.map((speaker) => (
              <div key={speaker.id} className="bg-muted/50 rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h5 className="font-medium text-foreground">Speaker {speakers.indexOf(speaker) + 1}</h5>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => removeSpeaker(speaker.id)}
                    iconName="Trash2"
                  >
                    Remove
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Speaker Name"
                    type="text"
                    placeholder="John Doe"
                    value={speaker.name}
                    onChange={(e) => updateSpeaker(speaker.id, 'name', e.target.value)}
                    required
                  />
                  
                  <Input
                    label="Title/Position"
                    type="text"
                    placeholder="CEO, Tech Company"
                    value={speaker.title}
                    onChange={(e) => updateSpeaker(speaker.id, 'title', e.target.value)}
                  />
                </div>

                <Input
                  label="Speaker Image URL"
                  type="url"
                  placeholder="https://example.com/speaker-photo.jpg"
                  value={speaker.image}
                  onChange={(e) => updateSpeaker(speaker.id, 'image', e.target.value)}
                />

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Bio
                  </label>
                  <textarea
                    className="w-full min-h-20 px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-vertical"
                    placeholder="Brief biography and credentials..."
                    value={speaker.bio}
                    onChange={(e) => updateSpeaker(speaker.id, 'bio', e.target.value)}
                    rows={3}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Agenda Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-lg font-medium text-foreground">Event Agenda</h4>
          <Button variant="outline" onClick={addAgendaItem} iconName="Plus" iconPosition="left">
            Add Agenda Item
          </Button>
        </div>

        {agendaItems.length === 0 ? (
          <div className="text-center py-8 border-2 border-dashed border-border rounded-lg">
            <Icon name="Clock" size={32} className="text-muted-foreground mx-auto mb-2" />
            <p className="text-muted-foreground">No agenda items added yet</p>
            <p className="text-sm text-muted-foreground">Create a schedule to help attendees plan their time</p>
          </div>
        ) : (
          <div className="space-y-4">
            {agendaItems.map((item) => (
              <div key={item.id} className="bg-muted/50 rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h5 className="font-medium text-foreground">Agenda Item {agendaItems.indexOf(item) + 1}</h5>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => removeAgendaItem(item.id)}
                    iconName="Trash2"
                  >
                    Remove
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="Time"
                    type="time"
                    value={item.time}
                    onChange={(e) => updateAgendaItem(item.id, 'time', e.target.value)}
                    required
                  />
                  
                  <div className="md:col-span-2">
                    <Input
                      label="Session Title"
                      type="text"
                      placeholder="Opening Keynote"
                      value={item.title}
                      onChange={(e) => updateAgendaItem(item.id, 'title', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <Input
                  label="Speaker/Presenter"
                  type="text"
                  placeholder="Speaker name (optional)"
                  value={item.speaker}
                  onChange={(e) => updateAgendaItem(item.id, 'speaker', e.target.value)}
                />

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Description
                  </label>
                  <textarea
                    className="w-full min-h-20 px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-vertical"
                    placeholder="Brief description of this session..."
                    value={item.description}
                    onChange={(e) => updateAgendaItem(item.id, 'description', e.target.value)}
                    rows={2}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Additional Information */}
      <div className="space-y-4">
        <h4 className="text-lg font-medium text-foreground">Additional Information</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Event Website"
            type="url"
            placeholder="https://yourevent.com"
            value={formData.eventWebsite || ''}
            onChange={(e) => updateFormData({ eventWebsite: e.target.value })}
            description="Link to your event's official website"
          />

          <Input
            label="Contact Email"
            type="email"
            placeholder="info@yourevent.com"
            value={formData.contactEmail || ''}
            onChange={(e) => updateFormData({ contactEmail: e.target.value })}
            description="Contact email for attendee inquiries"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Special Instructions
          </label>
          <textarea
            className="w-full min-h-24 px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-vertical"
            placeholder="Any special instructions for attendees (dress code, what to bring, parking information, etc.)"
            value={formData.specialInstructions || ''}
            onChange={(e) => updateFormData({ specialInstructions: e.target.value })}
            rows={4}
          />
        </div>
      </div>
    </div>
  );
};

export default DetailsStep;