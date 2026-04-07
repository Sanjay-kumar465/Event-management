import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import MetricsCard from './components/MetricsCard';
import AnalyticsChart from './components/AnalyticsChart';
import FilterSidebar from './components/FilterSidebar';
import AnalyticsHeader from './components/AnalyticsHeader';
import ConversionFunnel from './components/ConversionFunnel';
import RealtimeActivity from './components/RealtimeActivity';

const EventAnalytics = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({});
  const [dateRange, setDateRange] = useState('last30days');
  const [comparisonData, setComparisonData] = useState({ enabled: false, type: 'previous' });

  // Mock data for metrics
  const metricsData = [
    {
      title: 'Total Registrations',
      value: '2,847',
      change: '+12.5%',
      changeType: 'positive',
      icon: 'Users',
      trend: 75
    },
    {
      title: 'Revenue Generated',
      value: '$284,750',
      change: '+8.3%',
      changeType: 'positive',
      icon: 'DollarSign',
      trend: 82
    },
    {
      title: 'Conversion Rate',
      value: '18.7%',
      change: '-2.1%',
      changeType: 'negative',
      icon: 'TrendingUp',
      trend: 65
    },
    {
      title: 'Average Ticket Price',
      value: '$125',
      change: '+5.2%',
      changeType: 'positive',
      icon: 'Ticket',
      trend: 70
    },
    {
      title: 'Email Open Rate',
      value: '34.2%',
      change: '+1.8%',
      changeType: 'positive',
      icon: 'Mail',
      trend: 68
    },
    {
      title: 'Social Engagement',
      value: '1,245',
      change: '+15.7%',
      changeType: 'positive',
      icon: 'Share2',
      trend: 88
    }
  ];

  // Mock data for charts
  const registrationTrendData = [
    { name: 'Week 1', value: 245, comparison: 198 },
    { name: 'Week 2', value: 389, comparison: 312 },
    { name: 'Week 3', value: 567, comparison: 445 },
    { name: 'Week 4', value: 734, comparison: 623 },
    { name: 'Week 5', value: 912, comparison: 789 }
  ];

  const demographicsData = [
    { name: 'Professional', value: 45, count: 1281 },
    { name: 'Student', value: 28, count: 797 },
    { name: 'Corporate', value: 18, count: 512 },
    { name: 'Other', value: 9, count: 257 }
  ];

  const channelEffectivenessData = [
    { name: 'Website', value: 1245 },
    { name: 'Social Media', value: 892 },
    { name: 'Email', value: 567 },
    { name: 'Referral', value: 234 },
    { name: 'Partner', value: 189 }
  ];

  const revenueData = [
    { name: 'Jan', value: 45000 },
    { name: 'Feb', value: 52000 },
    { name: 'Mar', value: 48000 },
    { name: 'Apr', value: 61000 },
    { name: 'May', value: 55000 },
    { name: 'Jun', value: 67000 }
  ];

  const handleSidebarToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleFiltersChange = (filters) => {
    setSelectedFilters(filters);
    // Apply filters to data
    console.log('Filters applied:', filters);
  };

  const handleDateRangeChange = (range) => {
    setDateRange(range);
    // Update data based on date range
    console.log('Date range changed:', range);
  };

  const handleExport = (format) => {
    // Handle export functionality
    console.log('Exporting as:', format);
    // Mock export process
    const exportData = {
      metrics: metricsData,
      registrations: registrationTrendData,
      demographics: demographicsData,
      channels: channelEffectivenessData,
      revenue: revenueData
    };
    
    // Simulate download
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `event-analytics-${dateRange}.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleComparisonToggle = (enabled, type) => {
    setComparisonData({ enabled, type });
    console.log('Comparison toggled:', { enabled, type });
  };

  useEffect(() => {
    // Close sidebar when clicking outside on mobile
    const handleClickOutside = (event) => {
      if (isSidebarOpen && window.innerWidth < 1024) {
        const sidebar = document.querySelector('[data-sidebar]');
        if (sidebar && !sidebar.contains(event.target)) {
          setIsSidebarOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSidebarOpen]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="flex pt-15">
        {/* Filter Sidebar */}
        <FilterSidebar
          isOpen={isSidebarOpen}
          onToggle={handleSidebarToggle}
          onFiltersChange={handleFiltersChange}
        />

        {/* Main Content */}
        <div className="flex-1 lg:ml-0">
          <div className="p-6">
            <Breadcrumb />
            
            {/* Analytics Header */}
            <AnalyticsHeader
              onDateRangeChange={handleDateRangeChange}
              onExport={handleExport}
              onComparisonToggle={handleComparisonToggle}
            />

            {/* Mobile Filter Toggle */}
            <div className="lg:hidden mb-6">
              <Button
                variant="outline"
                onClick={handleSidebarToggle}
                iconName="Filter"
                iconPosition="left"
                className="w-full sm:w-auto"
              >
                Filters & Segments
              </Button>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
              {metricsData.map((metric, index) => (
                <MetricsCard
                  key={index}
                  title={metric.title}
                  value={metric.value}
                  change={metric.change}
                  changeType={metric.changeType}
                  icon={metric.icon}
                  trend={metric.trend}
                />
              ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
              {/* Registration Trends */}
              <AnalyticsChart
                type="area"
                data={registrationTrendData}
                title="Registration Trends"
                height={320}
                colors={['#0ea5e9', '#64748b']}
              />

              {/* Demographics Breakdown */}
              <AnalyticsChart
                type="pie"
                data={demographicsData}
                title="Attendee Demographics"
                height={320}
                colors={['#0ea5e9', '#059669', '#d97706', '#dc2626']}
              />

              {/* Channel Effectiveness */}
              <AnalyticsChart
                type="bar"
                data={channelEffectivenessData}
                title="Marketing Channel Effectiveness"
                height={320}
                colors={['#0ea5e9']}
              />

              {/* Revenue Tracking */}
              <AnalyticsChart
                type="line"
                data={revenueData}
                title="Revenue Tracking"
                height={320}
                colors={['#059669']}
              />
            </div>

            {/* Advanced Analytics */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
              {/* Conversion Funnel */}
              <ConversionFunnel />

              {/* Real-time Activity */}
              <RealtimeActivity />
            </div>

            {/* ROI and Performance Summary */}
            <div className="bg-card p-6 rounded-lg border border-border card-shadow">
              <h3 className="text-lg font-semibold text-foreground mb-6">Performance Summary & ROI</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-bold text-success mb-2">324%</div>
                  <div className="text-sm text-muted-foreground">Return on Investment</div>
                  <div className="text-xs text-muted-foreground mt-1">vs. marketing spend</div>
                </div>
                
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-bold text-accent mb-2">$89</div>
                  <div className="text-sm text-muted-foreground">Cost per Acquisition</div>
                  <div className="text-xs text-muted-foreground mt-1">12% lower than target</div>
                </div>
                
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-bold text-warning mb-2">4.2</div>
                  <div className="text-sm text-muted-foreground">Engagement Score</div>
                  <div className="text-xs text-muted-foreground mt-1">Above industry average</div>
                </div>
                
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-bold text-purple-500 mb-2">92%</div>
                  <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
                  <div className="text-xs text-muted-foreground mt-1">Based on feedback</div>
                </div>
              </div>

              {/* Key Insights */}
              <div className="mt-6 pt-6 border-t border-border">
                <h4 className="text-sm font-medium text-foreground mb-4">Key Insights & Recommendations</h4>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3 p-4 bg-success/5 border border-success/20 rounded-lg">
                    <Icon name="TrendingUp" size={16} className="text-success mt-1" />
                    <div>
                      <div className="text-sm font-medium text-foreground">Strong Performance</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Social media campaigns showing 15% higher engagement than previous events
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3 p-4 bg-warning/5 border border-warning/20 rounded-lg">
                    <Icon name="AlertTriangle" size={16} className="text-warning mt-1" />
                    <div>
                      <div className="text-sm font-medium text-foreground">Optimization Opportunity</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Registration abandonment rate at 42% - consider simplifying the form
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventAnalytics;