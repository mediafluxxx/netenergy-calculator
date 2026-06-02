/**
 * Step 3: Solar System Design
 * Design and size solar PV system
 */

import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store/store';
import { addUpgrade, removeUpgrade } from '../../store/slices/upgradesSlice';
import { Card } from '../common/Card';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { Alert } from '../common/Alert';
import { Tooltip } from '../common/Tooltip';
import { formatCurrency, formatKw, formatKwh } from '../../utils/formatting';
import { ValidationService } from '../../services/ValidationService';
import type { EquipmentUpgrade } from '../../types';

export const Step3Solar: React.FC = () => {
  const dispatch = useDispatch();
  const property = useSelector((state: RootState) => state.audit.property);
  const selectedUpgrades = useSelector((state: RootState) => state.upgrades.selectedUpgrades);

  const [systemSize, setSystemSize] = useState<number>(8.0);
  const [roofArea, setRoofArea] = useState<number>(1000);
  const [sunHours, setSunHours] = useState<number>(5.0);
  const [skipSolar, setSkipSolar] = useState<boolean>(false);
  const [validation, setValidation] = useState<{ errors: any[]; warnings: any[] }>({
    errors: [],
    warnings: [],
  });

  const hasSolarUpgrade = selectedUpgrades.some((u) => u.category === 'Solar');

  // Estimate typical roof area based on square footage
  useEffect(() => {
    const sqft = property.squareFootage || 2000;
    const stories = property.stories || 1;
    const estimatedRoofArea = (sqft / stories) * 0.6; // 60% usable for solar
    setRoofArea(Math.round(estimatedRoofArea));
  }, [property]);

  // Validate solar system
  useEffect(() => {
    const result = ValidationService.validateSolarSystem(systemSize, roofArea);
    setValidation(result);
  }, [systemSize, roofArea]);

  // Calculate solar metrics
  const panelCount = Math.ceil((systemSize * 1000) / 400); // Assuming 400W panels
  const annualProduction = systemSize * sunHours * 365;
  const costPerWatt = 2.75;
  const totalCost = systemSize * 1000 * costPerWatt;
  const federalTaxCredit = totalCost * 0.30; // 30% ITC
  const netCost = totalCost - federalTaxCredit;
  const annualSavings = annualProduction * 0.12; // Assume $0.12/kWh

  const handleAddSolar = () => {
    const upgrade: EquipmentUpgrade = {
      id: 'upgrade-solar',
      equipmentId: 'solar-1',
      category: 'Solar',
      action: 'add',
      priority: 3,
      notes: `${systemSize}kW system, ${panelCount} panels`,
    };
    dispatch(addUpgrade(upgrade));
  };

  const handleRemoveSolar = () => {
    const upgrade = selectedUpgrades.find((u) => u.category === 'Solar');
    if (upgrade) {
      dispatch(removeUpgrade(upgrade.id));
    }
  };

  const handleSkipSolar = () => {
    setSkipSolar(true);
    if (hasSolarUpgrade) {
      handleRemoveSolar();
    }
  };

  if (skipSolar) {
    return (
      <div className="step step--solar">
        <div className="step__header">
          <h2 className="step__title">Solar Design</h2>
          <p className="step__description">Skipped - You can add solar later</p>
        </div>

        <div className="step__content">
          <Card variant="bordered">
            <p>You've chosen to skip solar for now.</p>
            <Button variant="secondary" onClick={() => setSkipSolar(false)}>
              Add Solar System
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="step step--solar">
      <div className="step__header">
        <h2 className="step__title">Solar System Design</h2>
        <p className="step__description">
          Size your solar PV system to maximize energy independence
        </p>
      </div>

      <div className="step__content">
        <Alert type="info">
          Solar panels can offset your electricity costs and increase your home's value.
          The 30% federal tax credit significantly reduces the upfront investment.
        </Alert>

        <Card title="System Specifications" variant="bordered">
          <div className="form-grid">
            <Input
              label={
                <Tooltip content="System size in kilowatts (kW). Typical residential: 5-12 kW">
                  <span>System Size</span>
                </Tooltip>
              }
              name="systemSize"
              type="number"
              step={0.5}
              value={systemSize}
              onChange={(value) => setSystemSize(Number(value))}
              min={2}
              max={20}
              suffix="kW"
              error={validation.errors[0]?.message}
              warning={validation.warnings[0]?.message}
            />

            <Input
              label={
                <Tooltip content="Available roof area for solar panels (in square feet)">
                  <span>Usable Roof Area</span>
                </Tooltip>
              }
              name="roofArea"
              type="number"
              value={roofArea}
              onChange={(value) => setRoofArea(Number(value))}
              min={200}
              max={5000}
              suffix="sq ft"
              helpText="About 60% of your roof area is typically usable"
            />

            <Input
              label={
                <Tooltip content="Average daily sun hours in your location. US average: 4-6 hours">
                  <span>Peak Sun Hours</span>
                </Tooltip>
              }
              name="sunHours"
              type="number"
              step={0.1}
              value={sunHours}
              onChange={(value) => setSunHours(Number(value))}
              min={2}
              max={8}
              suffix="hours/day"
              helpText="Based on your location"
            />

            <div className="solar-metric">
              <span className="solar-metric__label">Panel Count:</span>
              <span className="solar-metric__value">{panelCount} panels</span>
            </div>
          </div>
        </Card>

        <Card title="Estimated Production & Savings" variant="highlighted">
          <div className="solar-production">
            <div className="solar-production__item">
              <span className="solar-production__label">Annual Production</span>
              <span className="solar-production__value">
                {formatKwh(annualProduction)}
              </span>
            </div>
            <div className="solar-production__item">
              <span className="solar-production__label">Daily Production</span>
              <span className="solar-production__value">
                {formatKwh(annualProduction / 365)}
              </span>
            </div>
            <div className="solar-production__item">
              <span className="solar-production__label">Annual Savings</span>
              <span className="solar-production__value">
                {formatCurrency(annualSavings)}
              </span>
            </div>
          </div>
        </Card>

        <Card title="Investment & Incentives" variant="bordered">
          <div className="solar-investment">
            <div className="solar-investment__row">
              <span>System Cost ({formatCurrency(costPerWatt)}/watt):</span>
              <span>{formatCurrency(totalCost)}</span>
            </div>
            <div className="solar-investment__row">
              <span>Federal Tax Credit (30%):</span>
              <span className="solar-investment__credit">
                -{formatCurrency(federalTaxCredit)}
              </span>
            </div>
            <div className="solar-investment__row solar-investment__row--total">
              <span>Net Cost After Tax Credit:</span>
              <span>{formatCurrency(netCost)}</span>
            </div>
            <div className="solar-investment__row">
              <span>Simple Payback:</span>
              <span>{(netCost / annualSavings).toFixed(1)} years</span>
            </div>
          </div>
        </Card>

        <Card title="System Details" variant="bordered">
          <ul className="solar-details">
            <li>Panel Type: Monocrystalline, 400W each</li>
            <li>Efficiency: 20-22%</li>
            <li>Warranty: 25 years production, 12 years product</li>
            <li>Inverter: String inverter or microinverters</li>
            <li>Monitoring: Real-time production monitoring included</li>
            <li>Installation: 2-5 days, professional required</li>
          </ul>
        </Card>

        <div className="solar-actions">
          {!hasSolarUpgrade ? (
            <>
              <Button
                variant="primary"
                onClick={handleAddSolar}
                disabled={validation.errors.length > 0}
              >
                Add Solar System to Plan
              </Button>
              <Button variant="ghost" onClick={handleSkipSolar}>
                Skip Solar for Now
              </Button>
            </>
          ) : (
            <>
              <Alert type="success">
                {formatKw(systemSize)} solar system added to your plan!
              </Alert>
              <Button variant="secondary" onClick={handleRemoveSolar}>
                Remove Solar System
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
