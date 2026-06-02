/**
 * StepIndicator Component
 * Visual progress indicator for 5 steps
 */

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store/store';
import { setCurrentStep } from '../../store/slices/uiSlice';
import { STEP_NAMES, STEP_DESCRIPTIONS } from '../../utils/constants';

export const StepIndicator: React.FC = () => {
  const dispatch = useDispatch();
  const currentStep = useSelector((state: RootState) => state.ui.currentStep);
  const completedSteps = useSelector((state: RootState) => state.ui.completedSteps);

  const steps = [1, 2, 3, 4, 5] as const;

  const handleStepClick = (step: number) => {
    // Allow navigation to current step or completed steps
    if (step <= currentStep || completedSteps.includes(step as 1 | 2 | 3 | 4 | 5)) {
      dispatch(setCurrentStep(step as 1 | 2 | 3 | 4 | 5));
    }
  };

  return (
    <div className="step-indicator">
      <div className="step-indicator__container">
        {steps.map((step, index) => {
          const isActive = step === currentStep;
          const isCompleted = completedSteps.includes(step);
          const isAccessible = step <= currentStep || isCompleted;

          return (
            <React.Fragment key={step}>
              <div
                className={`step-indicator__step ${
                  isActive ? 'step-indicator__step--active' : ''
                } ${isCompleted ? 'step-indicator__step--completed' : ''} ${
                  isAccessible ? 'step-indicator__step--accessible' : ''
                }`}
                onClick={() => handleStepClick(step)}
                role="button"
                tabIndex={isAccessible ? 0 : -1}
                aria-label={`Step ${step}: ${STEP_NAMES[step]}`}
                aria-current={isActive ? 'step' : undefined}
              >
                <div className="step-indicator__step-number">
                  {isCompleted ? '✓' : step}
                </div>
                <div className="step-indicator__step-info">
                  <div className="step-indicator__step-name">{STEP_NAMES[step]}</div>
                  <div className="step-indicator__step-desc">{STEP_DESCRIPTIONS[step]}</div>
                </div>
              </div>

              {index < steps.length - 1 && (
                <div
                  className={`step-indicator__connector ${
                    isCompleted ? 'step-indicator__connector--completed' : ''
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
