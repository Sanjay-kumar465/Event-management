import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [systemStats, setSystemStats] = useState(null);

  // Mock system statistics
  const mockSystemStats = {
    totalUsers: 1245,
    totalEvents: 89,
    totalRevenue: 245750,
    systemHealth: 98.5,
    activeUsers: 892,
    pendingApprovals: 7,
    supportTickets: 12,
    serverUptime: 99.9
  };

  const adminCards = [
    {
      title: "Total Users",
      value: mockSystemStats.totalUsers.toLocaleString(),
      change: "+12.5%",
      changeType: "increase",
      icon: "Users",
      color: "blue",
      action: () => navigate('/admin/users')
    },
    {
      title: "Total Events",
      value: mockSystemStats.totalEvents.toString(),
      change: "+8.3%",
      changeType: "increase",
      icon: "Calendar",
      color: "green",
      action: () => navigate('/event-management')
    },
    {
      title: "Platform Revenue",
      value: `$${mockSystemStats.totalRevenue.toLocaleString()}`,
      change: "+15.7%",
      changeType: "increase",
      icon: "DollarSign",
      color: "purple",
      action: () => navigate('/admin/revenue')
    },
    {
      title: "System Health",
      value: `${mockSystemStats.systemHealth}%`,
      change: "+0.2%",
      changeType: "increase",
      icon: "Activity",
      color: "green",
      action: () => navigate('/admin/system')
    }
  ];

  const quickActions = [
    { label: "Manage Users", icon: "UserCog", action: () => navigate('/admin/users') },
    { label: "System Settings", icon: "Settings", action: () => navigate('/admin/settings') },
    { label: "View Reports", icon: "FileText", action: () => navigate('/admin/reports') },
    { label: "Support Tickets", icon: "HelpCircle", action: () => navigate('/admin/support') }
  ];

  const recentActivities = [
    {
      id: 1,
      type: "user",
      description: "New user registration: Sarah Johnson",
      timestamp: new Date(Date.now() - 300000),
      priority: "normal"
    },
    {
      id: 2,
      type: "event",
      description: "Event approved: Tech Innovation Summit 2025",
      timestamp: new Date(Date.now() - 600000),
      priority: "normal"
    },
    {
      id: 3,
      type: "system",
      description: "System backup completed successfully",
      timestamp: new Date(Date.now() - 900000),
      priority: "low"
    },
    {
      id: 4,
      type: "security",
      description: "Failed login attempt detected",
      timestamp: new Date(Date.now() - 1800000),
      priority: "high"
    }
  ];

  useEffect(() => {
    setSystemStats(mockSystemStats);
  }, []);

  const getActivityIcon = (type) => {
    switch (type) {
      case 'user': return 'User';
      case 'event': return 'Calendar';
      case 'system': return 'Server';
      case 'security': return 'Shield';
      default: return 'Bell';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600';
      case 'normal': return 'text-blue-600';
      case 'low': return 'text-gray-600';
      default: return 'text-gray-600';
    }
  };

  if (!systemStats) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-15">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <Icon name="Loader2" size={48} className="text-muted-foreground mx-auto mb-4 animate-spin" />
              <p className="text-muted-foreground">Loading admin dashboard...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-15">
        <div className="px-6 py-6">
          <Breadcrumb />
          
          {/* Welcome Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Admin Dashboard
                </h1>
                <p className="text-muted-foreground">
                  Welcome back, {user?.email}. Here's your system overview.
                </p>
              </div>
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  iconName="Download"
                  iconPosition="left"
                >
                  Export Report
                </Button>
                <Button
                  variant="default"
                  iconName="Settings"
                  iconPosition="left"
                  onClick={() => navigate('/admin/settings')}
                >
                  System Settings
                </Button>
              </div>
            </div>
          </div>

          {/* System Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {adminCards.map((card, index) => (
              <div
                key={index}
                onClick={card.action}
                className="bg-card border border-border rounded-lg p-6 card-shadow hover:shadow-lg transition-shadow duration-150 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">
                      {card.title}
                    </p>
                    <p className="text-2xl font-bold text-foreground mb-2">
                      {card.value}
                    </p>
                    <div className="flex items-center space-x-1">
                      <Icon
                        name={card.changeType === 'increase' ? 'TrendingUp' : 'TrendingDown'}
                        size={14}
                        className={card.changeType === 'increase' ? 'text-green-600' : 'text-red-600'}
                      />
                      <span className={`text-sm font-medium ${
                        card.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {card.change}
                      </span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 bg-${card.color}-100 rounded-lg flex items-center justify-center`}>
                    <Icon name={card.icon} size={24} className={`text-${card.color}-600`} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activities */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg p-6 card-shadow">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-foreground">Recent System Activities</h3>
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="ExternalLink"
                    iconPosition="right"
                    onClick={() => navigate('/admin/activities')}
                  >
                    View All
                  </Button>
                </div>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors duration-150">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getPriorityColor(activity.priority)} bg-current/10`}>
                        <Icon name={getActivityIcon(activity.type)} size={16} className="text-current" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{activity.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {activity.timestamp.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions & System Status */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="bg-card border border-border rounded-lg p-6 card-shadow">
                <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={action.action}
                      className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors duration-150 text-left"
                    >
                      <Icon name={action.icon} size={18} className="text-primary" />
                      <span className="text-sm font-medium text-foreground">{action.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* System Status */}
              <div className="bg-card border border-border rounded-lg p-6 card-shadow">
                <h3 className="text-lg font-semibold text-foreground mb-4">System Status</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Active Users</span>
                    <span className="text-sm font-medium text-foreground">{systemStats.activeUsers}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Pending Approvals</span>
                    <span className="text-sm font-medium text-orange-600">{systemStats.pendingApprovals}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Support Tickets</span>
                    <span className="text-sm font-medium text-red-600">{systemStats.supportTickets}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Server Uptime</span>
                    <span className="text-sm font-medium text-green-600">{systemStats.serverUptime}%</span>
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

export default AdminDashboard;