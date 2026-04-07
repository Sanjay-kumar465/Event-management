import React from 'react';
import Button from '../../../components/ui/Button';

const QuickActions = ({ onSendUpdate, onCheckInAttendees, onExportData, onEditEvent }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 card-shadow">
      <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
      <div className="space-y-3">
        <Button
          variant="default"
          fullWidth
          iconName="Send"
          iconPosition="left"
          onClick={onSendUpdate}
        >
          Send Update to Attendees
        </Button>
        <Button
          variant="outline"
          fullWidth
          iconName="UserCheck"
          iconPosition="left"
          onClick={onCheckInAttendees}
        >
          Bulk Check-in
        </Button>
        <Button
          variant="outline"
          fullWidth
          iconName="Download"
          iconPosition="left"
          onClick={onExportData}
        >
          Export Attendee Data
        </Button>
        <Button
          variant="secondary"
          fullWidth
          iconName="Edit"
          iconPosition="left"
          onClick={onEditEvent}
        >
          Edit Event Details
        </Button>
      </div>
    </div>
  );
};

export default QuickActions;