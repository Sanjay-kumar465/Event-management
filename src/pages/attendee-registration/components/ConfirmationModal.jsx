import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ConfirmationModal = ({ isOpen, onClose, registrationData, eventData }) => {
  if (!isOpen) return null;

  const handleAddToCalendar = () => {
    const startDate = new Date(eventData.dateTime);
    const endDate = new Date(startDate.getTime() + (8 * 60 * 60 * 1000)); // 8 hours later
    
    const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventData.title)}&dates=${startDate.toISOString().replace(/[-:]/g, '').split('.')[0]}Z/${endDate.toISOString().replace(/[-:]/g, '').split('.')[0]}Z&details=${encodeURIComponent(eventData.description)}&location=${encodeURIComponent(eventData.venue + ', ' + eventData.address)}`;
    
    window.open(calendarUrl, '_blank');
  };

  const handleShare = (platform) => {
    const shareText = `I just registered for ${eventData.title}! Join me at this amazing event.`;
    const shareUrl = window.location.href;
    
    let url = '';
    switch (platform) {
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case 'linkedin':
        url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
        break;
      default:
        return;
    }
    
    window.open(url, '_blank', 'width=600,height=400');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-card rounded-lg modal-shadow max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Success Icon */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="CheckCircle" size={32} className="text-success" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Registration Successful!</h2>
            <p className="text-muted-foreground">
              You're all set for {eventData.title}
            </p>
          </div>

          {/* Registration Details */}
          <div className="bg-muted rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-foreground mb-3">Registration Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Registration ID:</span>
                <span className="font-medium text-foreground">#{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name:</span>
                <span className="font-medium text-foreground">{registrationData.firstName} {registrationData.lastName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Email:</span>
                <span className="font-medium text-foreground">{registrationData.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Organization:</span>
                <span className="font-medium text-foreground">{registrationData.organization}</span>
              </div>
            </div>
          </div>

          {/* Event Details */}
          <div className="bg-muted rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-foreground mb-3">Event Information</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Icon name="Calendar" size={16} className="text-accent" />
                <div>
                  <p className="text-sm font-medium text-foreground">{eventData.date}</p>
                  <p className="text-xs text-muted-foreground">{eventData.time}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="MapPin" size={16} className="text-accent" />
                <div>
                  <p className="text-sm font-medium text-foreground">{eventData.venue}</p>
                  <p className="text-xs text-muted-foreground">{eventData.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="mb-6">
            <h3 className="font-semibold text-foreground mb-3">What's Next?</h3>
            <div className="space-y-2">
              <div className="flex items-start space-x-3">
                <Icon name="Mail" size={16} className="text-accent mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Check Your Email</p>
                  <p className="text-xs text-muted-foreground">Confirmation and event details sent to {registrationData.email}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Icon name="Calendar" size={16} className="text-accent mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Add to Calendar</p>
                  <p className="text-xs text-muted-foreground">Don't forget to mark your calendar</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Icon name="Share" size={16} className="text-accent mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Share with Friends</p>
                  <p className="text-xs text-muted-foreground">Invite others to join this amazing event</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              variant="default"
              fullWidth
              iconName="Calendar"
              iconPosition="left"
              onClick={handleAddToCalendar}
            >
              Add to Calendar
            </Button>
            
            <div className="grid grid-cols-3 gap-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Twitter"
                iconPosition="left"
                onClick={() => handleShare('twitter')}
              >
                Twitter
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="Facebook"
                iconPosition="left"
                onClick={() => handleShare('facebook')}
              >
                Facebook
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="Linkedin"
                iconPosition="left"
                onClick={() => handleShare('linkedin')}
              >
                LinkedIn
              </Button>
            </div>
            
            <Button
              variant="ghost"
              fullWidth
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;