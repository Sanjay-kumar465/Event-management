import React from 'react';
import Icon from '../../../components/AppIcon';

const ConversionFunnel = () => {
  const funnelData = [
    {
      stage: 'Page Views',
      count: 15420,
      percentage: 100,
      color: 'bg-blue-500',
      icon: 'Eye'
    },
    {
      stage: 'Event Interest',
      count: 8934,
      percentage: 58,
      color: 'bg-indigo-500',
      icon: 'Heart'
    },
    {
      stage: 'Registration Started',
      count: 4567,
      percentage: 30,
      color: 'bg-purple-500',
      icon: 'UserPlus'
    },
    {
      stage: 'Registration Completed',
      count: 3245,
      percentage: 21,
      color: 'bg-pink-500',
      icon: 'CheckCircle'
    },
    {
      stage: 'Payment Completed',
      count: 2890,
      percentage: 19,
      color: 'bg-rose-500',
      icon: 'CreditCard'
    }
  ];

  const getDropoffRate = (currentIndex) => {
    if (currentIndex === 0) return null;
    const current = funnelData[currentIndex];
    const previous = funnelData[currentIndex - 1];
    const dropoff = ((previous.count - current.count) / previous.count * 100).toFixed(1);
    return dropoff;
  };

  return (
    <div className="bg-card p-6 rounded-lg border border-border card-shadow">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Conversion Funnel</h3>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="TrendingDown" size={16} />
          <span>Overall conversion: 18.7%</span>
        </div>
      </div>

      <div className="space-y-4">
        {funnelData.map((stage, index) => (
          <div key={stage.stage} className="relative">
            {/* Funnel Stage */}
            <div className="flex items-center space-x-4">
              {/* Icon */}
              <div className="flex-shrink-0 w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                <Icon name={stage.icon} size={20} className="text-muted-foreground" />
              </div>

              {/* Stage Info */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-foreground">{stage.stage}</h4>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-semibold text-foreground">
                      {stage.count.toLocaleString()}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {stage.percentage}%
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="relative">
                  <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${stage.color} transition-all duration-500 ease-out`}
                      style={{ width: `${stage.percentage}%` }}
                    />
                  </div>
                  
                  {/* Dropoff Indicator */}
                  {getDropoffRate(index) && (
                    <div className="absolute -right-2 top-1/2 transform -translate-y-1/2">
                      <div className="bg-error text-error-foreground text-xs px-2 py-1 rounded-full whitespace-nowrap">
                        -{getDropoffRate(index)}%
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Connection Line */}
            {index < funnelData.length - 1 && (
              <div className="ml-5 mt-2 mb-2">
                <div className="w-px h-4 bg-border" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Insights */}
      <div className="mt-6 pt-4 border-t border-border">
        <h4 className="text-sm font-medium text-foreground mb-3">Key Insights</h4>
        <div className="space-y-2">
          <div className="flex items-start space-x-2">
            <Icon name="AlertTriangle" size={14} className="text-warning mt-0.5" />
            <p className="text-xs text-muted-foreground">
              Highest drop-off at registration start (42% abandonment)
            </p>
          </div>
          <div className="flex items-start space-x-2">
            <Icon name="TrendingUp" size={14} className="text-success mt-0.5" />
            <p className="text-xs text-muted-foreground">
              Payment completion rate improved by 12% vs last event
            </p>
          </div>
          <div className="flex items-start space-x-2">
            <Icon name="Target" size={14} className="text-accent mt-0.5" />
            <p className="text-xs text-muted-foreground">
              Optimize registration form to reduce abandonment
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversionFunnel;