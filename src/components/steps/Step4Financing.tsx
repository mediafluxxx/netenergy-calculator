/**
 * Step 4: Financing & Incentives
 * Income qualification, available incentives, financing options comparison
 */

import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store/store';
import {
  setHouseholdSize,
  setHouseholdIncome,
  setIncomeQualification,
  setSelectedFinancingType,
  setFinancingScenarios,
  setIncentiveStack,
  toggleShowIncomeQualification,
  toggleScenario,
} from '../../store/slices/financingSlice';
import { FinancingCalculator } from '../../services/FinancingCalculator';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Alert } from '../common/Alert';
import {
  MonthlyPaymentComparison,
  CumulativeCostComparison,
  IncentiveBreakdown,
  BreakEvenComparison,
} from '../visualizations/FinancingComparison';
import { formatCurrency } from '../../utils/formatting';
import type { FinancingScenario } from '../../types';

export const Step4Financing: React.FC = () => {
  const dispatch = useDispatch();

  // Redux state
  const audit = useSelector((state: RootState) => state.audit);
  const upgrades = useSelector((state: RootState) => state.upgrades);
  const financing = useSelector((state: RootState) => state.financing);

  // Local state
  const [localHouseholdSize, setLocalHouseholdSize] = useState(
    financing.householdSize || 3
  );
  const [localHouseholdIncome, setLocalHouseholdIncome] = useState(
    financing.householdIncome || 85000
  );

  // Extract state from ZIP code (simplified - in production, use a ZIP code database)
  const getStateFromZip = (zipCode: string): string => {
    // This is a simplified version. In production, use a proper ZIP code database
    const zipNum = parseInt(zipCode);
    if (zipNum >= 90000 && zipNum <= 96699) return 'CA';
    if (zipNum >= 10000 && zipNum <= 14999) return 'NY';
    if (zipNum >= 1000 && zipNum <= 2799) return 'MA';
    if (zipNum >= 75000 && zipNum <= 79999) return 'TX';
    if (zipNum >= 32000 && zipNum <= 34999) return 'FL';
    return 'CA'; // Default
  };

  const state = getStateFromZip(audit.property.zipCode || '94102');

  // Calculate total equipment cost
  const totalEquipmentCost = upgrades.selectedUpgrades.reduce((sum, upgrade) => {
    // In real implementation, look up equipment from database
    // For now, use a placeholder value
    return sum + 15000; // Placeholder per equipment
  }, 0);

  // Estimated annual savings (placeholder - should come from energy calculation)
  const estimatedAnnualSavings = totalEquipmentCost * 0.1; // Rough estimate: 10% of cost

  // Mock equipment database (in real app, import from products database)
  const mockEquipmentDb: Record<string, any> = {};
  upgrades.selectedUpgrades.forEach((upgrade) => {
    mockEquipmentDb[upgrade.equipmentId] = {
      id: upgrade.equipmentId,
      category: upgrade.category,
      installation: {
        totalCost: 15000, // Placeholder
      },
    };
  });

  // Calculate financing scenarios when component mounts or dependencies change
  useEffect(() => {
    if (upgrades.selectedUpgrades.length > 0) {
      const scenarios = FinancingCalculator.calculateAllScenarios(
        totalEquipmentCost,
        estimatedAnnualSavings,
        state,
        upgrades.selectedUpgrades,
        mockEquipmentDb,
        financing.householdIncome || undefined,
        financing.householdSize || undefined
      );

      dispatch(setFinancingScenarios(scenarios));

      // Set incentive stack from first scenario (they all share the same incentives)
      if (scenarios.length > 0) {
        dispatch(setIncentiveStack(scenarios[0].incentives));
      }
    }
  }, [
    totalEquipmentCost,
    estimatedAnnualSavings,
    state,
    financing.householdIncome,
    financing.householdSize,
  ]);

  // Handle income qualification check
  const handleCheckQualification = () => {
    dispatch(setHouseholdSize(localHouseholdSize));
    dispatch(setHouseholdIncome(localHouseholdIncome));

    const result = FinancingCalculator.checkIncomeQualification(
      localHouseholdIncome,
      localHouseholdSize,
      state
    );

    dispatch(setIncomeQualification(result));
  };

  // Render income qualification section
  const renderIncomeQualification = () => (
    <Card>
      <div className="financing-section">
        <div className="financing-section__header">
          <h2 className="financing-section__title">
            Income Qualification (Optional)
          </h2>
          <Button
            variant="ghost"
            onClick={() => dispatch(toggleShowIncomeQualification())}
          >
            {financing.showIncomeQualification ? 'Hide' : 'Show'}
          </Button>
        </div>

        <p className="financing-section__description">
          Many federal and state programs offer additional rebates and incentives for
          households below certain income thresholds. Answer these optional questions to
          see if you qualify for additional savings.
        </p>

        {financing.showIncomeQualification && (
          <div className="income-qualification">
            <div className="form-group">
              <label htmlFor="householdSize">Household Size</label>
              <select
                id="householdSize"
                value={localHouseholdSize}
                onChange={(e) => setLocalHouseholdSize(parseInt(e.target.value))}
                className="form-control"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((size) => (
                  <option key={size} value={size}>
                    {size} {size === 1 ? 'person' : 'people'}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="householdIncome">Annual Household Income</label>
              <input
                type="number"
                id="householdIncome"
                value={localHouseholdIncome}
                onChange={(e) => setLocalHouseholdIncome(parseInt(e.target.value))}
                className="form-control"
                placeholder="85000"
                min="0"
                step="1000"
              />
            </div>

            <Button variant="primary" onClick={handleCheckQualification}>
              Check Qualification
            </Button>

            {financing.percentOfAMI !== null && (
              <div className="qualification-result">
                {financing.incomeQualified ? (
                  <Alert type="success">
                    <strong>Great news!</strong> Your household qualifies for
                    income-restricted programs at {financing.percentOfAMI.toFixed(0)}% of
                    Area Median Income (AMI).
                    {financing.qualifiedAdditionalPrograms.length > 0 && (
                      <p>
                        You qualify for{' '}
                        <strong>
                          {financing.qualifiedAdditionalPrograms.length} additional
                          program(s)
                        </strong>
                        :
                      </p>
                    )}
                    <ul>
                      {financing.qualifiedAdditionalPrograms.map((program) => (
                        <li key={program.id}>
                          <strong>{program.name}</strong> - Up to $
                          {program.maxAmount?.toLocaleString()}
                        </li>
                      ))}
                    </ul>
                  </Alert>
                ) : (
                  <Alert type="info">
                    Your household is at {financing.percentOfAMI.toFixed(0)}% of Area
                    Median Income. You can still access federal tax credits and many other
                    programs!
                  </Alert>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </Card>
  );

  // Render available incentives section
  const renderAvailableIncentives = () => {
    if (!financing.incentiveStack) return null;

    return (
      <Card>
        <div className="financing-section">
          <h2 className="financing-section__title">Available Incentives</h2>
          <p className="financing-section__description">
            Based on your location ({state}) and selected equipment, you qualify for the
            following incentives:
          </p>

          <div className="incentives-summary">
            <div className="incentives-summary__total">
              <span className="label">Total Incentives:</span>
              <span className="value">
                {formatCurrency(financing.incentiveStack.totalAmount)}
              </span>
            </div>
            <div className="incentives-summary__discount">
              <span className="label">Effective Discount:</span>
              <span className="value">
                {financing.incentiveStack.effectiveDiscount.toFixed(1)}%
              </span>
            </div>
          </div>

          <div className="incentives-list">
            {financing.incentiveStack.programs.map((program) => (
              <div
                key={program.id}
                className={`incentive-card ${!program.isCombinable ? 'exclusive' : ''}`}
              >
                <div className="incentive-card__header">
                  <h3>{program.name}</h3>
                  <span className={`badge badge--${program.type}`}>
                    {program.type.replace('-', ' ')}
                  </span>
                </div>
                <div className="incentive-card__amount">
                  {formatCurrency(program.amount)}
                  {program.percentage && (
                    <span className="percentage"> ({program.percentage}% of cost)</span>
                  )}
                </div>
                <div className="incentive-card__details">
                  {program.requiresIncomeQualification && (
                    <span className="detail">Income-qualified</span>
                  )}
                  {!program.isCombinable && (
                    <span className="detail warning">
                      Cannot combine with some other programs
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {financing.incentiveStack.notes.length > 0 && (
            <Alert type="warning">
              <strong>Important:</strong>
              <ul>
                {financing.incentiveStack.notes.map((note, index) => (
                  <li key={index}>{note}</li>
                ))}
              </ul>
            </Alert>
          )}

          {financing.incentiveStack.applicationDeadlines.length > 0 && (
            <Alert type="info">
              <strong>Application Deadlines:</strong>
              <ul>
                {financing.incentiveStack.applicationDeadlines.map((deadline, index) => (
                  <li key={index}>{deadline}</li>
                ))}
              </ul>
            </Alert>
          )}

          <IncentiveBreakdown incentiveStack={financing.incentiveStack} />
        </div>
      </Card>
    );
  };

  // Render financing options section
  const renderFinancingOptions = () => {
    if (financing.financingScenarios.length === 0) return null;

    return (
      <Card>
        <div className="financing-section">
          <h2 className="financing-section__title">Financing Options</h2>
          <p className="financing-section__description">
            Compare different ways to finance your upgrade project. Each option has
            different upfront costs, monthly payments, and long-term savings.
          </p>

          <div className="financing-options">
            {financing.financingScenarios.map((scenario) => (
              <div
                key={scenario.id}
                className={`financing-option ${!scenario.eligible ? 'disabled' : ''} ${
                  financing.selectedFinancingType === scenario.type ? 'selected' : ''
                }`}
                onClick={() => {
                  if (scenario.eligible) {
                    dispatch(setSelectedFinancingType(scenario.type));
                  }
                }}
              >
                <div className="financing-option__header">
                  <h3>{scenario.name}</h3>
                  <Button
                    variant="ghost"
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      dispatch(toggleScenario(scenario.id));
                    }}
                  >
                    {financing.expandedScenario === scenario.id ? 'Hide' : 'Details'}
                  </Button>
                </div>

                {!scenario.eligible && (
                  <Alert type="warning" size="small">
                    {scenario.eligibilityNotes[0]}
                  </Alert>
                )}

                <p className="financing-option__description">{scenario.description}</p>

                <div className="financing-option__metrics">
                  <div className="metric">
                    <span className="metric__label">Upfront Cost</span>
                    <span className="metric__value">
                      {formatCurrency(scenario.netUpfrontCost)}
                    </span>
                  </div>

                  {scenario.monthlyPayment && (
                    <div className="metric">
                      <span className="metric__label">Monthly Payment</span>
                      <span className="metric__value">
                        {formatCurrency(scenario.monthlyPayment)}
                      </span>
                    </div>
                  )}

                  <div className="metric">
                    <span className="metric__label">Monthly Savings</span>
                    <span className="metric__value metric__value--positive">
                      {formatCurrency(scenario.monthlySavings)}
                    </span>
                  </div>

                  <div className="metric">
                    <span className="metric__label">Net Monthly Cost</span>
                    <span
                      className={`metric__value ${
                        scenario.netMonthlyCost < 0
                          ? 'metric__value--positive'
                          : 'metric__value--negative'
                      }`}
                    >
                      {scenario.netMonthlyCost < 0 ? '+' : ''}
                      {formatCurrency(Math.abs(scenario.netMonthlyCost))}
                    </span>
                  </div>

                  <div className="metric">
                    <span className="metric__label">Break-Even</span>
                    <span className="metric__value">
                      {(scenario.breakEvenMonth / 12).toFixed(1)} years
                    </span>
                  </div>

                  <div className="metric">
                    <span className="metric__label">25-Year Net Savings</span>
                    <span className="metric__value metric__value--positive">
                      {formatCurrency(scenario.year25NetSavings)}
                    </span>
                  </div>
                </div>

                {financing.expandedScenario === scenario.id && (
                  <div className="financing-option__details">
                    <div className="details-section">
                      <h4>Pros</h4>
                      <ul>
                        {scenario.pros.map((pro, index) => (
                          <li key={index} className="pro-item">
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="details-section">
                      <h4>Cons</h4>
                      <ul>
                        {scenario.cons.map((con, index) => (
                          <li key={index} className="con-item">
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {scenario.eligibilityNotes.length > 0 && (
                      <div className="details-section">
                        <h4>Eligibility Requirements</h4>
                        <ul>
                          {scenario.eligibilityNotes.map((note, index) => (
                            <li key={index}>{note}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="details-section">
                      <h4>Additional Information</h4>
                      <ul>
                        <li>
                          Tax Deductible:{' '}
                          {scenario.taxDeductible ? 'Yes (consult tax advisor)' : 'No'}
                        </li>
                        <li>
                          Transferable: {scenario.transferableToNextOwner ? 'Yes' : 'No'}
                        </li>
                        <li>
                          Prepayment Penalty: {scenario.prepaymentPenalty ? 'Yes' : 'No'}
                        </li>
                        {scenario.totalInterestPaid > 0 && (
                          <li>
                            Total Interest: {formatCurrency(scenario.totalInterestPaid)}
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </Card>
    );
  };

  // Render comparison charts section
  const renderComparisonCharts = () => {
    if (financing.financingScenarios.length === 0) return null;

    return (
      <Card>
        <div className="financing-section">
          <h2 className="financing-section__title">Financing Comparison</h2>
          <p className="financing-section__description">
            Visual comparison of financing options to help you make an informed decision.
          </p>

          <div className="comparison-charts">
            <MonthlyPaymentComparison scenarios={financing.financingScenarios} />
            <BreakEvenComparison scenarios={financing.financingScenarios} />
            <CumulativeCostComparison scenarios={financing.financingScenarios} />
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="step step--financing">
      <div className="step__header">
        <h1 className="step__title">Financing & Incentives</h1>
        <p className="step__description">
          Explore available rebates, tax credits, and financing options to make your
          home energy upgrade more affordable.
        </p>
      </div>

      {upgrades.selectedUpgrades.length === 0 ? (
        <Alert type="warning">
          Please select equipment upgrades in Step 2 before exploring financing options.
        </Alert>
      ) : (
        <>
          <div className="project-summary">
            <Card>
              <h3>Project Summary</h3>
              <div className="summary-metrics">
                <div className="metric">
                  <span className="metric__label">Total Equipment Cost</span>
                  <span className="metric__value">
                    {formatCurrency(totalEquipmentCost)}
                  </span>
                </div>
                <div className="metric">
                  <span className="metric__label">Estimated Annual Savings</span>
                  <span className="metric__value metric__value--positive">
                    {formatCurrency(estimatedAnnualSavings)}
                  </span>
                </div>
                <div className="metric">
                  <span className="metric__label">Your Location</span>
                  <span className="metric__value">{state}</span>
                </div>
              </div>
            </Card>
          </div>

          {renderIncomeQualification()}
          {renderAvailableIncentives()}
          {renderFinancingOptions()}
          {renderComparisonCharts()}
        </>
      )}
    </div>
  );
};
