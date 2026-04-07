import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import ProgressIndicator from './components/ProgressIndicator';
import BasicInfoStep from './components/BasicInfoStep';
import DetailsStep from './components/DetailsStep';
import RegistrationStep from './components/RegistrationStep';
import EventPreview from './components/EventPreview';
import NavigationButtons from './components/NavigationButtons';
import HelpTips from './components/HelpTips';
import Icon from '../../components/AppIcon';

const EventCreationWizard = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);

  const totalSteps = 6;

  // Auto-save functionality
  useEffect(() => {
    const autoSaveInterval = setInterval(() => {
      if (Object.keys(formData).length > 0) {
        saveDraft();
      }
    }, 30000); // Auto-save every 30 seconds

    return () => clearInterval(autoSaveInterval);
  }, [formData]);

  // Load saved draft on component mount
  useEffect(() => {
    const savedDraft = localStorage.getItem('eventDraft');
    if (savedDraft) {
      try {
        const parsedDraft = JSON.parse(savedDraft);
        setFormData(parsedDraft.formData || {});
        setCurrentStep(parsedDraft.currentStep || 1);
        setCompletedSteps(parsedDraft.completedSteps || []);
        setLastSaved(new Date(parsedDraft.timestamp));
      } catch (error) {
        console.error('Error loading draft:', error);
      }
    }
  }, []);

  const updateFormData = (newData) => {
    setFormData(prev => ({ ...prev, ...newData }));
    // Clear related errors when data is updated
    const updatedErrors = { ...errors };
    Object.keys(newData).forEach(key => {
      delete updatedErrors[key];
    });
    setErrors(updatedErrors);
  };

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1:
        if (!formData.eventName?.trim()) newErrors.eventName = 'Event name is required';
        if (!formData.eventType) newErrors.eventType = 'Event type is required';
        if (!formData.startDate) newErrors.startDate = 'Start date is required';
        if (!formData.startTime) newErrors.startTime = 'Start time is required';
        if (!formData.venue) newErrors.venue = 'Venue is required';
        if (!formData.timezone) newErrors.timezone = 'Timezone is required';
        
        if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
          newErrors.endDate = 'End date must be after start date';
        }
        break;

      case 2:
        if (!formData.fullDescription?.trim()) {
          newErrors.fullDescription = 'Event description is required';
        }
        break;

      case 3:
        if (formData.ticketTypes && formData.ticketTypes.length > 0) {
          formData.ticketTypes.forEach((ticket, index) => {
            if (!ticket.name?.trim()) {
              newErrors[`ticket_${index}_name`] = 'Ticket name is required';
            }
          });
        }
        break;

      default:
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(currentStep)) {
      return;
    }

    // Mark current step as completed
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps(prev => [...prev, currentStep]);
    }

    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Final step - create event
      handleCreateEvent();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (step) => {
    if (completedSteps.includes(step) || step === currentStep) {
      setCurrentStep(step);
    }
  };

  const saveDraft = () => {
    const draftData = {
      formData,
      currentStep,
      completedSteps,
      timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('eventDraft', JSON.stringify(draftData));
    setLastSaved(new Date());
  };

  const handleCreateEvent = async () => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear draft after successful creation
      localStorage.removeItem('eventDraft');
      
      // Navigate to event management with success message
      navigate('/event-management', { 
        state: { 
          message: 'Event created successfully!',
          eventName: formData.eventName 
        }
      });
    } catch (error) {
      console.error('Error creating event:', error);
      setErrors({ general: 'Failed to create event. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <BasicInfoStep
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 2:
        return (
          <DetailsStep
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 3:
        return (
          <RegistrationStep
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 4:
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Megaphone" size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">Promotion Settings</h3>
                <p className="text-sm text-muted-foreground">Configure how your event will be promoted</p>
              </div>
            </div>
            <div className="text-center py-12 text-muted-foreground">
              <Icon name="Construction" size={48} className="mx-auto mb-4" />
              <p>Promotion settings coming soon...</p>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="CreditCard" size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">Payment Settings</h3>
                <p className="text-sm text-muted-foreground">Set up payment processing for your event</p>
              </div>
            </div>
            <div className="text-center py-12 text-muted-foreground">
              <Icon name="Construction" size={48} className="mx-auto mb-4" />
              <p>Payment settings coming soon...</p>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="CheckCircle" size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">Review & Create</h3>
                <p className="text-sm text-muted-foreground">Review all details before creating your event</p>
              </div>
            </div>
            
            <div className="bg-card border border-border rounded-lg p-6">
              <h4 className="text-lg font-semibold text-card-foreground mb-4">Event Summary</h4>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-foreground">Event Name</p>
                    <p className="text-sm text-muted-foreground">{formData.eventName || 'Not specified'}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Event Type</p>
                    <p className="text-sm text-muted-foreground">{formData.eventType || 'Not specified'}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Date & Time</p>
                    <p className="text-sm text-muted-foreground">
                      {formData.startDate && formData.startTime 
                        ? `${formData.startDate} at ${formData.startTime}` 
                        : 'Not specified'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Venue</p>
                    <p className="text-sm text-muted-foreground">{formData.venue || 'Not specified'}</p>
                  </div>
                </div>
                
                {formData.ticketTypes && formData.ticketTypes.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-foreground mb-2">Ticket Types</p>
                    <div className="space-y-1">
                      {formData.ticketTypes.map((ticket, index) => (
                        <p key={index} className="text-sm text-muted-foreground">
                          {ticket.name} - {ticket.price === 0 ? 'Free' : `$${ticket.price}`}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {errors.general && (
              <div className="bg-error/10 border border-error/20 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Icon name="AlertCircle" size={16} className="text-error" />
                  <p className="text-sm text-error">{errors.general}</p>
                </div>
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.eventName && formData.eventType && formData.startDate && formData.startTime && formData.venue && formData.timezone;
      case 2:
        return formData.fullDescription;
      default:
        return true;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-15">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Breadcrumb />
          
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Create New Event</h1>
                <p className="text-muted-foreground mt-2">
                  Follow our step-by-step wizard to create your perfect event
                </p>
              </div>
              
              {lastSaved && (
                <div className="text-sm text-muted-foreground flex items-center space-x-2">
                  <Icon name="Save" size={14} />
                  <span>Last saved: {lastSaved.toLocaleTimeString()}</span>
                </div>
              )}
            </div>
          </div>

          {/* Progress Indicator */}
          <ProgressIndicator
            currentStep={currentStep}
            completedSteps={completedSteps}
            onStepClick={handleStepClick}
          />

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Form Content */}
            <div className="lg:col-span-8">
              <div className="bg-card border border-border rounded-lg p-6">
                {renderStepContent()}
                
                <NavigationButtons
                  currentStep={currentStep}
                  totalSteps={totalSteps}
                  onPrevious={handlePrevious}
                  onNext={handleNext}
                  onSaveDraft={saveDraft}
                  isLoading={isLoading}
                  canProceed={canProceed()}
                />
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              {/* Event Preview */}
              <EventPreview formData={formData} />
              
              {/* Help Tips */}
              <HelpTips currentStep={currentStep} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EventCreationWizard;