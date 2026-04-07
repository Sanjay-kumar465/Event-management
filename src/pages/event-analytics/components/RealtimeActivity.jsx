import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const RealtimeActivity = () => {
  const [activities, setActivities] = useState([]);
  const [isLive, setIsLive] = useState(true);

  const activityTypes = {
    registration: { icon: 'UserPlus', color: 'text-success', bg: 'bg-success/10' },
    payment: { icon: 'CreditCard', color: 'text-accent', bg: 'bg-accent/10' },
    social: { icon: 'Share2', color: 'text-purple-500', bg: 'bg-purple-500/10' },
    email: { icon: 'Mail', color: 'text-orange-500', bg: 'bg-orange-500/10' },
    visit: { icon: 'Eye', color: 'text-blue-500', bg: 'bg-blue-500/10' }
  };

  const generateMockActivity = () => {
    const types = Object.keys(activityTypes);
    const randomType = types[Math.floor(Math.random() * types.length)];
    
    const messages = {
      registration: [
        "New registration from Sarah Johnson",
        "John Smith completed registration",
        "Maria Garcia registered for VIP ticket",
        "David Wilson signed up for early bird"
      ],
      payment: [
        "Payment completed: $299 from Alex Chen",
        "Transaction successful: $149 from Lisa Park",
        "Payment received: $499 from Michael Brown",
        "Refund processed: $199 to Emma Davis"
      ],
      social: [
        "Event shared on LinkedIn by @techpro",
        "New mention on Twitter: @eventlover",
        "Facebook post liked 25 times",
        "Instagram story shared by @businessnetwork"
      ],
      email: [
        "Email campaign opened by 45 recipients",
        "Newsletter clicked by 12 subscribers",
        "Reminder email sent to 234 attendees",
        "Welcome email delivered to new registrants"
      ],
      visit: [
        "Event page viewed from San Francisco",
        "Registration page visited from New York",
        "Speaker profile viewed from London",
        "Schedule page accessed from Toronto"
      ]
    };

    return {
      id: Date.now() + Math.random(),
      type: randomType,
      message: messages[randomType][Math.floor(Math.random() * messages[randomType].length)],
      timestamp: new Date(),
      location: ['San Francisco', 'New York', 'London', 'Toronto', 'Sydney', 'Berlin'][Math.floor(Math.random() * 6)]
    };
  };

  useEffect(() => {
    // Initialize with some activities
    const initialActivities = Array.from({ length: 8 }, () => generateMockActivity());
    setActivities(initialActivities);

    // Simulate real-time updates
    const interval = setInterval(() => {
      if (isLive) {
        const newActivity = generateMockActivity();
        setActivities(prev => [newActivity, ...prev.slice(0, 19)]); // Keep only latest 20
      }
    }, 3000 + Math.random() * 4000); // Random interval between 3-7 seconds

    return () => clearInterval(interval);
  }, [isLive]);

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);

    if (seconds < 60) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return timestamp.toLocaleDateString();
  };

  return (
    <div className="bg-card p-6 rounded-lg border border-border card-shadow">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <h3 className="text-lg font-semibold text-foreground">Real-time Activity</h3>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-success animate-pulse' : 'bg-muted-foreground'}`} />
            <span className="text-xs text-muted-foreground">
              {isLive ? 'Live' : 'Paused'}
            </span>
          </div>
        </div>
        
        <button
          onClick={() => setIsLive(!isLive)}
          className="flex items-center space-x-2 px-3 py-1 text-xs bg-muted hover:bg-muted/80 rounded-md transition-colors"
        >
          <Icon name={isLive ? 'Pause' : 'Play'} size={12} />
          <span>{isLive ? 'Pause' : 'Resume'}</span>
        </button>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {activities.map((activity) => {
          const config = activityTypes[activity.type];
          return (
            <div 
              key={activity.id} 
              className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors animate-fadeIn"
            >
              <div className={`flex-shrink-0 w-8 h-8 rounded-lg ${config.bg} flex items-center justify-center`}>
                <Icon name={config.icon} size={14} className={config.color} />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">{activity.message}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-xs text-muted-foreground">
                    {formatTimeAgo(activity.timestamp)}
                  </span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">
                    {activity.location}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Activity Summary */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {Object.entries(activityTypes).map(([type, config]) => {
            const count = activities.filter(a => a.type === type).length;
            return (
              <div key={type} className="text-center">
                <div className={`w-8 h-8 rounded-lg ${config.bg} flex items-center justify-center mx-auto mb-2`}>
                  <Icon name={config.icon} size={14} className={config.color} />
                </div>
                <div className="text-sm font-medium text-foreground">{count}</div>
                <div className="text-xs text-muted-foreground capitalize">{type}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RealtimeActivity;