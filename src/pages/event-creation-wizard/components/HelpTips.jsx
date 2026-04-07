import React from 'react';
import Icon from '../../../components/AppIcon';

const HelpTips = ({ currentStep }) => {
  const stepTips = {
    1: {
      title: "Getting Started",
      tips: [
        "Choose a clear, descriptive event name that attendees will easily recognize",
        "Select the most appropriate event type to help us customize features",
        "Double-check your date and time - these are critical for attendee planning",
        "Consider your timezone carefully, especially for virtual or hybrid events"
      ]
    },
    2: {
      title: "Event Details",
      tips: [
        "Write a compelling description that highlights key benefits for attendees",
        "Add high-quality images to make your event more appealing",
        "Include notable speakers to build credibility and attract attendees",
        "Create a detailed agenda to help attendees understand the value"
      ]
    },
    3: {
      title: "Registration Setup",
      tips: [
        "Set realistic capacity limits based on your venue or platform",
        "Consider early bird pricing to encourage early registrations",
        "Only collect essential information - long forms reduce completion rates",
        "Enable waitlists for popular events to capture additional interest"
      ]
    },
    4: {
      title: "Promotion Strategy",
      tips: [
        "Create compelling social media content to maximize reach",
        "Use email marketing to reach your existing network",
        "Partner with relevant organizations for cross-promotion",
        "Consider paid advertising for larger events"
      ]
    },
    5: {
      title: "Payment Processing",
      tips: [
        "Choose secure, trusted payment processors",
        "Clearly communicate refund and cancellation policies",
        "Consider offering multiple payment methods",
        "Test the payment flow before launching"
      ]
    },
    6: {
      title: "Final Review",
      tips: [
        "Review all information for accuracy and completeness",
        "Test registration flow from an attendee\'s perspective",
        "Ensure all contact information is correct",
        "Have a backup plan for technical issues"
      ]
    }
  };

  const currentTips = stepTips[currentStep];

  if (!currentTips) return null;

  return (
    <div className="bg-accent/5 border border-accent/20 rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
          <Icon name="Lightbulb" size={16} className="text-accent" />
        </div>
        <h4 className="text-lg font-semibold text-foreground">{currentTips.title}</h4>
      </div>

      <div className="space-y-3">
        {currentTips.tips.map((tip, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-sm text-muted-foreground leading-relaxed">{tip}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-accent/10">
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="HelpCircle" size={14} />
          <span>Need help? Contact our support team at support@eventhub.com</span>
        </div>
      </div>
    </div>
  );
};

export default HelpTips;