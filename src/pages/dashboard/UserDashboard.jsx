import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [userStats, setUserStats] = useState(null);

  // Mock user statistics
  const mockUserStats = {
    registeredEvents: 5,
    upcomingEvents: 3,
    completedEvents: 2,
    totalSpent: 750,
    favoriteEvents: 8,
    profileCompletion: 85
  };

  const userCards = [
    {
      title: "Registered Events",
      value: mockUserStats.registeredEvents.toString(),
      change: "+2 this month",
      changeType: "increase",
      icon: "Calendar",
      color: "blue",
      action: () => navigate('/my-registrations')
    },
    {
      title: "Upcoming Events",
      value: mockUserStats.upcomingEvents.toString(),
      change: "Next event in 5 days",
      changeType: "neutral",
      icon: "Clock",
      color: "green",
      action: () => navigate('/my-registrations')
    },
    {
      title: "Total Spent",
      value: `$${mockUserStats.totalSpent}`,
      change: "+$150 this month",
      changeType: "increase",
      icon: "DollarSign",
      color: "purple",
      action: () => navigate('/my-registrations')
    },
    {
      title: "Profile Completion",
      value: `${mockUserStats.profileCompletion}%`,
      change: "Complete your profile",
      changeType: "neutral",
      icon: "User",
      color: "orange",
      action: () => navigate('/profile-settings')
    }
  ];

  const quickActions = [
    { label: "Browse Events", icon: "Search", primary: true, action: () => navigate('/browse-events') },
    { label: "My Registrations", icon: "Ticket", action: () => navigate('/my-registrations') },
    { label: "Favorite Events", icon: "Heart", action: () => navigate('/favorites') },
    { label: "Profile Settings", icon: "Settings", action: () => navigate('/profile-settings') }
  ];

  const upcomingEvents = [
    {
      id: 1,
      name: "Tech Innovation Summit 2025",
      date: "2025-08-15",
      time: "09:00 AM",
      location: "San Francisco Convention Center",
      ticketType: "General Admission",
      status: "confirmed"
    },
    {
      id: 2,
      name: "Digital Marketing Workshop",
      date: "2025-08-22",
      time: "02:00 PM",
      location: "Online Event",
      ticketType: "Standard Pass",
      status: "confirmed"
    },
    {
      id: 3,
      name: "Startup Networking Event",
      date: "2025-09-05",
      time: "06:00 PM",
      location: "Downtown Business Center",
      ticketType: "Networking Pass",
      status: "waiting_list"
    }
  ];

  const recommendedEvents = [
    {
      id: 4,
      name: "AI & Machine Learning Conference",
      date: "2025-09-20",
      location: "Virtual Event",
      price: 99,
      category: "Technology",
      rating: 4.8,
      attendees: 2500
    },
    {
      id: 5,
      name: "Design Thinking Workshop",
      date: "2025-10-10",
      location: "Design Studio",
      price: 149,
      category: "Design",
      rating: 4.9,
      attendees: 150
    },
    {
      id: 6,
      name: "Entrepreneurship Meetup",
      date: "2025-09-15",
      location: "Co-working Space",
      price: 0,
      category: "Business",
      rating: 4.6,
      attendees: 80
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: "registration",
      description: "Successfully registered for Tech Innovation Summit",
      timestamp: new Date(Date.now() - 86400000),
      eventName: "Tech Innovation Summit 2025"
    },
    {
      id: 2,
      type: "favorite",
      description: "Added AI & Machine Learning Conference to favorites",
      timestamp: new Date(Date.now() - 172800000),
      eventName: "AI & Machine Learning Conference"
    },
    {
      id: 3,
      type: "profile",
      description: "Updated profile information",
      timestamp: new Date(Date.now() - 259200000),
      eventName: null
    },
    {
      id: 4,
      type: "payment",
      description: "Payment completed for Digital Marketing Workshop",
      timestamp: new Date(Date.now() - 345600000),
      eventName: "Digital Marketing Workshop"
    }
  ];

  useEffect(() => {
    setUserStats(mockUserStats);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'waiting_list': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'registration': return 'Calendar';
      case 'favorite': return 'Heart';
      case 'profile': return 'User';
      case 'payment': return 'DollarSign';
      default: return 'Bell';
    }
  };

  if (!userStats) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-15">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <Icon name="Loader2" size={48} className="text-muted-foreground mx-auto mb-4 animate-spin" />
              <p className="text-muted-foreground">Loading your dashboard...</p>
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
                  Welcome Back!
                </h1>
                <p className="text-muted-foreground">
                  Hi {user?.email}, discover amazing events and manage your registrations.
                </p>
              </div>
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  iconName="Heart"
                  iconPosition="left"
                  onClick={() => navigate('/favorites')}
                >
                  My Favorites
                </Button>
                <Button
                  variant="default"
                  iconName="Search"
                  iconPosition="left"
                  onClick={() => navigate('/browse-events')}
                >
                  Browse Events
                </Button>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {userCards.map((card, index) => (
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
                        name={card.changeType === 'increase' ? 'TrendingUp' : card.changeType === 'neutral' ? 'Info' : 'TrendingDown'}
                        size={14}
                        className={
                          card.changeType === 'increase' ? 'text-green-600' : 
                          card.changeType === 'neutral' ? 'text-blue-600' : 'text-red-600'
                        }
                      />
                      <span className={`text-sm font-medium ${
                        card.changeType === 'increase' ? 'text-green-600' : 
                        card.changeType === 'neutral' ? 'text-blue-600' : 'text-red-600'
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
              <div className="bg-card border border-border rounded-lg card-shadow mb-6">
                <div className="p-6 border-b border-border">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-foreground">My Upcoming Events</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="ExternalLink"
                      iconPosition="right"
                      onClick={() => navigate('/my-registrations')}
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
                              {event.status.replace('_', ' ')}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                              <Icon name="Calendar" size={14} />
                              <span>{new Date(event.date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Icon name="Clock" size={14} />
                              <span>{event.time}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Icon name="MapPin" size={14} />
                              <span>{event.location}</span>
                            </div>
                          </div>
                          <div className="mt-2">
                            <span className="text-xs text-muted-foreground">Ticket: {event.ticketType}</span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="Download"
                            onClick={() => console.log('Download ticket')}
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="Share2"
                            onClick={() => console.log('Share event')}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recommended Events */}
              <div className="bg-card border border-border rounded-lg card-shadow">
                <div className="p-6 border-b border-border">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-foreground">Recommended for You</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="ExternalLink"
                      iconPosition="right"
                      onClick={() => navigate('/browse-events')}
                    >
                      Browse More
                    </Button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {recommendedEvents.map((event) => (
                      <div key={event.id} className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors duration-150">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="font-medium text-foreground">{event.name}</h4>
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                              {event.category}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                              <Icon name="Calendar" size={14} />
                              <span>{new Date(event.date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Icon name="MapPin" size={14} />
                              <span>{event.location}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Icon name="Users" size={14} />
                              <span>{event.attendees} attending</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Icon name="Star" size={14} />
                              <span>{event.rating}</span>
                            </div>
                          </div>
                          <div className="mt-2">
                            <span className="text-sm font-medium text-foreground">
                              {event.price === 0 ? 'Free' : `$${event.price}`}
                            </span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="Heart"
                            onClick={() => console.log('Add to favorites')}
                          />
                          <Button
                            variant="default"
                            size="sm"
                            iconName="Calendar"
                            onClick={() => navigate('/attendee-registration')}
                          >
                            Register
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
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
                  {recentActivities.map((activity) => (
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
                          {activity.timestamp.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Profile Completion */}
              <div className="bg-card border border-border rounded-lg p-6 card-shadow">
                <h3 className="text-lg font-semibold text-foreground mb-4">Profile Completion</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Progress</span>
                    <span className="text-sm font-medium text-foreground">{userStats.profileCompletion}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full" 
                      style={{ width: `${userStats.profileCompletion}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Complete your profile to get better event recommendations
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    iconName="Settings"
                    iconPosition="left"
                    onClick={() => navigate('/profile-settings')}
                  >
                    Complete Profile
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

export default UserDashboard;