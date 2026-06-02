/**
 * Step 6: Results & Analysis
 * Full results dashboard with charts and recommendations
 */

import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { useCalculator } from '../../hooks/useCalculator';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Alert } from '../common/Alert';
import { Spinner } from '../common/Spinner';
import { SavingsChart } from '../visualizations/SavingsChart';
import { PaybackChart } from '../visualizations/PaybackChart';
import { EnvironmentalImpact } from '../visualizations/EnvironmentalImpact';
import {
  formatCurrency,
  formatKwh,
  formatPayback,
  formatPercent,
} from '../../utils/formatting';

export const Step6Results: React.FC = () => {
  const { calculate, isCalculating, currentResult, error } = useCalculator();
  const selectedUpgrades = useSelector((state: RootState) => state.upgrades.selectedUpgrades);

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
    // TODO: Implement PDF export
    alert('PDF export coming soon!');
  };

  const handleShareResults = () => {
    // TODO: Implement share functionality
    alert('Share functionality coming soon!');
  };

  if (selectedUpgrades.length === 0) {
    return (
      <div className="step step--results">
        <div className="step__header">
          <h2 className="step__title">Results & Analysis</h2>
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
        <Spinner size="large" centered message="Calculating your savings..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="step step--results">
        <div className="step__header">
          <h2 className="step__title">Results & Analysis</h2>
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
          <h2 className="step__title">Results & Analysis</h2>
        </div>
        <div className="step__content">
          <Card variant="bordered">
            <p>Ready to calculate your savings!</p>
            <Button variant="primary" onClick={handleRecalculate}>
              Calculate Results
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
        <h2 className="step__title">Your Electrification Plan Results</h2>
        <p className="step__description">
          Comprehensive analysis of your savings, investment, and environmental impact
        </p>
      </div>

      <div className="step__content">
        {/* Key Metrics Summary */}
        <div className="results-summary">
          <Card variant="highlighted" className="results-summary__card">
            <div className="results-summary__metric">
              <span className="results-summary__label">Annual Savings</span>
              <span className="results-summary__value results-summary__value--savings">
                {formatCurrency(totalSavings.annualCost)}
              </span>
              <span className="results-summary__subtext">per year</span>
            </div>
          </Card>

          <Card variant="highlighted" className="results-summary__card">
            <div className="results-summary__metric">
              <span className="results-summary__label">25-Year Savings</span>
              <span className="results-summary__value results-summary__value--savings">
                {formatCurrency(totalSavings.lifetimeCost)}
              </span>
              <span className="results-summary__subtext">over system lifetime</span>
            </div>
          </Card>

          <Card variant="highlighted" className="results-summary__card">
            <div className="results-summary__metric">
              <span className="results-summary__label">Payback Period</span>
              <span className="results-summary__value">
                {formatPayback(financial.simplePayback)}
              </span>
              <span className="results-summary__subtext">simple payback</span>
            </div>
          </Card>

          <Card variant="highlighted" className="results-summary__card">
            <div className="results-summary__metric">
              <span className="results-summary__label">Net Investment</span>
              <span className="results-summary__value">
                {formatCurrency(financial.netCost)}
              </span>
              <span className="results-summary__subtext">after rebates</span>
            </div>
          </Card>
        </div>

        {/* Financial Analysis */}
        <Card title="Financial Analysis" variant="bordered">
          <div className="financial-analysis">
            <div className="financial-analysis__row">
              <span>Total Equipment & Installation:</span>
              <span>{formatCurrency(financial.totalUpgradeCost)}</span>
            </div>
            <div className="financial-analysis__row">
              <span>Total Rebates & Incentives:</span>
              <span className="financial-analysis__rebate">
                -{formatCurrency(financial.totalRebates)}
              </span>
            </div>
            <div className="financial-analysis__row financial-analysis__row--total">
              <span>Net Cost After Incentives:</span>
              <span>{formatCurrency(financial.netCost)}</span>
            </div>
            <div className="financial-analysis__separator" />
            <div className="financial-analysis__row">
              <span>Annual Energy Savings:</span>
              <span>{formatCurrency(financial.annualSavings)}</span>
            </div>
            <div className="financial-analysis__row">
              <span>Simple Payback Period:</span>
              <span>{formatPayback(financial.simplePayback)}</span>
            </div>
            <div className="financial-analysis__row">
              <span>25-Year ROI:</span>
              <span>{formatPercent(financial.roi25Year)}</span>
            </div>
            <div className="financial-analysis__row">
              <span>Net Present Value (NPV):</span>
              <span>{formatCurrency(financial.netPresentValue)}</span>
            </div>
          </div>
        </Card>

        {/* Savings Chart */}
        <Card title="Annual Cost Comparison" variant="bordered">
          <SavingsChart data={energyCalculations} />
        </Card>

        {/* Payback Chart */}
        <Card title="Cumulative Savings Over Time" variant="bordered">
          <PaybackChart
            netCost={financial.netCost}
            annualSavings={financial.annualSavings}
            breakEvenYear={financial.breakEvenYear}
          />
        </Card>

        {/* Energy Savings Details */}
        <Card title="Energy Savings Breakdown" variant="bordered">
          <div className="energy-breakdown">
            {energyCalculations.map((calc, i) => (
              <div key={i} className="energy-breakdown__item">
                <h4 className="energy-breakdown__category">{calc.category}</h4>
                <div className="energy-breakdown__details">
                  <div className="energy-breakdown__metric">
                    <span>Current:</span>
                    <span>{formatKwh(calc.currentUsage.kwhPerYear)}/yr</span>
                  </div>
                  <div className="energy-breakdown__metric">
                    <span>Upgrade:</span>
                    <span>{formatKwh(calc.upgradeUsage.kwhPerYear)}/yr</span>
                  </div>
                  <div className="energy-breakdown__metric energy-breakdown__metric--savings">
                    <span>Savings:</span>
                    <span>
                      {formatKwh(calc.savings.kwhPerYear)}/yr (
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
        <Card title="Environmental Impact" variant="bordered">
          <EnvironmentalImpact data={environmental} />
        </Card>

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <Card title="Recommendations" variant="highlighted">
            <ul className="recommendations">
              {recommendations.map((rec, i) => (
                <li key={i} className="recommendations__item">
                  {rec}
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Next Steps */}
        <Card title="Next Steps" variant="bordered">
          <ol className="next-steps">
            <li>
              <strong>Review this plan</strong> - Make sure all selections meet your needs
            </li>
            <li>
              <strong>Get quotes</strong> - Contact qualified contractors for detailed proposals
            </li>
            <li>
              <strong>Apply for rebates</strong> - Start paperwork for federal, state, and
              utility incentives
            </li>
            <li>
              <strong>Schedule installation</strong> - Plan your upgrade timeline with your
              contractor
            </li>
            <li>
              <strong>Track your savings</strong> - Monitor your energy bills and production
              after installation
            </li>
          </ol>
        </Card>

        {/* Action Buttons */}
        <div className="results-actions">
          <Button variant="primary" onClick={handleExportPDF}>
            Export to PDF
          </Button>
          <Button variant="secondary" onClick={handleShareResults}>
            Share Results
          </Button>
          <Button variant="secondary" onClick={handleRecalculate}>
            Recalculate
          </Button>
        </div>

        <Alert type="info">
          These results are estimates based on the information you provided. Actual savings
          may vary based on usage patterns, weather, installation quality, and other factors.
          Consult with qualified professionals before making equipment decisions.
        </Alert>
      </div>
    </div>
  );
};
