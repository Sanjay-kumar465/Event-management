import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const RegistrationStep = ({ formData, updateFormData, errors }) => {
  const [customFields, setCustomFields] = useState(formData.customFields || []);
  const [ticketTypes, setTicketTypes] = useState(formData.ticketTypes || []);

  const fieldTypes = [
    { value: 'text', label: 'Text Input' },
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Phone Number' },
    { value: 'select', label: 'Dropdown' },
    { value: 'checkbox', label: 'Checkbox' },
    { value: 'textarea', label: 'Text Area' },
    { value: 'date', label: 'Date' },
    { value: 'number', label: 'Number' }
  ];

  const addCustomField = () => {
    const newField = {
      id: Date.now(),
      label: '',
      type: 'text',
      required: false,
      options: []
    };
    const updatedFields = [...customFields, newField];
    setCustomFields(updatedFields);
    updateFormData({ customFields: updatedFields });
  };

  const updateCustomField = (id, field, value) => {
    const updatedFields = customFields.map(customField =>
      customField.id === id ? { ...customField, [field]: value } : customField
    );
    setCustomFields(updatedFields);
    updateFormData({ customFields: updatedFields });
  };

  const removeCustomField = (id) => {
    const updatedFields = customFields.filter(field => field.id !== id);
    setCustomFields(updatedFields);
    updateFormData({ customFields: updatedFields });
  };

  const addTicketType = () => {
    const newTicket = {
      id: Date.now(),
      name: '',
      price: 0,
      quantity: '',
      description: '',
      earlyBird: false,
      earlyBirdPrice: 0,
      earlyBirdDeadline: ''
    };
    const updatedTickets = [...ticketTypes, newTicket];
    setTicketTypes(updatedTickets);
    updateFormData({ ticketTypes: updatedTickets });
  };

  const updateTicketType = (id, field, value) => {
    const updatedTickets = ticketTypes.map(ticket =>
      ticket.id === id ? { ...ticket, [field]: value } : ticket
    );
    setTicketTypes(updatedTickets);
    updateFormData({ ticketTypes: updatedTickets });
  };

  const removeTicketType = (id) => {
    const updatedTickets = ticketTypes.filter(ticket => ticket.id !== id);
    setTicketTypes(updatedTickets);
    updateFormData({ ticketTypes: updatedTickets });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Users" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-foreground">Registration Settings</h3>
          <p className="text-sm text-muted-foreground">Configure how attendees will register for your event</p>
        </div>
      </div>

      {/* Basic Registration Settings */}
      <div className="space-y-6">
        <h4 className="text-lg font-medium text-foreground">Basic Settings</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Maximum Attendees"
            type="number"
            placeholder="e.g., 500"
            value={formData.maxAttendees || ''}
            onChange={(e) => updateFormData({ maxAttendees: e.target.value })}
            min="1"
            description="Leave empty for unlimited capacity"
          />

          <Input
            label="Registration Deadline"
            type="datetime-local"
            value={formData.registrationDeadline || ''}
            onChange={(e) => updateFormData({ registrationDeadline: e.target.value })}
            description="When registration closes"
          />
        </div>

        <div className="space-y-4">
          <Checkbox
            label="Require approval for registration"
            checked={formData.requireApproval || false}
            onChange={(e) => updateFormData({ requireApproval: e.target.checked })}
            description="Manually approve each registration before confirming attendance"
          />

          <Checkbox
            label="Allow waitlist when event is full"
            checked={formData.allowWaitlist || false}
            onChange={(e) => updateFormData({ allowWaitlist: e.target.checked })}
            description="Let people join a waitlist if the event reaches capacity"
          />

          <Checkbox
            label="Send confirmation emails"
            checked={formData.sendConfirmationEmails !== false}
            onChange={(e) => updateFormData({ sendConfirmationEmails: e.target.checked })}
            description="Automatically send confirmation emails to registered attendees"
          />
        </div>
      </div>

      {/* Ticket Types */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-lg font-medium text-foreground">Ticket Types</h4>
          <Button variant="outline" onClick={addTicketType} iconName="Plus" iconPosition="left">
            Add Ticket Type
          </Button>
        </div>

        {ticketTypes.length === 0 ? (
          <div className="text-center py-8 border-2 border-dashed border-border rounded-lg">
            <Icon name="Ticket" size={32} className="text-muted-foreground mx-auto mb-2" />
            <p className="text-muted-foreground">No ticket types created yet</p>
            <p className="text-sm text-muted-foreground">Add different ticket types with varying prices and features</p>
          </div>
        ) : (
          <div className="space-y-4">
            {ticketTypes.map((ticket) => (
              <div key={ticket.id} className="bg-muted/50 rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h5 className="font-medium text-foreground">Ticket Type {ticketTypes.indexOf(ticket) + 1}</h5>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => removeTicketType(ticket.id)}
                    iconName="Trash2"
                  >
                    Remove
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="Ticket Name"
                    type="text"
                    placeholder="General Admission"
                    value={ticket.name}
                    onChange={(e) => updateTicketType(ticket.id, 'name', e.target.value)}
                    required
                  />
                  
                  <Input
                    label="Price ($)"
                    type="number"
                    placeholder="0"
                    value={ticket.price}
                    onChange={(e) => updateTicketType(ticket.id, 'price', parseFloat(e.target.value) || 0)}
                    min="0"
                    step="0.01"
                  />

                  <Input
                    label="Available Quantity"
                    type="number"
                    placeholder="100"
                    value={ticket.quantity}
                    onChange={(e) => updateTicketType(ticket.id, 'quantity', e.target.value)}
                    min="1"
                    description="Leave empty for unlimited"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Description
                  </label>
                  <textarea
                    className="w-full min-h-20 px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-vertical"
                    placeholder="What's included with this ticket type..."
                    value={ticket.description}
                    onChange={(e) => updateTicketType(ticket.id, 'description', e.target.value)}
                    rows={2}
                  />
                </div>

                <div className="space-y-4">
                  <Checkbox
                    label="Enable early bird pricing"
                    checked={ticket.earlyBird || false}
                    onChange={(e) => updateTicketType(ticket.id, 'earlyBird', e.target.checked)}
                  />

                  {ticket.earlyBird && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-6">
                      <Input
                        label="Early Bird Price ($)"
                        type="number"
                        placeholder="0"
                        value={ticket.earlyBirdPrice}
                        onChange={(e) => updateTicketType(ticket.id, 'earlyBirdPrice', parseFloat(e.target.value) || 0)}
                        min="0"
                        step="0.01"
                      />

                      <Input
                        label="Early Bird Deadline"
                        type="datetime-local"
                        value={ticket.earlyBirdDeadline}
                        onChange={(e) => updateTicketType(ticket.id, 'earlyBirdDeadline', e.target.value)}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Custom Registration Fields */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-lg font-medium text-foreground">Custom Registration Fields</h4>
          <Button variant="outline" onClick={addCustomField} iconName="Plus" iconPosition="left">
            Add Field
          </Button>
        </div>

        <p className="text-sm text-muted-foreground">
          Add custom fields to collect additional information from attendees beyond the standard name and email.
        </p>

        {customFields.length === 0 ? (
          <div className="text-center py-8 border-2 border-dashed border-border rounded-lg">
            <Icon name="FormInput" size={32} className="text-muted-foreground mx-auto mb-2" />
            <p className="text-muted-foreground">No custom fields added yet</p>
            <p className="text-sm text-muted-foreground">Create custom fields to collect specific information from attendees</p>
          </div>
        ) : (
          <div className="space-y-4">
            {customFields.map((field) => (
              <div key={field.id} className="bg-muted/50 rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h5 className="font-medium text-foreground">Custom Field {customFields.indexOf(field) + 1}</h5>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => removeCustomField(field.id)}
                    iconName="Trash2"
                  >
                    Remove
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Field Label"
                    type="text"
                    placeholder="Company Name"
                    value={field.label}
                    onChange={(e) => updateCustomField(field.id, 'label', e.target.value)}
                    required
                  />
                  
                  <Select
                    label="Field Type"
                    options={fieldTypes}
                    value={field.type}
                    onChange={(value) => updateCustomField(field.id, 'type', value)}
                    required
                  />
                </div>

                <Checkbox
                  label="Required field"
                  checked={field.required || false}
                  onChange={(e) => updateCustomField(field.id, 'required', e.target.checked)}
                />

                {(field.type === 'select' || field.type === 'checkbox') && (
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Options (one per line)
                    </label>
                    <textarea
                      className="w-full min-h-20 px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-vertical"
                      placeholder={`Option 1\nOption 2\nOption 3`}
                      value={field.options?.join('\n') || ''}
                      onChange={(e) => updateCustomField(field.id, 'options', e.target.value.split('\n').filter(opt => opt.trim()))}
                      rows={3}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Registration Form Preview */}
      <div className="space-y-4">
        <h4 className="text-lg font-medium text-foreground">Registration Form Preview</h4>
        
        <div className="bg-card border border-border rounded-lg p-6">
          <h5 className="text-lg font-semibold text-card-foreground mb-4">
            Register for {formData.eventName || 'Your Event'}
          </h5>
          
          <div className="space-y-4">
            {/* Standard Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  First Name *
                </label>
                <div className="w-full h-10 bg-muted rounded-md border border-border"></div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Last Name *
                </label>
                <div className="w-full h-10 bg-muted rounded-md border border-border"></div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Email Address *
              </label>
              <div className="w-full h-10 bg-muted rounded-md border border-border"></div>
            </div>

            {/* Custom Fields Preview */}
            {customFields.map((field) => (
              <div key={field.id}>
                <label className="block text-sm font-medium text-foreground mb-1">
                  {field.label} {field.required && '*'}
                </label>
                <div className={`w-full bg-muted rounded-md border border-border ${
                  field.type === 'textarea' ? 'h-20' : 'h-10'
                }`}></div>
              </div>
            ))}

            {/* Ticket Selection */}
            {ticketTypes.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Select Ticket Type *
                </label>
                <div className="space-y-2">
                  {ticketTypes.map((ticket) => (
                    <div key={ticket.id} className="flex items-center justify-between p-3 border border-border rounded-md">
                      <div>
                        <span className="font-medium">{ticket.name}</span>
                        {ticket.description && (
                          <p className="text-sm text-muted-foreground">{ticket.description}</p>
                        )}
                      </div>
                      <span className="font-semibold text-accent">
                        {ticket.price === 0 ? 'Free' : `$${ticket.price}`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Button variant="default" fullWidth disabled>
              Register Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationStep;