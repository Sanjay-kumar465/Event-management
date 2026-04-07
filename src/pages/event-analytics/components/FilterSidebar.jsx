import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterSidebar = ({ isOpen, onToggle, onFiltersChange }) => {
  const [selectedFilters, setSelectedFilters] = useState({
    ticketTypes: [],
    registrationSources: [],
    attendeeCategories: [],
    dateRange: 'last30days'
  });

  const filterOptions = {
    ticketTypes: [
      { id: 'early-bird', label: 'Early Bird', count: 245 },
      { id: 'regular', label: 'Regular', count: 189 },
      { id: 'vip', label: 'VIP', count: 67 },
      { id: 'student', label: 'Student', count: 123 },
      { id: 'group', label: 'Group', count: 89 }
    ],
    registrationSources: [
      { id: 'website', label: 'Website', count: 312 },
      { id: 'social-media', label: 'Social Media', count: 198 },
      { id: 'email', label: 'Email Campaign', count: 156 },
      { id: 'referral', label: 'Referral', count: 87 },
      { id: 'partner', label: 'Partner Sites', count: 45 }
    ],
    attendeeCategories: [
      { id: 'professional', label: 'Professional', count: 423 },
      { id: 'student', label: 'Student', count: 234 },
      { id: 'speaker', label: 'Speaker', count: 45 },
      { id: 'sponsor', label: 'Sponsor', count: 23 },
      { id: 'media', label: 'Media', count: 12 }
    ]
  };

  const dateRangeOptions = [
    { id: 'last7days', label: 'Last 7 days' },
    { id: 'last30days', label: 'Last 30 days' },
    { id: 'last90days', label: 'Last 90 days' },
    { id: 'thisyear', label: 'This year' },
    { id: 'custom', label: 'Custom range' }
  ];

  const handleFilterChange = (category, value) => {
    const newFilters = { ...selectedFilters };
    
    if (category === 'dateRange') {
      newFilters.dateRange = value;
    } else {
      const currentValues = newFilters[category];
      if (currentValues.includes(value)) {
        newFilters[category] = currentValues.filter(v => v !== value);
      } else {
        newFilters[category] = [...currentValues, value];
      }
    }
    
    setSelectedFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      ticketTypes: [],
      registrationSources: [],
      attendeeCategories: [],
      dateRange: 'last30days'
    };
    setSelectedFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const getActiveFilterCount = () => {
    return selectedFilters.ticketTypes.length + 
           selectedFilters.registrationSources.length + 
           selectedFilters.attendeeCategories.length;
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 lg:z-auto
        w-80 bg-card border-r border-border
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        overflow-y-auto
      `}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Icon name="Filter" size={20} className="text-accent" />
              <h2 className="text-lg font-semibold text-foreground">Filters</h2>
              {getActiveFilterCount() > 0 && (
                <span className="bg-accent text-white text-xs px-2 py-1 rounded-full">
                  {getActiveFilterCount()}
                </span>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="text-muted-foreground hover:text-foreground"
              >
                Clear All
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggle}
                className="lg:hidden"
              >
                <Icon name="X" size={20} />
              </Button>
            </div>
          </div>

          {/* Date Range */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-foreground mb-3">Date Range</h3>
            <div className="space-y-2">
              {dateRangeOptions.map((option) => (
                <label key={option.id} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="dateRange"
                    value={option.id}
                    checked={selectedFilters.dateRange === option.id}
                    onChange={(e) => handleFilterChange('dateRange', e.target.value)}
                    className="w-4 h-4 text-accent border-border focus:ring-accent"
                  />
                  <span className="text-sm text-foreground">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Ticket Types */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-foreground mb-3">Ticket Types</h3>
            <div className="space-y-2">
              {filterOptions.ticketTypes.map((option) => (
                <label key={option.id} className="flex items-center justify-between cursor-pointer group">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={selectedFilters.ticketTypes.includes(option.id)}
                      onChange={() => handleFilterChange('ticketTypes', option.id)}
                      className="w-4 h-4 text-accent border-border rounded focus:ring-accent"
                    />
                    <span className="text-sm text-foreground group-hover:text-accent transition-colors">
                      {option.label}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">{option.count}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Registration Sources */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-foreground mb-3">Registration Sources</h3>
            <div className="space-y-2">
              {filterOptions.registrationSources.map((option) => (
                <label key={option.id} className="flex items-center justify-between cursor-pointer group">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={selectedFilters.registrationSources.includes(option.id)}
                      onChange={() => handleFilterChange('registrationSources', option.id)}
                      className="w-4 h-4 text-accent border-border rounded focus:ring-accent"
                    />
                    <span className="text-sm text-foreground group-hover:text-accent transition-colors">
                      {option.label}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">{option.count}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Attendee Categories */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-foreground mb-3">Attendee Categories</h3>
            <div className="space-y-2">
              {filterOptions.attendeeCategories.map((option) => (
                <label key={option.id} className="flex items-center justify-between cursor-pointer group">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={selectedFilters.attendeeCategories.includes(option.id)}
                      onChange={() => handleFilterChange('attendeeCategories', option.id)}
                      className="w-4 h-4 text-accent border-border rounded focus:ring-accent"
                    />
                    <span className="text-sm text-foreground group-hover:text-accent transition-colors">
                      {option.label}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">{option.count}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;