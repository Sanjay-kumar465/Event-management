import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EventSchedule = ({ schedule, onUpdateSchedule }) => {
  const [selectedSession, setSelectedSession] = useState(null);

  const formatTime = (time) => {
    return new Date(`2024-01-01T${time}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getSessionTypeColor = (type) => {
    const colorMap = {
      'keynote': 'bg-purple-100 text-purple-800 border-purple-200',
      'workshop': 'bg-blue-100 text-blue-800 border-blue-200',
      'panel': 'bg-green-100 text-green-800 border-green-200',
      'networking': 'bg-orange-100 text-orange-800 border-orange-200',
      'break': 'bg-gray-100 text-gray-800 border-gray-200'
    };
    return colorMap[type] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  return (
    <div className="space-y-6">
      {/* Schedule Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Event Schedule</h3>
        <Button
          variant="outline"
          iconName="Plus"
          iconPosition="left"
          onClick={() => onUpdateSchedule('add')}
        >
          Add Session
        </Button>
      </div>

      {/* Schedule Timeline */}
      <div className="bg-card border border-border rounded-lg card-shadow">
        <div className="p-6">
          <div className="space-y-4">
            {schedule.map((session, index) => (
              <div
                key={session.id}
                className={`relative flex items-start space-x-4 p-4 rounded-lg border cursor-pointer transition-colors duration-150 ${
                  selectedSession?.id === session.id
                    ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50 hover:bg-muted/30'
                }`}
                onClick={() => setSelectedSession(session)}
              >
                {/* Timeline Line */}
                {index < schedule.length - 1 && (
                  <div className="absolute left-8 top-16 w-0.5 h-8 bg-border"></div>
                )}

                {/* Time */}
                <div className="flex-shrink-0 w-20">
                  <div className="text-sm font-medium text-foreground">
                    {formatTime(session.startTime)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {session.duration}
                  </div>
                </div>

                {/* Session Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="text-sm font-medium text-foreground truncate">
                      {session.title}
                    </h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getSessionTypeColor(session.type)}`}>
                      {session.type}
                    </span>
                  </div>
                  
                  {session.speaker && (
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="User" size={14} className="text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{session.speaker}</span>
                    </div>
                  )}
                  
                  {session.location && (
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="MapPin" size={14} className="text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{session.location}</span>
                    </div>
                  )}
                  
                  {session.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {session.description}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex-shrink-0">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="MoreHorizontal"
                    onClick={(e) => {
                      e.stopPropagation();
                      onUpdateSchedule('edit', session);
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Session Details Panel */}
      {selectedSession && (
        <div className="bg-card border border-border rounded-lg p-6 card-shadow">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold text-foreground">{selectedSession.title}</h4>
            <Button
              variant="ghost"
              size="sm"
              iconName="X"
              onClick={() => setSelectedSession(null)}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Time</label>
              <p className="text-sm text-foreground">
                {formatTime(selectedSession.startTime)} - {formatTime(selectedSession.endTime)}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Duration</label>
              <p className="text-sm text-foreground">{selectedSession.duration}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Speaker</label>
              <p className="text-sm text-foreground">{selectedSession.speaker || 'TBD'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Location</label>
              <p className="text-sm text-foreground">{selectedSession.location || 'TBD'}</p>
            </div>
          </div>
          
          {selectedSession.description && (
            <div className="mb-4">
              <label className="text-sm font-medium text-muted-foreground">Description</label>
              <p className="text-sm text-foreground mt-1">{selectedSession.description}</p>
            </div>
          )}
          
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Edit"
              onClick={() => onUpdateSchedule('edit', selectedSession)}
            >
              Edit Session
            </Button>
            <Button
              variant="destructive"
              size="sm"
              iconName="Trash2"
              onClick={() => onUpdateSchedule('delete', selectedSession)}
            >
              Delete Session
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventSchedule;