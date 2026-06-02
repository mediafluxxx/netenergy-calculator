/**
 * Step 5: Results Dashboard
 * Comprehensive results with cost savings, rebates, and build review submission
 */

import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { useCalculator } from '../../hooks/useCalculator';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Alert } from '../common/Alert';
import { Spinner } from '../common/Spinner';
import { Input } from '../common/Input';
import { SavingsChart } from '../visualizations/SavingsChart';
import { PaybackChart } from '../visualizations/PaybackChart';
import { EnvironmentalImpact } from '../visualizations/EnvironmentalImpact';
import {
  MonthlyPaymentComparison,
  IncentiveBreakdown,
} from '../visualizations/FinancingComparison';
import {
  formatCurrency,
  formatKwh,
  formatPayback,
  formatPercent,
} from '../../utils/formatting';
import { FinancingCalculator } from '../../services/FinancingCalculator';

export const Step5Results: React.FC = () => {
  const { calculate, isCalculating, currentResult, error } = useCalculator();
  const audit = useSelector((state: RootState) => state.audit);
  const financing = useSelector((state: RootState) => state.financing);
  const selectedUpgrades = useSelector((state: RootState) => state.upgrades.selectedUpgrades);

  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitFormData, setSubmitFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferredContact: 'email',
    notes: '',
  });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );

  // Run calculation on mount
  useEffect(() => {
    if (selectedUpgrades.length > 0 && !currentResult) {
      calculate();
    }
  }, []);

  const handleRecalculate = () => {
    calculate();
  };

  const handleExportPDF = () => {
    alert('PDF export coming soon!');
  };

  const handleSubmitForReview = () => {
    setShowSubmitModal(true);
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('submitting');

    // Simulate API call
    setTimeout(() => {
      console.log('Submitting build review request:', {
        ...submitFormData,
        audit,
        financing,
        upgrades: selectedUpgrades,
        results: currentResult,
      });
      setSubmitStatus('success');
      setTimeout(() => {
        setShowSubmitModal(false);
        setSubmitStatus('idle');
      }, 3000);
    }, 2000);
  };

  // Calculate total rebates from financing layer
  const calculateTotalRebates = () => {
    if (!audit.property.zipCode || selectedUpgrades.length === 0) {
      return { federal: 0, state: 0, utility: 0, total: 0 };
    }

    const financingCalc = new FinancingCalculator();
    const state = audit.property.zipCode?.substring(0, 2) === '94' ? 'CA' : 'CA'; // Default to CA for demo

    const totalCost = selectedUpgrades.reduce((sum, upgrade) => {
      // Estimate costs - these would come from equipment database in production
      if (upgrade.category === 'Heating' || upgrade.category === 'Cooling') return sum + 9500;
      if (upgrade.category === 'Water Heating') return sum + 3500;
      if (upgrade.category === 'Solar') return sum + 22000;
      if (upgrade.category === 'Battery') return sum + 14000;
      return sum;
    }, 0);

    const incentiveStack = financingCalc.calculateIncentiveStack(
      state,
      selectedUpgrades,
      financing.householdIncome
    );

    return {
      federal: incentiveStack.federal.reduce((sum, i) => sum + i.amount, 0),
      state: incentiveStack.state.reduce((sum, i) => sum + i.amount, 0),
      utility: incentiveStack.utility.reduce((sum, i) => sum + i.amount, 0),
      total: incentiveStack.totalIncentives,
      details: incentiveStack,
    };
  };

  const rebates = calculateTotalRebates();

  if (selectedUpgrades.length === 0) {
    return (
      <div className="step step--results">
        <div className="step__header">
          <h2 className="step__title">Results Dashboard</h2>
        </div>
        <div className="step__content">
          <Alert type="warning">
            No upgrades selected. Please go back and select equipment to see your savings
            potential.
          </Alert>
        </div>
      </div>
    );
  }

  if (isCalculating) {
    return (
      <div className="step step--results">
        <Spinner size="large" centered message="Calculating your comprehensive plan..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="step step--results">
        <div className="step__header">
          <h2 className="step__title">Results Dashboard</h2>
        </div>
        <div className="step__content">
          <Alert type="error" title="Calculation Error">
            {error}
          </Alert>
          <Button variant="primary" onClick={handleRecalculate}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  if (!currentResult) {
    return (
      <div className="step step--results">
        <div className="step__header">
          <h2 className="step__title">Results Dashboard</h2>
        </div>
        <div className="step__content">
          <Card variant="bordered">
            <p>Ready to calculate your comprehensive energy plan!</p>
            <Button variant="primary" onClick={handleRecalculate}>
              Generate Results Dashboard
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  const { totalSavings, financial, environmental, recommendations, energyCalculations } =
    currentResult;

  return (
    <div className="step step--results">
      <div className="step__header">
        <h2 className="step__title">Your NetEnergy Plan Results</h2>
        <p className="step__description">
          Complete analysis of savings, rebates, financing, and environmental benefits
        </p>
      </div>

      <div className="step__content">
        {/* Hero CTA Card */}
        <Card variant="highlighted" className="results-hero">
          <div className="results-hero__content">
            <h3 className="results-hero__title">Ready to Start Your Energy Transformation?</h3>
            <p className="results-hero__subtitle">
              Submit your plan for a professional build review and personalized quote
            </p>
            <Button
              variant="primary"
              size="large"
              onClick={handleSubmitForReview}
              className="results-hero__cta"
            >
              Submit for Build Review →
            </Button>
          </div>
        </Card>

        {/* Key Metrics Summary */}
        <div className="results-summary">
          <Card variant="highlighted" className="results-summary__card">
            <div className="results-summary__metric">
              <span className="results-summary__label">Total Investment</span>
              <span className="results-summary__value">
                {formatCurrency(financial.totalUpgradeCost)}
              </span>
              <span className="results-summary__subtext">equipment + installation</span>
            </div>
          </Card>

          <Card variant="highlighted" className="results-summary__card">
            <div className="results-summary__metric">
              <span className="results-summary__label">Total Rebates</span>
              <span className="results-summary__value results-summary__value--rebate">
                -{formatCurrency(rebates.total)}
              </span>
              <span className="results-summary__subtext">federal, state & utility</span>
            </div>
          </Card>

          <Card variant="highlighted" className="results-summary__card">
            <div className="results-summary__metric">
              <span className="results-summary__label">Net Cost</span>
              <span className="results-summary__value">
                {formatCurrency(financial.netCost)}
              </span>
              <span className="results-summary__subtext">after all incentives</span>
            </div>
          </Card>

          <Card variant="highlighted" className="results-summary__card">
            <div className="results-summary__metric">
              <span className="results-summary__label">Annual Savings</span>
              <span className="results-summary__value results-summary__value--savings">
                {formatCurrency(totalSavings.annualCost)}
              </span>
              <span className="results-summary__subtext">per year</span>
            </div>
          </Card>
        </div>

        {/* Rebates & Incentives Breakdown */}
        <Card title="Rebates & Incentives Breakdown" variant="bordered">
          <div className="rebates-breakdown">
            <div className="rebates-breakdown__section">
              <h4 className="rebates-breakdown__category">
                <span className="rebates-breakdown__icon">🇺🇸</span>
                Federal Incentives
              </h4>
              <div className="rebates-breakdown__amount rebates-breakdown__amount--federal">
                {formatCurrency(rebates.federal)}
              </div>
              <ul className="rebates-breakdown__items">
                {rebates.details?.federal.map((incentive: any, i: number) => (
                  <li key={i}>
                    {incentive.name}: {formatCurrency(incentive.amount)}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rebates-breakdown__section">
              <h4 className="rebates-breakdown__category">
                <span className="rebates-breakdown__icon">🏛️</span>
                State Programs
              </h4>
              <div className="rebates-breakdown__amount rebates-breakdown__amount--state">
                {formatCurrency(rebates.state)}
              </div>
              <ul className="rebates-breakdown__items">
                {rebates.details?.state.map((incentive: any, i: number) => (
                  <li key={i}>
                    {incentive.name}: {formatCurrency(incentive.amount)}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rebates-breakdown__section">
              <h4 className="rebates-breakdown__category">
                <span className="rebates-breakdown__icon">⚡</span>
                Utility Rebates
              </h4>
              <div className="rebates-breakdown__amount rebates-breakdown__amount--utility">
                {formatCurrency(rebates.utility)}
              </div>
              <ul className="rebates-breakdown__items">
                {rebates.details?.utility.map((incentive: any, i: number) => (
                  <li key={i}>
                    {incentive.name}: {formatCurrency(incentive.amount)}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {rebates.details && (
            <div className="rebates-breakdown__chart">
              <IncentiveBreakdown incentives={rebates.details} />
            </div>
          )}
        </Card>

        {/* Financial Performance */}
        <Card title="Financial Performance" variant="bordered">
          <div className="financial-performance">
            <div className="financial-performance__metric">
              <span className="financial-performance__label">Payback Period</span>
              <span className="financial-performance__value">
                {formatPayback(financial.simplePayback)}
              </span>
            </div>
            <div className="financial-performance__metric">
              <span className="financial-performance__label">25-Year Savings</span>
              <span className="financial-performance__value financial-performance__value--highlight">
                {formatCurrency(totalSavings.lifetimeCost)}
              </span>
            </div>
            <div className="financial-performance__metric">
              <span className="financial-performance__label">ROI</span>
              <span className="financial-performance__value">
                {formatPercent(financial.roi25Year)}
              </span>
            </div>
            <div className="financial-performance__metric">
              <span className="financial-performance__label">Net Present Value</span>
              <span className="financial-performance__value">
                {formatCurrency(financial.netPresentValue)}
              </span>
            </div>
          </div>
        </Card>

        {/* Savings Over Time */}
        <Card title="Cumulative Savings Over Time" variant="bordered">
          <PaybackChart
            netCost={financial.netCost}
            annualSavings={financial.annualSavings}
            breakEvenYear={financial.breakEvenYear}
          />
        </Card>

        {/* Energy Savings Breakdown */}
        <Card title="Energy Savings by Category" variant="bordered">
          <SavingsChart data={energyCalculations} />
          <div className="energy-breakdown">
            {energyCalculations.map((calc, i) => (
              <div key={i} className="energy-breakdown__item">
                <h4 className="energy-breakdown__category">{calc.category}</h4>
                <div className="energy-breakdown__details">
                  <div className="energy-breakdown__metric">
                    <span>Current Usage:</span>
                    <span>{formatKwh(calc.currentUsage.kwhPerYear)}/yr</span>
                  </div>
                  <div className="energy-breakdown__metric">
                    <span>After Upgrade:</span>
                    <span>{formatKwh(calc.upgradeUsage.kwhPerYear)}/yr</span>
                  </div>
                  <div className="energy-breakdown__metric energy-breakdown__metric--savings">
                    <span>Annual Savings:</span>
                    <span>
                      {formatKwh(calc.savings.kwhPerYear)} (
                      {formatPercent(calc.savings.percentReduction)})
                    </span>
                  </div>
                  <div className="energy-breakdown__metric energy-breakdown__metric--cost">
                    <span>Cost Savings:</span>
                    <span>{formatCurrency(calc.savings.annualCost)}/yr</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Environmental Impact */}
        <Card title="Environmental Benefits" variant="bordered">
          <EnvironmentalImpact data={environmental} />
          <div className="environmental-summary">
            <p className="environmental-summary__text">
              Your NetEnergy plan will reduce CO₂ emissions by{' '}
              <strong>{formatCurrency(environmental.annualCO2Reduction)} lbs/year</strong>, which
              is equivalent to:
            </p>
            <ul className="environmental-summary__comparisons">
              <li>🌳 Planting {Math.round(environmental.treesEquivalent)} trees annually</li>
              <li>🚗 Removing {Math.round(environmental.milesEquivalent / 12000)} cars from the road</li>
              <li>
                ⚡ Powering {Math.round(environmental.homesEquivalent)} average homes with clean
                energy
              </li>
            </ul>
          </div>
        </Card>

        {/* Implementation Benefits */}
        <Card title="Key Benefits of Your NetEnergy Plan" variant="highlighted">
          <ul className="benefits-list">
            <li className="benefits-list__item">
              <span className="benefits-list__icon">💰</span>
              <div>
                <strong>Significant Cost Savings</strong>
                <p>
                  Save {formatCurrency(totalSavings.annualCost)}/year on energy bills with a
                  payback period of just {formatPayback(financial.simplePayback)}.
                </p>
              </div>
            </li>
            <li className="benefits-list__item">
              <span className="benefits-list__icon">🎁</span>
              <div>
                <strong>Substantial Rebates & Tax Credits</strong>
                <p>
                  Receive {formatCurrency(rebates.total)} in combined federal, state, and utility
                  incentives to reduce your upfront costs.
                </p>
              </div>
            </li>
            <li className="benefits-list__item">
              <span className="benefits-list__icon">🏡</span>
              <div>
                <strong>Increased Home Value</strong>
                <p>
                  Energy-efficient homes with solar and heat pumps typically sell for 3-5% more than
                  comparable properties.
                </p>
              </div>
            </li>
            <li className="benefits-list__item">
              <span className="benefits-list__icon">🌍</span>
              <div>
                <strong>Positive Environmental Impact</strong>
                <p>
                  Reduce your carbon footprint equivalent to planting{' '}
                  {Math.round(environmental.treesEquivalent)} trees each year.
                </p>
              </div>
            </li>
            <li className="benefits-list__item">
              <span className="benefits-list__icon">🔋</span>
              <div>
                <strong>Energy Independence & Resilience</strong>
                <p>
                  Reduce dependence on the grid with solar and battery backup for power during
                  outages.
                </p>
              </div>
            </li>
            <li className="benefits-list__item">
              <span className="benefits-list__icon">❄️🔥</span>
              <div>
                <strong>Year-Round Comfort</strong>
                <p>
                  Modern heat pumps provide efficient heating and cooling with consistent
                  temperatures and improved air quality.
                </p>
              </div>
            </li>
          </ul>
        </Card>

        {/* Professional Recommendations */}
        {recommendations.length > 0 && (
          <Card title="Our Recommendations" variant="bordered">
            <ul className="recommendations">
              {recommendations.map((rec, i) => (
                <li key={i} className="recommendations__item">
                  <span className="recommendations__icon">💡</span>
                  {rec}
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Next Steps */}
        <Card title="Next Steps to Get Started" variant="bordered">
          <ol className="next-steps">
            <li>
              <strong>Submit for Build Review</strong> - Get a professional evaluation and
              personalized quote
            </li>
            <li>
              <strong>Site Assessment</strong> - Our team will visit to verify specifications and
              finalize design
            </li>
            <li>
              <strong>Financing & Rebates</strong> - We'll help you navigate all available
              incentives and financing options
            </li>
            <li>
              <strong>Permits & Approvals</strong> - We handle all permitting and utility
              interconnection
            </li>
            <li>
              <strong>Professional Installation</strong> - Expert installation with minimal
              disruption to your home
            </li>
            <li>
              <strong>Activation & Training</strong> - System commissioning and homeowner training
            </li>
            <li>
              <strong>Ongoing Support</strong> - Monitoring, maintenance, and performance tracking
            </li>
          </ol>
        </Card>

        {/* CTA Section */}
        <Card variant="highlighted" className="results-cta">
          <h3 className="results-cta__title">Ready to Move Forward?</h3>
          <p className="results-cta__text">
            Submit your plan for a professional build review. Our team will verify your design,
            provide a detailed quote, and guide you through rebates and financing.
          </p>
          <div className="results-cta__buttons">
            <Button variant="primary" size="large" onClick={handleSubmitForReview}>
              Submit for Build Review
            </Button>
            <Button variant="secondary" onClick={handleExportPDF}>
              Download PDF Report
            </Button>
          </div>
        </Card>

        <Alert type="info">
          These results are estimates based on your inputs. Actual savings will vary based on usage
          patterns, weather, installation quality, and equipment performance. All rebates subject to
          program availability and qualification requirements.
        </Alert>
      </div>

      {/* Submit Modal */}
      {showSubmitModal && (
        <div className="modal-overlay" onClick={() => setShowSubmitModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal__header">
              <h3 className="modal__title">Submit for Build Review</h3>
              <button
                className="modal__close"
                onClick={() => setShowSubmitModal(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            {submitStatus === 'success' ? (
              <div className="modal__content">
                <Alert type="success" title="Successfully Submitted!">
                  Thank you! Our team will review your plan and contact you within 1-2 business
                  days to discuss next steps.
                </Alert>
              </div>
            ) : (
              <form onSubmit={handleSubmitForm} className="modal__content">
                <p className="modal__description">
                  Provide your contact information and we'll have an energy specialist review your
                  plan and reach out with a personalized quote.
                </p>

                <Input
                  label="Full Name"
                  name="name"
                  type="text"
                  value={submitFormData.name}
                  onChange={(value) =>
                    setSubmitFormData({ ...submitFormData, name: String(value) })
                  }
                  required
                />

                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  value={submitFormData.email}
                  onChange={(value) =>
                    setSubmitFormData({ ...submitFormData, email: String(value) })
                  }
                  required
                />

                <Input
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={submitFormData.phone}
                  onChange={(value) =>
                    setSubmitFormData({ ...submitFormData, phone: String(value) })
                  }
                  required
                />

                <div className="form-field">
                  <label className="form-field__label">Preferred Contact Method</label>
                  <select
                    className="form-field__select"
                    value={submitFormData.preferredContact}
                    onChange={(e) =>
                      setSubmitFormData({ ...submitFormData, preferredContact: e.target.value })
                    }
                  >
                    <option value="email">Email</option>
                    <option value="phone">Phone</option>
                    <option value="either">Either</option>
                  </select>
                </div>

                <div className="form-field">
                  <label className="form-field__label">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    className="form-field__textarea"
                    rows={4}
                    value={submitFormData.notes}
                    onChange={(e) =>
                      setSubmitFormData({ ...submitFormData, notes: e.target.value })
                    }
                    placeholder="Any specific questions or requirements?"
                  />
                </div>

                <div className="modal__actions">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={submitStatus === 'submitting'}
                  >
                    {submitStatus === 'submitting' ? 'Submitting...' : 'Submit for Review'}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setShowSubmitModal(false)}
                    disabled={submitStatus === 'submitting'}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
