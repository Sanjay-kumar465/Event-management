import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressIndicator = ({ currentStep, completedSteps, onStepClick }) => {
  const steps = [
    { id: 1, title: 'Basic Info', icon: 'Info' },
    { id: 2, title: 'Details', icon: 'FileText' },
    { id: 3, title: 'Registration', icon: 'Users' },
    { id: 4, title: 'Promotion', icon: 'Megaphone' },
    { id: 5, title: 'Payment', icon: 'CreditCard' },
    { id: 6, title: 'Review', icon: 'CheckCircle' }
  ];

  const getStepStatus = (stepId) => {
    if (completedSteps.includes(stepId)) return 'completed';
    if (stepId === currentStep) return 'current';
    return 'pending';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-card-foreground">Event Creation Progress</h2>
        <span className="text-sm text-muted-foreground">Step {currentStep} of {steps.length}</span>
      </div>
      
      <div className="mt-6">
        <div className="flex items-center justify-between relative">
          {/* Progress Line */}
          <div className="absolute top-4 left-0 right-0 h-0.5 bg-muted">
            <div 
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            />
          </div>
          
          {steps.map((step, index) => {
            const status = getStepStatus(step.id);
            const isClickable = completedSteps.includes(step.id) || step.id === currentStep;
            
            return (
              <div key={step.id} className="relative flex flex-col items-center">
                <button
                  onClick={() => isClickable && onStepClick(step.id)}
                  disabled={!isClickable}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                    status === 'completed'
                      ? 'bg-accent text-accent-foreground'
                      : status === 'current' ?'bg-primary text-primary-foreground ring-2 ring-primary/20' :'bg-muted text-muted-foreground'
                  } ${isClickable ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed'}`}
                >
                  {status === 'completed' ? (
                    <Icon name="Check" size={16} />
                  ) : (
                    <Icon name={step.icon} size={16} />
                  )}
                </button>
                <span className={`mt-2 text-xs font-medium ${
                  status === 'current' ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  {step.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProgressIndicator;