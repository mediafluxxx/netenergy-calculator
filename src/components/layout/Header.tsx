/**
 * Header Component
 * App header with logo, title, and progress indicator
 */

import React from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { STEP_NAMES } from '../../utils/constants';

export const Header: React.FC = () => {
  const currentStep = useSelector((state: RootState) => state.ui.currentStep);
  const completedSteps = useSelector((state: RootState) => state.ui.completedSteps);

  const progress = (completedSteps.length / 5) * 100;

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__branding">
          <div className="header__logo">NE</div>
          <div className="header__title-group">
            <h1 className="header__title">NetEnergy Calculator</h1>
            <p className="header__subtitle">Electrify Everything</p>
          </div>
        </div>

        <div className="header__progress">
          <div className="header__progress-info">
            <span className="header__step-label">
              Step {currentStep} of 5: {STEP_NAMES[currentStep]}
            </span>
            <span className="header__progress-percentage">{Math.round(progress)}%</span>
          </div>
          <div className="header__progress-bar">
            <div
              className="header__progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  );
};
