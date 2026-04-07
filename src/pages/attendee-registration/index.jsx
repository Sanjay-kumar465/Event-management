import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import EventOverview from './components/EventOverview';
import TicketSelection from './components/TicketSelection';
import RegistrationForm from './components/RegistrationForm';
import PaymentSection from './components/PaymentSection';
import SocialProof from './components/SocialProof';
import ConfirmationModal from './components/ConfirmationModal';
import Icon from '../../components/AppIcon';

const AttendeeRegistration = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [ticketQuantity, setTicketQuantity] = useState({});
  const [registrationData, setRegistrationData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  // Mock event data
  const eventData = {
    id: 1,
    title: "Digital Innovation Summit 2025",
    description: `Join industry leaders, innovators, and tech enthusiasts for a transformative day exploring the future of digital technology. This summit brings together cutting-edge insights, networking opportunities, and hands-on workshops designed to accelerate your digital transformation journey.`,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=400&fit=crop",
    date: "March 15, 2025",
    time: "9:00 AM - 6:00 PM PST",
    venue: "San Francisco Convention Center",
    address: "747 Howard St, San Francisco, CA 94103",
    duration: "9 hours",
    attendeeCount: 847,
    capacity: 1200,
    dateTime: "2025-03-15T09:00:00",
    highlights: [
      "Keynote by industry leaders",
      "Interactive workshops & demos",
      "Networking with 1000+ professionals",
      "Latest tech trends & insights",
      "Startup pitch competition",
      "Premium lunch & refreshments"
    ]
  };

  // Mock ticket data
  const ticketData = [
    {
      id: 1,
      name: "Early Bird General",
      description: "Full access to all sessions, workshops, and networking events",
      price: 299,
      originalPrice: 399,
      available: 45,
      popular: true,
      features: [
        "All sessions access",
        "Workshop participation",
        "Networking events",
        "Lunch & refreshments",
        "Event materials"
      ]
    },
    {
      id: 2,
      name: "VIP Premium",
      description: "Premium experience with exclusive access and perks",
      price: 599,
      available: 12,
      popular: false,
      features: [
        "All General benefits",
        "VIP seating",
        "Exclusive networking",
        "Speaker meet & greet",
        "Premium swag bag",
        "Priority support"
      ]
    },
    {
      id: 3,
      name: "Student Discount",
      description: "Special pricing for students with valid ID",
      price: 149,
      available: 78,
      popular: false,
      features: [
        "All sessions access",
        "Workshop participation",
        "Student networking",
        "Lunch included",
        "Digital materials"
      ]
    }
  ];

  // Mock social proof data
  const socialProofData = {
    attendeeCount: 847,
    testimonials: [
      {
        name: "Sarah Johnson",
        title: "Tech Director at InnovateCorp",
        comment: "Last year\'s summit was incredible! The networking opportunities and insights gained were invaluable for our digital transformation.",
        rating: 5
      },
      {
        name: "Michael Chen",
        title: "Startup Founder",
        comment: "Amazing speakers and workshops. I made connections that led to our Series A funding. Highly recommend!",
        rating: 5
      },
      {
        name: "Emily Rodriguez",
        title: "Product Manager",
        comment: "The content was cutting-edge and the organization was flawless. Already registered for this year!",
        rating: 5
      }
    ],
    organizer: {
      name: "TechEvents Pro",
      description: "Leading technology event organizer with 10+ years of experience creating world-class conferences and summits.",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
      eventsOrganized: 150,
      rating: 4.9,
      totalAttendees: "50K+"
    }
  };

  const steps = [
    { id: 1, title: "Select Tickets", icon: "Ticket" },
    { id: 2, title: "Registration", icon: "UserPlus" },
    { id: 3, title: "Payment", icon: "CreditCard" }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  const handleTicketQuantityChange = (ticketId, quantity) => {
    setTicketQuantity(prev => ({
      ...prev,
      [ticketId]: quantity
    }));
    
    if (quantity > 0) {
      setSelectedTicket(ticketId);
    }
  };

  const getTotalAmount = () => {
    return ticketData.reduce((total, ticket) => {
      const quantity = ticketQuantity[ticket.id] || 0;
      return total + (ticket.price * quantity);
    }, 0);
  };

  const canProceedToNext = () => {
    switch (currentStep) {
      case 1:
        return getTotalAmount() > 0;
      case 2:
        return registrationData !== null;
      case 3:
        return false; // Payment step doesn't have next
      default:
        return false;
    }
  };

  const handleNextStep = () => {
    if (canProceedToNext()) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleRegistrationSubmit = (formData) => {
    setRegistrationData(formData);
    setCurrentStep(3);
  };

  const handlePaymentSubmit = async (paymentData) => {
    setIsLoading(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    setShowConfirmation(true);
  };

  const handleCloseConfirmation = () => {
    setShowConfirmation(false);
    // Reset form or redirect as needed
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-15">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Breadcrumb />
          
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Event Registration</h1>
            <p className="text-muted-foreground">
              Complete your registration for {eventData.title}
            </p>
          </div>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-center space-x-4 md:space-x-8">
              {steps.map((step, index) => (
                <React.Fragment key={step.id}>
                  <div className="flex items-center space-x-2">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-200 ${
                        currentStep >= step.id
                          ? 'bg-accent border-accent text-accent-foreground'
                          : 'border-border text-muted-foreground'
                      }`}
                    >
                      <Icon name={step.icon} size={20} />
                    </div>
                    <span
                      className={`text-sm font-medium hidden sm:block ${
                        currentStep >= step.id ? 'text-foreground' : 'text-muted-foreground'
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`w-8 md:w-16 h-0.5 transition-all duration-200 ${
                        currentStep > step.id ? 'bg-accent' : 'bg-border'
                      }`}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Event Overview - Always visible */}
              <EventOverview event={eventData} />

              {/* Step Content */}
              {currentStep === 1 && (
                <TicketSelection
                  tickets={ticketData}
                  selectedTicket={selectedTicket}
                  onTicketSelect={setSelectedTicket}
                  quantity={ticketQuantity}
                  onQuantityChange={handleTicketQuantityChange}
                />
              )}

              {currentStep === 2 && (
                <RegistrationForm
                  onSubmit={handleRegistrationSubmit}
                  loading={isLoading}
                />
              )}

              {currentStep === 3 && (
                <PaymentSection
                  totalAmount={getTotalAmount()}
                  onPaymentSubmit={handlePaymentSubmit}
                  loading={isLoading}
                />
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6">
                <div>
                  {currentStep > 1 && (
                    <button
                      onClick={handlePreviousStep}
                      className="flex items-center space-x-2 px-4 py-2 text-muted-foreground hover:text-foreground transition-colors duration-150"
                    >
                      <Icon name="ChevronLeft" size={16} />
                      <span>Previous</span>
                    </button>
                  )}
                </div>
                <div>
                  {currentStep < 3 && (
                    <button
                      onClick={handleNextStep}
                      disabled={!canProceedToNext()}
                      className={`flex items-center space-x-2 px-6 py-2 rounded-lg font-medium transition-all duration-150 ${
                        canProceedToNext()
                          ? 'bg-accent text-accent-foreground hover:bg-accent/90'
                          : 'bg-muted text-muted-foreground cursor-not-allowed'
                      }`}
                    >
                      <span>Continue</span>
                      <Icon name="ChevronRight" size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <SocialProof
                attendeeCount={socialProofData.attendeeCount}
                testimonials={socialProofData.testimonials}
                organizer={socialProofData.organizer}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={showConfirmation}
        onClose={handleCloseConfirmation}
        registrationData={registrationData}
        eventData={eventData}
      />
    </div>
  );
};

export default AttendeeRegistration;