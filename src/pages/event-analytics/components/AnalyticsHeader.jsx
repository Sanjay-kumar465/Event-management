import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AnalyticsHeader = ({ onDateRangeChange, onExport, onComparisonToggle }) => {
  const [selectedDateRange, setSelectedDateRange] = useState('last30days');
  const [comparisonEnabled, setComparisonEnabled] = useState(false);
  const [comparisonType, setComparisonType] = useState('previous');
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  const dateRangeOptions = [
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'last7days', label: 'Last 7 days' },
    { value: 'last30days', label: 'Last 30 days' },
    { value: 'last90days', label: 'Last 90 days' },
    { value: 'thisyear', label: 'This year' },
    { value: 'custom', label: 'Custom range' }
  ];

  const comparisonOptions = [
    { value: 'previous', label: 'Previous period' },
    { value: 'lastyear', label: 'Same period last year' },
    { value: 'benchmark', label: 'Industry benchmark' }
  ];

  const exportOptions = [
    { value: 'pdf', label: 'Export as PDF', icon: 'FileText' },
    { value: 'csv', label: 'Export as CSV', icon: 'Download' },
    { value: 'excel', label: 'Export as Excel', icon: 'FileSpreadsheet' }
  ];

  const handleDateRangeChange = (value) => {
    setSelectedDateRange(value);
    onDateRangeChange(value);
    setIsDatePickerOpen(false);
  };

  const handleComparisonToggle = () => {
    const newState = !comparisonEnabled;
    setComparisonEnabled(newState);
    onComparisonToggle(newState, comparisonType);
  };

  const handleComparisonTypeChange = (type) => {
    setComparisonType(type);
    onComparisonToggle(comparisonEnabled, type);
  };

  const handleExport = (format) => {
    onExport(format);
  };

  const getDateRangeLabel = () => {
    const option = dateRangeOptions.find(opt => opt.value === selectedDateRange);
    return option ? option.label : 'Select range';
  };

  return (
    <div className="bg-card p-6 rounded-lg border border-border card-shadow mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Left Section - Title and Date Range */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Event Analytics</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Comprehensive insights and performance metrics
            </p>
          </div>
          
          {/* Date Range Selector */}
          <div className="relative">
            <Button
              variant="outline"
              onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
              iconName="Calendar"
              iconPosition="left"
              className="min-w-40"
            >
              {getDateRangeLabel()}
              <Icon name="ChevronDown" size={16} className="ml-2" />
            </Button>
            
            {isDatePickerOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-popover border border-border rounded-md dropdown-shadow z-50">
                <div className="py-1">
                  {dateRangeOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleDateRangeChange(option.value)}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors ${
                        selectedDateRange === option.value 
                          ? 'bg-accent text-accent-foreground' 
                          : 'text-popover-foreground'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Section - Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          {/* Comparison Toggle */}
          <div className="flex items-center space-x-3">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={comparisonEnabled}
                onChange={handleComparisonToggle}
                className="w-4 h-4 text-accent border-border rounded focus:ring-accent"
              />
              <span className="text-sm text-foreground">Compare with</span>
            </label>
            
            {comparisonEnabled && (
              <select
                value={comparisonType}
                onChange={(e) => handleComparisonTypeChange(e.target.value)}
                className="text-sm border border-border rounded-md px-3 py-1 bg-input text-foreground focus:ring-2 focus:ring-accent focus:border-accent"
              >
                {comparisonOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Export Options */}
          <div className="flex items-center space-x-2">
            {exportOptions.map((option) => (
              <Button
                key={option.value}
                variant="outline"
                size="sm"
                onClick={() => handleExport(option.value)}
                iconName={option.icon}
                iconPosition="left"
                className="text-xs"
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Update Indicator */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
          <span className="text-xs text-muted-foreground">
            Last updated: {new Date().toLocaleTimeString()}
          </span>
        </div>
        
        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
          <span>Real-time registrations: 3 in last hour</span>
          <span>•</span>
          <span>Social mentions: 12 today</span>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsHeader;