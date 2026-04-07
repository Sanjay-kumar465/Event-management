import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EventPreview = ({ formData }) => {
  const formatDate = (dateStr, timeStr) => {
    if (!dateStr) return 'TBD';
    const date = new Date(dateStr);
    const options = { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    };
    const formattedDate = date.toLocaleDateString('en-US', options);
    return timeStr ? `${formattedDate} at ${timeStr}` : formattedDate;
  };

  const getVenueLabel = (venueValue) => {
    const venues = {
      'convention-center': 'Downtown Convention Center',
      'hotel-ballroom': 'Grand Hotel Ballroom',
      'conference-hall': 'Tech Conference Hall',
      'university-auditorium': 'University Auditorium',
      'virtual': 'Virtual Event',
      'hybrid': 'Hybrid (In-person + Virtual)'
    };
    return venues[venueValue] || venueValue;
  };

  const getEventTypeLabel = (typeValue) => {
    const types = {
      'conference': 'Conference',
      'workshop': 'Workshop',
      'seminar': 'Seminar',
      'networking': 'Networking Event',
      'webinar': 'Webinar',
      'trade-show': 'Trade Show',
      'product-launch': 'Product Launch',
      'corporate': 'Corporate Event',
      'social': 'Social Event',
      'fundraiser': 'Fundraiser'
    };
    return types[typeValue] || typeValue;
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-card-foreground flex items-center">
          <Icon name="Eye" size={20} className="mr-2" />
          Live Preview
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          See how your event will appear to attendees
        </p>
      </div>

      <div className="p-6">
        {/* Event Header Image */}
        <div className="w-full h-48 bg-muted rounded-lg mb-6 overflow-hidden">
          {formData.eventImage ? (
            <Image 
              src={formData.eventImage} 
              alt={formData.eventName || 'Event'} 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <Icon name="ImagePlus" size={32} className="text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Event image will appear here</p>
              </div>
            </div>
          )}
        </div>

        {/* Event Title */}
        <h1 className="text-2xl font-bold text-foreground mb-2">
          {formData.eventName || 'Your Event Name'}
        </h1>

        {/* Event Type Badge */}
        {formData.eventType && (
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent mb-4">
            <Icon name="Tag" size={12} className="mr-1" />
            {getEventTypeLabel(formData.eventType)}
          </div>
        )}

        {/* Event Details */}
        <div className="space-y-3 mb-6">
          {/* Date & Time */}
          <div className="flex items-start space-x-3">
            <Icon name="Calendar" size={16} className="text-muted-foreground mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">
                {formatDate(formData.startDate, formData.startTime)}
              </p>
              {formData.endDate && (
                <p className="text-xs text-muted-foreground">
                  Ends: {formatDate(formData.endDate, formData.endTime)}
                </p>
              )}
              {formData.timezone && (
                <p className="text-xs text-muted-foreground">{formData.timezone}</p>
              )}
            </div>
          </div>

          {/* Location */}
          <div className="flex items-start space-x-3">
            <Icon name="MapPin" size={16} className="text-muted-foreground mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">
                {formData.venue ? getVenueLabel(formData.venue) : 'Venue TBD'}
              </p>
              {formData.location && (
                <p className="text-xs text-muted-foreground">{formData.location}</p>
              )}
            </div>
          </div>

          {/* Attendees */}
          {formData.expectedAttendees && (
            <div className="flex items-center space-x-3">
              <Icon name="Users" size={16} className="text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Expected: {formData.expectedAttendees} attendees
              </p>
            </div>
          )}
        </div>

        {/* Description */}
        {formData.shortDescription && (
          <div className="mb-6">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {formData.shortDescription}
            </p>
          </div>
        )}

        {formData.fullDescription && (
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-foreground mb-2">About This Event</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {formData.fullDescription}
            </p>
          </div>
        )}

        {/* Speakers */}
        {formData.speakers && formData.speakers.length > 0 && (
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-foreground mb-3">Featured Speakers</h4>
            <div className="space-y-3">
              {formData.speakers.slice(0, 2).map((speaker, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                    <Icon name="User" size={16} className="text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{speaker.name}</p>
                    <p className="text-xs text-muted-foreground">{speaker.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pricing */}
        {formData.ticketTypes && formData.ticketTypes.length > 0 && (
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-foreground mb-3">Ticket Pricing</h4>
            <div className="space-y-2">
              {formData.ticketTypes.slice(0, 2).map((ticket, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-sm text-foreground">{ticket.name}</span>
                  <span className="text-sm font-semibold text-accent">
                    {ticket.price === 0 ? 'Free' : `$${ticket.price}`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA Button */}
        <Button variant="default" fullWidth className="mt-6">
          Register Now
        </Button>

        {/* Social Sharing */}
        <div className="flex items-center justify-center space-x-4 mt-4 pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground">Share:</p>
          <div className="flex space-x-2">
            <button className="p-1 rounded hover:bg-muted transition-colors">
              <Icon name="Facebook" size={14} className="text-muted-foreground" />
            </button>
            <button className="p-1 rounded hover:bg-muted transition-colors">
              <Icon name="Twitter" size={14} className="text-muted-foreground" />
            </button>
            <button className="p-1 rounded hover:bg-muted transition-colors">
              <Icon name="Linkedin" size={14} className="text-muted-foreground" />
            </button>
            <button className="p-1 rounded hover:bg-muted transition-colors">
              <Icon name="Link" size={14} className="text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventPreview;