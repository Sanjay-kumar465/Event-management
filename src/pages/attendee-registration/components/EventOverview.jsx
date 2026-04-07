import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const EventOverview = ({ event }) => {
  return (
    <div className="bg-card rounded-lg card-shadow p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-6">
        {/* Event Image */}
        <div className="w-full lg:w-48 h-48 lg:h-32 rounded-lg overflow-hidden mb-4 lg:mb-0 flex-shrink-0">
          <Image
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Event Details */}
        <div className="flex-1">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
            {event.title}
          </h1>
          <p className="text-muted-foreground mb-4 line-clamp-2">
            {event.description}
          </p>

          {/* Event Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Icon name="Calendar" size={20} className="text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Date & Time</p>
                <p className="font-medium text-foreground">{event.date}</p>
                <p className="text-sm text-muted-foreground">{event.time}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Icon name="MapPin" size={20} className="text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium text-foreground">{event.venue}</p>
                <p className="text-sm text-muted-foreground">{event.address}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Icon name="Users" size={20} className="text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Attendees</p>
                <p className="font-medium text-foreground">{event.attendeeCount} registered</p>
                <p className="text-sm text-muted-foreground">of {event.capacity} capacity</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Icon name="Clock" size={20} className="text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="font-medium text-foreground">{event.duration}</p>
                <p className="text-sm text-muted-foreground">Full day event</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Event Highlights */}
      <div className="mt-6 pt-6 border-t border-border">
        <h3 className="text-lg font-semibold text-foreground mb-3">Event Highlights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {event.highlights.map((highlight, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Icon name="Check" size={16} className="text-success" />
              <span className="text-sm text-foreground">{highlight}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EventOverview;