/**
 * Calculator Component
 * Main orchestrator component for the NetEnergy Calculator
 */

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/store';
import { completeStep } from '../store/slices/uiSlice';
import { ValidationService } from '../services/ValidationService';

// Layout components
import { Header } from './layout/Header';
import { Sidebar } from './layout/Sidebar';
import { Footer } from './layout/Footer';
import { StepIndicator } from './layout/StepIndicator';
import { NavigationButtons } from './layout/NavigationButtons';

// Step components
import { Step1Audit } from './steps/Step1Audit';
import { Step2Products } from './steps/Step2Products';
import { Step3NetEnergyUpgrades } from './steps/Step3NetEnergyUpgrades';
import { Step4Financing } from './steps/Step4Financing';
import { Step5Results } from './steps/Step5Results';

export const Calculator: React.FC = () => {
  const dispatch = useDispatch();
  const currentStep = useSelector((state: RootState) => state.ui.currentStep);
  const audit = useSelector((state: RootState) => state.audit);
  const selectedUpgrades = useSelector((state: RootState) => state.upgrades.selectedUpgrades);

  /**
   * Validate current step before allowing navigation to next step
   */
  const validateStep = async (): Promise<boolean> => {
    switch (currentStep) {
      case 1: {
        // Validate audit data
        const validation = ValidationService.validateAudit(
          audit.property,
          audit.envelope,
          audit.existing
        );

        if (!validation.valid) {
          alert(
            'Please fix the following errors before continuing:\n\n' +
              validation.errors.map((e) => `- ${e.message}`).join('\n')
          );
          return false;
        }

        dispatch(completeStep(1));
        return true;
      }

      case 2: {
        // Check if at least one upgrade is selected
        if (selectedUpgrades.length === 0) {
          alert('Please select at least one equipment upgrade before continuing.');
          return false;
        }

        dispatch(completeStep(2));
        return true;
      }

      case 3: {
        // NetEnergy Upgrades step is optional, always valid
        dispatch(completeStep(3));
        return true;
      }

      case 4: {
        // Financing step is optional, always valid
        dispatch(completeStep(4));
        return true;
      }

      case 5: {
        // Results step - no validation needed
        return true;
      }

      default:
        return true;
    }
  };

  /**
   * Render the current step component
   */
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Audit />;
      case 2:
        return <Step2Products />;
      case 3:
        return <Step3NetEnergyUpgrades />;
      case 4:
        return <Step4Financing />;
      case 5:
        return <Step5Results />;
      default:
        return <Step1Audit />;
    }
  };

  return (
    <div className="calculator">
      <Header />

      <div className="calculator__body">
        <Sidebar />

        <main className="calculator__main">
          <div className="calculator__container">
            <StepIndicator />

            <div className="calculator__step-content">{renderStep()}</div>

            <NavigationButtons
              onNext={validateStep}
              nextLabel={currentStep === 4 ? 'View Results' : 'Next'}
              hideNext={currentStep === 5}
            />
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};
