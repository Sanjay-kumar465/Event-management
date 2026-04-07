import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TestCredentials = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const credentials = [
    {
      role: 'Admin',
      email: 'admin@eventhub.com',
      password: 'admin123',
      description: 'Full system access with all permissions'
    },
    {
      role: 'Event Organizer',
      email: 'organizer@eventhub.com',
      password: 'organizer123',
      description: 'Create and manage events, view analytics'
    },
    {
      role: 'Event Manager',
      email: 'manager@eventhub.com',
      password: 'manager123',
      description: 'Manage attendees and event operations'
    }
  ];

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="bg-card rounded-lg card-shadow border border-border overflow-hidden">
        {/* Toggle Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full px-4 py-3 flex items-center justify-between bg-muted hover:bg-muted/80 transition-colors duration-150"
        >
          <div className="flex items-center space-x-2">
            <Icon name="Key" size={16} />
            <span className="text-sm font-medium text-muted-foreground">
              Test Credentials
            </span>
          </div>
          <Icon 
            name={isExpanded ? "ChevronUp" : "ChevronDown"} 
            size={16} 
            className="text-muted-foreground"
          />
        </button>

        {/* Credentials List */}
        {isExpanded && (
          <div className="p-4 space-y-4 max-w-sm">
            <p className="text-xs text-muted-foreground mb-3">
              Use these credentials to test different user roles:
            </p>
            
            {credentials.map((cred, index) => (
              <div key={index} className="space-y-2 pb-3 border-b border-border last:border-b-0 last:pb-0">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-card-foreground">
                    {cred.role}
                  </span>
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center justify-between group">
                    <span className="text-xs text-muted-foreground font-mono">
                      {cred.email}
                    </span>
                    <button
                      onClick={() => copyToClipboard(cred.email)}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-muted rounded transition-all duration-150"
                    >
                      <Icon name="Copy" size={12} />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between group">
                    <span className="text-xs text-muted-foreground font-mono">
                      {cred.password}
                    </span>
                    <button
                      onClick={() => copyToClipboard(cred.password)}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-muted rounded transition-all duration-150"
                    >
                      <Icon name="Copy" size={12} />
                    </button>
                  </div>
                </div>
                
                <p className="text-xs text-muted-foreground/80">
                  {cred.description}
                </p>
              </div>
            ))}
            
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground">
                Click the copy icons to copy credentials to clipboard
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestCredentials;