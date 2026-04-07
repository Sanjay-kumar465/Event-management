import React from 'react';
import Button from '../../../components/ui/Button';


const NavigationButtons = ({ 
  currentStep, 
  totalSteps, 
  onPrevious, 
  onNext, 
  onSaveDraft, 
  isLoading, 
  canProceed 
}) => {
  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === totalSteps;

  return (
    <div className="flex items-center justify-between pt-6 border-t border-border">
      <div className="flex items-center space-x-3">
        {!isFirstStep && (
          <Button
            variant="outline"
            onClick={onPrevious}
            disabled={isLoading}
            iconName="ChevronLeft"
            iconPosition="left"
          >
            Previous
          </Button>
        )}
        
        <Button
          variant="ghost"
          onClick={onSaveDraft}
          disabled={isLoading}
          iconName="Save"
          iconPosition="left"
          className="text-muted-foreground hover:text-foreground"
        >
          Save Draft
        </Button>
      </div>

      <div className="flex items-center space-x-3">
        <div className="text-sm text-muted-foreground">
          Step {currentStep} of {totalSteps}
        </div>
        
        <Button
          variant={isLastStep ? "default" : "default"}
          onClick={onNext}
          disabled={isLoading || !canProceed}
          loading={isLoading}
          iconName={isLastStep ? "Check" : "ChevronRight"}
          iconPosition="right"
        >
          {isLastStep ? 'Create Event' : 'Next'}
        </Button>
      </div>
    </div>
  );
};

export default NavigationButtons;