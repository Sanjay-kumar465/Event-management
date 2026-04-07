import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import EventOverviewCard from './components/EventOverviewCard';
import EventTabs from './components/EventTabs';
import QuickActions from './components/QuickActions';
import AttendeeTable from './components/AttendeeTable';
import ActivityFeed from './components/ActivityFeed';
import EventSchedule from './components/EventSchedule';
import PromotionTools from './components/PromotionTools';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const EventManagement = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Mock event data
  const eventData = {
    id: 1,
    name: "Tech Innovation Summit 2025",
    date: "2025-08-15",
    location: "San Francisco Convention Center",
    status: "active",
    description: `Join industry leaders and innovators for a comprehensive exploration of emerging technologies shaping our future.\n\nThis summit brings together thought leaders, entrepreneurs, and technologists to discuss breakthrough innovations in AI, blockchain, IoT, and sustainable technology solutions.`,
    capacity: 500,
    registered: 387,
    checkedIn: 142,
    revenue: 96750,
    ticketsSold: 387
  };

  // Mock overview metrics
  const overviewMetrics = [
    {
      title: "Total Registrations",
      value: "387",
      change: "+12.5%",
      changeType: "increase",
      icon: "Users",
      color: "blue"
    },
    {
      title: "Revenue Generated",
      value: "$96,750",
      change: "+8.3%",
      changeType: "increase",
      icon: "DollarSign",
      color: "green"
    },
    {
      title: "Check-in Rate",
      value: "36.7%",
      change: "-2.1%",
      changeType: "decrease",
      icon: "UserCheck",
      color: "orange"
    },
    {
      title: "Capacity Utilization",
      value: "77.4%",
      change: "+5.2%",
      changeType: "increase",
      icon: "BarChart3",
      color: "purple"
    }
  ];

  // Mock attendees data
  const attendeesData = [
    {
      id: 1,
      name: "Sarah Johnson",
      email: "sarah.johnson@techcorp.com",
      status: "checked-in",
      registrationDate: "2025-07-10",
      ticketType: "VIP Pass"
    },
    {
      id: 2,
      name: "Michael Chen",
      email: "m.chen@innovate.io",
      status: "registered",
      registrationDate: "2025-07-12",
      ticketType: "General Admission"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      email: "emily.r@startup.com",
      status: "registered",
      registrationDate: "2025-07-15",
      ticketType: "Student Pass"
    },
    {
      id: 4,
      name: "David Thompson",
      email: "david.thompson@enterprise.com",
      status: "checked-in",
      registrationDate: "2025-07-08",
      ticketType: "VIP Pass"
    },
    {
      id: 5,
      name: "Lisa Wang",
      email: "lisa.wang@techventures.com",
      status: "cancelled",
      registrationDate: "2025-07-05",
      ticketType: "General Admission"
    }
  ];

  // Mock activity feed data
  const activitiesData = [
    {
      id: 1,
      type: "registration",
      description: "New registration from Alex Martinez for VIP Pass",
      timestamp: new Date(Date.now() - 300000)
    },
    {
      id: 2,
      type: "checkin",
      description: "Sarah Johnson checked in successfully",
      timestamp: new Date(Date.now() - 600000)
    },
    {
      id: 3,
      type: "payment",
      description: "Payment of $250 received from Michael Chen",
      timestamp: new Date(Date.now() - 900000)
    },
    {
      id: 4,
      type: "email",
      description: "Event reminder sent to 387 attendees",
      timestamp: new Date(Date.now() - 1800000)
    },
    {
      id: 5,
      type: "update",
      description: "Event schedule updated with new keynote speaker",
      timestamp: new Date(Date.now() - 3600000)
    }
  ];

  // Mock schedule data
  const scheduleData = [
    {
      id: 1,
      title: "Registration & Welcome Coffee",
      type: "networking",
      startTime: "08:00",
      endTime: "09:00",
      duration: "1 hour",
      location: "Main Lobby",
      description: "Welcome attendees and networking opportunity"
    },
    {
      id: 2,
      title: "Opening Keynote: The Future of AI",
      type: "keynote",
      startTime: "09:00",
      endTime: "10:00",
      duration: "1 hour",
      speaker: "Dr. Amanda Foster",
      location: "Main Auditorium",
      description: "Exploring the transformative potential of artificial intelligence in business and society"
    },
    {
      id: 3,
      title: "Panel: Blockchain Revolution",
      type: "panel",
      startTime: "10:30",
      endTime: "11:30",
      duration: "1 hour",
      speaker: "Industry Experts Panel",
      location: "Conference Room A",
      description: "Discussion on blockchain applications across industries"
    },
    {
      id: 4,
      title: "Hands-on Workshop: IoT Development",
      type: "workshop",
      startTime: "14:00",
      endTime: "16:00",
      duration: "2 hours",
      speaker: "Tech Team",
      location: "Workshop Lab",
      description: "Practical session on building IoT solutions"
    }
  ];

  useEffect(() => {
    setSelectedEvent(eventData);
  }, []);

  const handleQuickAction = (action) => {
    switch (action) {
      case 'send-update': console.log('Sending update to attendees...');
        break;
      case 'bulk-checkin': console.log('Opening bulk check-in interface...');
        break;
      case 'export-data':
        console.log('Exporting attendee data...');
        break;
      case 'edit-event': navigate('/event-creation-wizard');
        break;
      default:
        console.log('Unknown action:', action);
    }
  };

  const handleBulkAction = (action, selectedIds) => {
    console.log(`Performing ${action} on attendees:`, selectedIds);
  };

  const handleEditAttendee = (attendee) => {
    console.log('Editing attendee:', attendee);
  };

  const handleScheduleUpdate = (action, session = null) => {
    console.log(`Schedule action: ${action}`, session);
  };

  const handlePromotionUpdate = (action, data = null) => {
    console.log(`Promotion action: ${action}`, data);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Overview Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {overviewMetrics.map((metric, index) => (
                <EventOverviewCard
                  key={index}
                  title={metric.title}
                  value={metric.value}
                  change={metric.change}
                  changeType={metric.changeType}
                  icon={metric.icon}
                  color={metric.color}
                />
              ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Attendee Table */}
              <div className="lg:col-span-2">
                <AttendeeTable
                  attendees={attendeesData}
                  onBulkAction={handleBulkAction}
                  onEditAttendee={handleEditAttendee}
                />
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <QuickActions
                  onSendUpdate={() => handleQuickAction('send-update')}
                  onCheckInAttendees={() => handleQuickAction('bulk-checkin')}
                  onExportData={() => handleQuickAction('export-data')}
                  onEditEvent={() => handleQuickAction('edit-event')}
                />
                <ActivityFeed activities={activitiesData} />
              </div>
            </div>
          </div>
        );

      case 'attendees':
        return (
          <div className="space-y-6">
            <AttendeeTable
              attendees={attendeesData}
              onBulkAction={handleBulkAction}
              onEditAttendee={handleEditAttendee}
            />
          </div>
        );

      case 'schedule':
        return (
          <div className="space-y-6">
            <EventSchedule
              schedule={scheduleData}
              onUpdateSchedule={handleScheduleUpdate}
            />
          </div>
        );

      case 'promotion':
        return (
          <div className="space-y-6">
            <PromotionTools
              promotionData={{}}
              onUpdatePromotion={handlePromotionUpdate}
            />
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-8 card-shadow text-center">
              <Icon name="BarChart3" size={48} className="text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Analytics Dashboard</h3>
              <p className="text-muted-foreground mb-4">
                Detailed analytics and reporting features are coming soon.
              </p>
              <Button
                variant="outline"
                iconName="ExternalLink"
                iconPosition="right"
                onClick={() => navigate('/event-analytics')}
              >
                View Full Analytics
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (!selectedEvent) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-15">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <Icon name="Loader2" size={48} className="text-muted-foreground mx-auto mb-4 animate-spin" />
              <p className="text-muted-foreground">Loading event data...</p>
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
          
          {/* Event Header */}
          <div className="bg-card border border-border rounded-lg p-6 mb-6 card-shadow">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h1 className="text-2xl font-bold text-foreground">{selectedEvent.name}</h1>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                    Active
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 space-y-2 sm:space-y-0 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <Icon name="Calendar" size={16} />
                    <span>{new Date(selectedEvent.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="MapPin" size={16} />
                    <span>{selectedEvent.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Users" size={16} />
                    <span>{selectedEvent.registered}/{selectedEvent.capacity} registered</span>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  iconName="Share2"
                  iconPosition="left"
                >
                  Share Event
                </Button>
                <Button
                  variant="default"
                  iconName="Edit"
                  iconPosition="left"
                  onClick={() => navigate('/event-creation-wizard')}
                >
                  Edit Event
                </Button>
              </div>
            </div>
          </div>

          {/* Event Tabs */}
          <EventTabs activeTab={activeTab} onTabChange={setActiveTab} />

          {/* Tab Content */}
          <div className="mt-6">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventManagement;