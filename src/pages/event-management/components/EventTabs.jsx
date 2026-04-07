import React from 'react';
import Icon from '../../../components/AppIcon';

const EventTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'attendees', label: 'Attendees', icon: 'Users' },
    { id: 'schedule', label: 'Schedule', icon: 'Calendar' },
    { id: 'promotion', label: 'Promotion', icon: 'Megaphone' },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' }
  ];

  return (
    <div className="border-b border-border bg-card">
      <div className="flex space-x-8 px-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors duration-150 ${
              activeTab === tab.id
                ? 'border-accent text-accent' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground/50'
            }`}
          >
            <Icon name={tab.icon} size={16} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default EventTabs;