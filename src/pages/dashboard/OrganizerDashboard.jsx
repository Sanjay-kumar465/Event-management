import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const OrganizerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [organizerStats, setOrganizerStats] = useState(null);

  // Mock organizer statistics
  const mockOrganizerStats = {
    totalEvents: 12,
    upcomingEvents: 3,
    totalAttendees: 2450,
    totalRevenue: 48750,
    averageAttendance: 85.5,
    activeEvents: 2,
    completedEvents: 10,
    draftEvents: 2
  };

  const organizerCards = [
    {
      title: "My Events",
      value: mockOrganizerStats.totalEvents.toString(),
      change: "+2 this month",
      changeType: "increase",
      icon: "Calendar",
      color: "blue",
      action: () => navigate('/event-management')
    },
    {
      title: "Total Attendees",
      value: mockOrganizerStats.totalAttendees.toLocaleString(),
      change: "+18.2%",
      changeType: "increase",
      icon: "Users",
      color: "green",
      action: () => navigate('/attendee-management')
    },
    {
      title: "Event Revenue",
      value: `$${mockOrganizerStats.totalRevenue.toLocaleString()}`,
      change: "+22.5%",
      changeType: "increase",
      icon: "DollarSign",
      color: "purple",
      action: () => navigate('/event-analytics')
    },
    {
      title: "Avg. Attendance",
      value: `${mockOrganizerStats.averageAttendance}%`,
      change: "+3.1%",
      changeType: "increase",
      icon: "TrendingUp",
      color: "orange",
      action: () => navigate('/event-analytics')
    }
  ];

  const quickActions = [
    { label: "Create New Event", icon: "Plus", primary: true, action: () => navigate('/event-creation-wizard') },
    { label: "View My Events", icon: "Calendar", action: () => navigate('/event-management') },
    { label: "Event Analytics", icon: "BarChart3", action: () => navigate('/event-analytics') },
    { label: "Manage Attendees", icon: "Users", action: () => navigate('/attendee-management') }
  ];

  const upcomingEvents = [
    {
      id: 1,
      name: "Tech Innovation Summit 2025",
      date: "2025-08-15",
      attendees: 387,
      capacity: 500,
      status: "active"
    },
    {
      id: 2,
      name: "Digital Marketing Workshop",
      date: "2025-08-22",
      attendees: 145,
      capacity: 200,
      status: "active"
    },
    {
      id: 3,
      name: "Startup Networking Event",
      date: "2025-09-05",
      attendees: 89,
      capacity: 150,
      status: "draft"
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: "registration",
      description: "5 new registrations for Tech Innovation Summit",
      timestamp: new Date(Date.now() - 300000),
      eventName: "Tech Innovation Summit 2025"
    },
    {
      id: 2,
      type: "event",
      description: "Event published: Digital Marketing Workshop",
      timestamp: new Date(Date.now() - 600000),
      eventName: "Digital Marketing Workshop"
    },
    {
      id: 3,
      type: "payment",
      description: "Payment received: $1,250 from recent registrations",
      timestamp: new Date(Date.now() - 900000),
      eventName: null
    },
    {
      id: 4,
      type: "checkin",
      description: "12 attendees checked in for Morning Session",
      timestamp: new Date(Date.now() - 1800000),
      eventName: "Tech Innovation Summit 2025"
    }
  ];

  useEffect(() => {
    setOrganizerStats(mockOrganizerStats);
  }, []);

  const getActivityIcon = (type) => {
    switch (type) {
      case 'registration': return 'UserPlus';
      case 'event': return 'Calendar';
      case 'payment': return 'DollarSign';
      case 'checkin': return 'UserCheck';
      default: return 'Bell';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (!organizerStats) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-15">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <Icon name="Loader2" size={48} className="text-muted-foreground mx-auto mb-4 animate-spin" />
              <p className="text-muted-foreground">Loading organizer dashboard...</p>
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
                  Organizer Dashboard
                </h1>
                <p className="text-muted-foreground">
                  Welcome back, {user?.email}. Manage your events and grow your audience.
                </p>
              </div>
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  iconName="BarChart3"
                  iconPosition="left"
                  onClick={() => navigate('/event-analytics')}
                >
                  View Analytics
                </Button>
                <Button
                  variant="default"
                  iconName="Plus"
                  iconPosition="left"
                  onClick={() => navigate('/event-creation-wizard')}
                >
                  Create Event
                </Button>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {organizerCards.map((card, index) => (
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
            {/* Upcoming Events */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg card-shadow">
                <div className="p-6 border-b border-border">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-foreground">Upcoming Events</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="ExternalLink"
                      iconPosition="right"
                      onClick={() => navigate('/event-management')}
                    >
                      View All
                    </Button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {upcomingEvents.map((event) => (
                      <div key={event.id} className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors duration-150">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="font-medium text-foreground">{event.name}</h4>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                              {event.status}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                              <Icon name="Calendar" size={14} />
                              <span>{new Date(event.date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Icon name="Users" size={14} />
                              <span>{event.attendees}/{event.capacity}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="Edit"
                            onClick={() => navigate('/event-creation-wizard')}
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="BarChart3"
                            onClick={() => navigate('/event-analytics')}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions & Recent Activities */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="bg-card border border-border rounded-lg p-6 card-shadow">
                <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={action.action}
                      className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors duration-150 text-left ${
                        action.primary 
                          ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                          : 'hover:bg-muted/50'
                      }`}
                    >
                      <Icon name={action.icon} size={18} className={action.primary ? 'text-current' : 'text-primary'} />
                      <span className={`text-sm font-medium ${action.primary ? 'text-current' : 'text-foreground'}`}>
                        {action.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recent Activities */}
              <div className="bg-card border border-border rounded-lg p-6 card-shadow">
                <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activities</h3>
                <div className="space-y-4">
                  {recentActivities.slice(0, 4).map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Icon name={getActivityIcon(activity.type)} size={14} className="text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{activity.description}</p>
                        {activity.eventName && (
                          <p className="text-xs text-muted-foreground mt-1">{activity.eventName}</p>
                        )}
                        <p className="text-xs text-muted-foreground mt-1">
                          {activity.timestamp.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    iconName="ExternalLink"
                    iconPosition="right"
                  >
                    View All Activities
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizerDashboard;