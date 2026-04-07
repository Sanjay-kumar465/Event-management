import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const ManagerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [managerStats, setManagerStats] = useState(null);

  // Mock manager statistics
  const mockManagerStats = {
    teamEvents: 25,
    teamMembers: 8,
    totalAttendees: 4200,
    teamRevenue: 125500,
    pendingApprovals: 3,
    activeProjects: 5,
    completedEvents: 22,
    teamPerformance: 92.5
  };

  const managerCards = [
    {
      title: "Team Events",
      value: mockManagerStats.teamEvents.toString(),
      change: "+5 this quarter",
      changeType: "increase",
      icon: "Calendar",
      color: "blue",
      action: () => navigate('/team-events')
    },
    {
      title: "Team Members",
      value: mockManagerStats.teamMembers.toString(),
      change: "+2 this month",
      changeType: "increase",
      icon: "Users",
      color: "green",
      action: () => navigate('/team-management')
    },
    {
      title: "Team Revenue",
      value: `$${mockManagerStats.teamRevenue.toLocaleString()}`,
      change: "+28.5%",
      changeType: "increase",
      icon: "DollarSign",
      color: "purple",
      action: () => navigate('/team-analytics')
    },
    {
      title: "Team Performance",
      value: `${mockManagerStats.teamPerformance}%`,
      change: "+4.2%",
      changeType: "increase",
      icon: "TrendingUp",
      color: "orange",
      action: () => navigate('/team-analytics')
    }
  ];

  const quickActions = [
    { label: "Approve Events", icon: "CheckCircle", badge: 3, action: () => navigate('/manager/approvals') },
    { label: "Team Performance", icon: "BarChart3", action: () => navigate('/team-analytics') },
    { label: "Manage Team", icon: "Users", action: () => navigate('/team-management') },
    { label: "Resource Planning", icon: "Calendar", action: () => navigate('/manager/resources') }
  ];

  const teamEvents = [
    {
      id: 1,
      name: "Annual Conference 2025",
      organizer: "Sarah Johnson",
      date: "2025-09-15",
      attendees: 850,
      status: "planning",
      priority: "high"
    },
    {
      id: 2,
      name: "Product Launch Event",
      organizer: "Michael Chen",
      date: "2025-08-28",
      attendees: 320,
      status: "active",
      priority: "high"
    },
    {
      id: 3,
      name: "Training Workshop",
      organizer: "Emily Rodriguez",
      date: "2025-08-20",
      attendees: 150,
      status: "pending_approval",
      priority: "medium"
    }
  ];

  const teamMembers = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Senior Event Organizer",
      eventsCount: 12,
      performance: 95,
      status: "active"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Event Organizer",
      eventsCount: 8,
      performance: 88,
      status: "active"
    },
    {
      id: 3,  
      name: "Emily Rodriguez",
      role: "Junior Organizer",
      eventsCount: 5,
      performance: 92,
      status: "active"
    }
  ];

  const pendingApprovals = [
    {
      id: 1,
      type: "event",
      title: "Training Workshop Approval",
      requestedBy: "Emily Rodriguez",
      requestDate: new Date(Date.now() - 86400000),
      priority: "medium"
    },
    {
      id: 2,
      type: "budget",
      title: "Marketing Budget Request",
      requestedBy: "Sarah Johnson",
      requestDate: new Date(Date.now() - 172800000),
      priority: "high"
    },
    {
      id: 3,
      type: "resource",
      title: "Additional Staff Request",
      requestedBy: "Michael Chen",
      requestDate: new Date(Date.now() - 259200000),
      priority: "low"
    }
  ];

  useEffect(() => {
    setManagerStats(mockManagerStats);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'planning': return 'bg-blue-100 text-blue-800';
      case 'pending_approval': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const getApprovalIcon = (type) => {
    switch (type) {
      case 'event': return 'Calendar';
      case 'budget': return 'DollarSign';
      case 'resource': return 'Users';
      default: return 'FileText';
    }
  };

  if (!managerStats) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-15">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <Icon name="Loader2" size={48} className="text-muted-foreground mx-auto mb-4 animate-spin" />
              <p className="text-muted-foreground">Loading manager dashboard...</p>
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
                  Manager Dashboard
                </h1>
                <p className="text-muted-foreground">
                  Welcome back, {user?.email}. Oversee your team and manage operations.
                </p>
              </div>
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  iconName="FileText"
                  iconPosition="left"
                  onClick={() => navigate('/manager/reports')}
                >
                  Team Reports
                </Button>
                <Button
                  variant="default"
                  iconName="CheckCircle"
                  iconPosition="left"
                  onClick={() => navigate('/manager/approvals')}
                >
                  Approvals ({mockManagerStats.pendingApprovals})
                </Button>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {managerCards.map((card, index) => (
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
            {/* Team Events */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg card-shadow">
                <div className="p-6 border-b border-border">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-foreground">Team Events</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="ExternalLink"
                      iconPosition="right"
                      onClick={() => navigate('/team-events')}
                    >
                      View All
                    </Button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {teamEvents.map((event) => (
                      <div key={event.id} className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors duration-150">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="font-medium text-foreground">{event.name}</h4>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                              {event.status.replace('_', ' ')}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gray-100 ${getPriorityColor(event.priority)}`}>
                              {event.priority}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                              <Icon name="User" size={14} />
                              <span>{event.organizer}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Icon name="Calendar" size={14} />
                              <span>{new Date(event.date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Icon name="Users" size={14} />
                              <span>{event.attendees} attendees</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          {event.status === 'pending_approval' && (
                            <Button
                              variant="default"
                              size="sm"
                              iconName="CheckCircle"
                              onClick={() => navigate('/manager/approvals')}
                            />
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="BarChart3"
                            onClick={() => navigate('/team-analytics')}
                          />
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
                      className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors duration-150 text-left"
                    >
                      <div className="flex items-center space-x-3">
                        <Icon name={action.icon} size={18} className="text-primary" />
                        <span className="text-sm font-medium text-foreground">{action.label}</span>
                      </div>
                      {action.badge && (
                        <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
                          {action.badge}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pending Approvals */}
              <div className="bg-card border border-border rounded-lg p-6 card-shadow">
                <h3 className="text-lg font-semibold text-foreground mb-4">Pending Approvals</h3>
                <div className="space-y-4">
                  {pendingApprovals.map((approval) => (
                    <div key={approval.id} className="flex items-start space-x-3 p-3 rounded-lg border border-border">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-current/10 ${getPriorityColor(approval.priority)}`}>
                        <Icon name={getApprovalIcon(approval.type)} size={14} className="text-current" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{approval.title}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          by {approval.requestedBy}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {approval.requestDate.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <Button
                    variant="default"
                    size="sm"
                    fullWidth
                    iconName="CheckCircle"
                    iconPosition="left"
                    onClick={() => navigate('/manager/approvals')}
                  >
                    Review All Approvals
                  </Button>
                </div>
              </div>

              {/* Team Performance */}
              <div className="bg-card border border-border rounded-lg p-6 card-shadow">
                <h3 className="text-lg font-semibold text-foreground mb-4">Team Members</h3>
                <div className="space-y-3">
                  {teamMembers.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors duration-150">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium text-white">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{member.name}</p>
                          <p className="text-xs text-muted-foreground">{member.eventsCount} events</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-green-600">{member.performance}%</p>
                        <p className="text-xs text-muted-foreground">performance</p>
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
                    onClick={() => navigate('/team-management')}
                  >
                    Manage Team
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

export default ManagerDashboard;