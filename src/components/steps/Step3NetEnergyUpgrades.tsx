/**
 * Step 3: NetEnergy Upgrades
 * Solar PV system design and battery storage selection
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

// Battery options
const BATTERY_OPTIONS = [
  {
    id: 'battery-small',
    name: 'Essential Backup',
    capacity: 10,
    power: 5,
    description: 'Backup for critical loads during outages',
    cost: 10000,
    rebates: 2000,
    features: ['10 kWh capacity', '5 kW output', 'Backup for essentials', '10-year warranty'],
    backupTime: '8-12 hours',
  },
  {
    id: 'battery-medium',
    name: 'Whole Home Backup',
    capacity: 13.5,
    power: 7,
    description: 'Tesla Powerwall equivalent - backup for most loads',
    cost: 14000,
    rebates: 2600,
    features: ['13.5 kWh capacity', '7 kW output', 'Whole-home backup', '10-year warranty'],
    backupTime: '12-18 hours',
  },
  {
    id: 'battery-large',
    name: 'Extended Backup',
    capacity: 20,
    power: 10,
    description: 'Extended backup with solar optimization',
    cost: 20000,
    rebates: 3500,
    features: ['20 kWh capacity', '10 kW output', 'Multi-day backup', '10-year warranty'],
    backupTime: '18-24+ hours',
  },
];

export const Step3NetEnergyUpgrades: React.FC = () => {
  const dispatch = useDispatch();
  const property = useSelector((state: RootState) => state.audit.property);
  const selectedUpgrades = useSelector((state: RootState) => state.upgrades.selectedUpgrades);

  // Solar state
  const [systemSize, setSystemSize] = useState<number>(8.0);
  const [roofArea, setRoofArea] = useState<number>(1000);
  const [sunHours, setSunHours] = useState<number>(5.0);
  const [validation, setValidation] = useState<{ errors: any[]; warnings: any[] }>({
    errors: [],
    warnings: [],
  });

  // UI state
  const [skipSolar, setSkipSolar] = useState<boolean>(false);
  const [skipBattery, setSkipBattery] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'solar' | 'battery'>('solar');

  const hasSolarUpgrade = selectedUpgrades.some((u) => u.category === 'Solar');
  const hasBatteryUpgrade = selectedUpgrades.some((u) => u.category === 'Battery');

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

  // Solar handlers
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

  // Battery handlers
  const handleAddBattery = (batteryId: string) => {
    const upgrade: EquipmentUpgrade = {
      id: `upgrade-${batteryId}`,
      equipmentId: batteryId,
      category: 'Battery',
      action: 'add',
      priority: 4,
    };
    dispatch(addUpgrade(upgrade));
  };

  const handleRemoveBattery = () => {
    const upgrade = selectedUpgrades.find((u) => u.category === 'Battery');
    if (upgrade) {
      dispatch(removeUpgrade(upgrade.id));
    }
  };

  return (
    <div className="step step--netenergy">
      <div className="step__header">
        <h2 className="step__title">NetEnergy Upgrades</h2>
        <p className="step__description">
          Design your solar system and add battery storage for maximum energy independence
        </p>
      </div>

      <div className="step__content">
        <Alert type="info">
          Solar and battery storage work together to reduce your energy costs, increase home value,
          and provide backup power. Both are eligible for significant federal tax credits.
        </Alert>

        {/* Combined Status Card */}
        {(hasSolarUpgrade || hasBatteryUpgrade) && (
          <Card variant="highlighted" title="Your NetEnergy Plan">
            <div className="netenergy-status">
              {hasSolarUpgrade && (
                <div className="netenergy-status__item">
                  <span className="netenergy-status__icon">☀️</span>
                  <span className="netenergy-status__text">
                    {formatKw(systemSize)} Solar System
                  </span>
                  <Button
                    variant="ghost"
                    size="small"
                    onClick={handleRemoveSolar}
                  >
                    Remove
                  </Button>
                </div>
              )}
              {hasBatteryUpgrade && (
                <div className="netenergy-status__item">
                  <span className="netenergy-status__icon">🔋</span>
                  <span className="netenergy-status__text">Battery Storage Added</span>
                  <Button
                    variant="ghost"
                    size="small"
                    onClick={handleRemoveBattery}
                  >
                    Remove
                  </Button>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Tab Navigation */}
        <div className="netenergy-tabs">
          <button
            className={`netenergy-tab ${activeTab === 'solar' ? 'netenergy-tab--active' : ''}`}
            onClick={() => setActiveTab('solar')}
          >
            <span className="netenergy-tab__icon">☀️</span>
            <span className="netenergy-tab__label">Solar Design</span>
            {hasSolarUpgrade && <span className="netenergy-tab__badge">✓</span>}
          </button>
          <button
            className={`netenergy-tab ${activeTab === 'battery' ? 'netenergy-tab--active' : ''}`}
            onClick={() => setActiveTab('battery')}
          >
            <span className="netenergy-tab__icon">🔋</span>
            <span className="netenergy-tab__label">Battery Storage</span>
            {hasBatteryUpgrade && <span className="netenergy-tab__badge">✓</span>}
          </button>
        </div>

        {/* Solar Panel Content */}
        {activeTab === 'solar' && !skipSolar && (
          <div className="netenergy-panel">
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
                  <Button variant="ghost" onClick={() => setSkipSolar(true)}>
                    Skip Solar for Now
                  </Button>
                </>
              ) : (
                <Alert type="success">
                  {formatKw(systemSize)} solar system added to your plan!
                </Alert>
              )}
            </div>
          </div>
        )}

        {/* Battery Panel Content */}
        {activeTab === 'battery' && !skipBattery && (
          <div className="netenergy-panel">
            {hasSolarUpgrade && (
              <Card variant="highlighted" title="Solar + Battery Benefits">
                <ul className="battery-benefits">
                  <li>Store excess solar production for evening use</li>
                  <li>Maximize self-consumption and reduce grid dependence</li>
                  <li>Backup power from solar even during outages</li>
                  <li>Time-of-use optimization (charge when rates are low)</li>
                  <li>Increased federal tax credit with solar integration</li>
                </ul>
              </Card>
            )}

            <div className="battery-options">
              {BATTERY_OPTIONS.map((battery) => (
                <Card
                  key={battery.id}
                  variant="bordered"
                  hoverable
                  className="battery-card"
                >
                  <div className="battery-card__header">
                    <h3 className="battery-card__title">{battery.name}</h3>
                    <div className="battery-card__capacity">
                      {battery.capacity} kWh / {battery.power} kW
                    </div>
                  </div>

                  <p className="battery-card__description">{battery.description}</p>

                  <div className="battery-card__specs">
                    <div className="battery-card__spec">
                      <span className="battery-card__spec-label">Backup Time:</span>
                      <span>{battery.backupTime}</span>
                    </div>
                    <div className="battery-card__spec">
                      <span className="battery-card__spec-label">Capacity:</span>
                      <span>{battery.capacity} kWh</span>
                    </div>
                    <div className="battery-card__spec">
                      <span className="battery-card__spec-label">Power Output:</span>
                      <span>{formatKw(battery.power)}</span>
                    </div>
                  </div>

                  <div className="battery-card__features">
                    {battery.features.map((feature, i) => (
                      <div key={i} className="battery-card__feature">
                        <span>✓</span> {feature}
                      </div>
                    ))}
                  </div>

                  <div className="battery-card__pricing">
                    <div className="battery-card__price-row">
                      <span>System Cost:</span>
                      <span>{formatCurrency(battery.cost)}</span>
                    </div>
                    <div className="battery-card__price-row">
                      <span>Rebates:</span>
                      <span className="battery-card__rebate">
                        -{formatCurrency(battery.rebates)}
                      </span>
                    </div>
                    <div className="battery-card__price-row battery-card__price-row--total">
                      <span>Net Cost:</span>
                      <span>{formatCurrency(battery.cost - battery.rebates)}</span>
                    </div>
                  </div>

                  <div className="battery-card__actions">
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={() => handleAddBattery(battery.id)}
                      disabled={hasBatteryUpgrade}
                    >
                      {hasBatteryUpgrade ? 'Battery Selected' : 'Select This Battery'}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {!hasBatteryUpgrade && (
              <div className="battery-skip">
                <Button variant="ghost" onClick={() => setSkipBattery(true)}>
                  Skip Battery Storage for Now
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Skip States */}
        {activeTab === 'solar' && skipSolar && (
          <Card variant="bordered">
            <p>You've chosen to skip solar for now.</p>
            <Button variant="secondary" onClick={() => setSkipSolar(false)}>
              Design Solar System
            </Button>
          </Card>
        )}

        {activeTab === 'battery' && skipBattery && (
          <Card variant="bordered">
            <p>You've chosen to skip battery storage for now.</p>
            <Button variant="secondary" onClick={() => setSkipBattery(false)}>
              Add Battery Storage
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
};
