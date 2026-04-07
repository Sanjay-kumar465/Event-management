import React from 'react';
import Icon from '../../../components/AppIcon';

const EventOverviewCard = ({ title, value, change, changeType, icon, color = 'blue' }) => {
  const getColorClasses = () => {
    switch (color) {
      case 'green':
        return 'bg-emerald-50 text-emerald-600 border-emerald-200';
      case 'orange':
        return 'bg-amber-50 text-amber-600 border-amber-200';
      case 'red':
        return 'bg-red-50 text-red-600 border-red-200';
      case 'purple':
        return 'bg-purple-50 text-purple-600 border-purple-200';
      default:
        return 'bg-blue-50 text-blue-600 border-blue-200';
    }
  };

  const getChangeColor = () => {
    return changeType === 'increase' ? 'text-emerald-600' : 'text-red-600';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 card-shadow">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground mt-1">{value}</p>
          {change && (
            <div className="flex items-center mt-2">
              <Icon 
                name={changeType === 'increase' ? 'TrendingUp' : 'TrendingDown'} 
                size={16} 
                className={getChangeColor()}
              />
              <span className={`text-sm font-medium ml-1 ${getChangeColor()}`}>
                {change}
              </span>
              <span className="text-sm text-muted-foreground ml-1">vs last month</span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center border ${getColorClasses()}`}>
          <Icon name={icon} size={24} />
        </div>
      </div>
    </div>
  );
};

export default EventOverviewCard;