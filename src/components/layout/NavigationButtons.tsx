/**
 * NavigationButtons Component
 * Back/Next buttons with validation
 */

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store/store';
import { nextStep, previousStep } from '../../store/slices/uiSlice';
import { Button } from '../common/Button';

interface NavigationButtonsProps {
  onNext?: () => boolean | Promise<boolean>; // Returns false if validation fails
  onBack?: () => void;
  nextLabel?: string;
  backLabel?: string;
  hideBack?: boolean;
  hideNext?: boolean;
  nextDisabled?: boolean;
}

export const NavigationButtons: React.FC<NavigationButtonsProps> = ({
  onNext,
  onBack,
  nextLabel = 'Next',
  backLabel = 'Back',
  hideBack = false,
  hideNext = false,
  nextDisabled = false,
}) => {
  const dispatch = useDispatch();
  const currentStep = useSelector((state: RootState) => state.ui.currentStep);
  const isCalculating = useSelector((state: RootState) => state.results.isCalculating);

  const handleNext = async () => {
    if (onNext) {
      const canProceed = await onNext();
      if (!canProceed) return;
    }
    dispatch(nextStep());
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    }
    dispatch(previousStep());
  };

  const showBack = !hideBack && currentStep > 1;
  const showNext = !hideNext && currentStep < 5;

  return (
    <div className="navigation-buttons">
      {showBack && (
        <Button
          variant="secondary"
          onClick={handleBack}
          disabled={isCalculating}
        >
          {backLabel}
        </Button>
      )}

      {showNext && (
        <Button
          variant="primary"
          onClick={handleNext}
          disabled={nextDisabled || isCalculating}
        >
          {nextLabel}
        </Button>
      )}
    </div>
  );
};
