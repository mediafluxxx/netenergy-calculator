/**
 * Step 5: Battery Storage
 * Select battery backup system
 */

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store/store';
import { addUpgrade, removeUpgrade } from '../../store/slices/upgradesSlice';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Alert } from '../common/Alert';
import { formatCurrency, formatKw } from '../../utils/formatting';
import type { EquipmentUpgrade } from '../../types';

// Mock battery options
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

export const Step5Battery: React.FC = () => {
  const dispatch = useDispatch();
  const selectedUpgrades = useSelector((state: RootState) => state.upgrades.selectedUpgrades);
  const [skipBattery, setSkipBattery] = useState<boolean>(false);

  const hasSolarUpgrade = selectedUpgrades.some((u) => u.category === 'Solar');
  const hasBatteryUpgrade = selectedUpgrades.some((u) => u.category === 'Battery');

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

  const handleSkipBattery = () => {
    setSkipBattery(true);
    if (hasBatteryUpgrade) {
      handleRemoveBattery();
    }
  };

  if (skipBattery) {
    return (
      <div className="step step--battery">
        <div className="step__header">
          <h2 className="step__title">Battery Storage</h2>
          <p className="step__description">Skipped - You can add battery storage later</p>
        </div>

        <div className="step__content">
          <Card variant="bordered">
            <p>You've chosen to skip battery storage for now.</p>
            <Button variant="secondary" onClick={() => setSkipBattery(false)}>
              Add Battery Storage
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="step step--battery">
      <div className="step__header">
        <h2 className="step__title">Battery Storage</h2>
        <p className="step__description">
          Add battery backup for resilience and energy optimization
        </p>
      </div>

      <div className="step__content">
        <Alert type="info">
          Battery storage provides backup power during outages and can optimize solar production.
          {hasSolarUpgrade && ' Pairs perfectly with your solar system!'}
        </Alert>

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

        {hasBatteryUpgrade && (
          <Card variant="highlighted">
            <div className="battery-selected">
              <Alert type="success">Battery storage added to your plan!</Alert>
              <Button variant="secondary" onClick={handleRemoveBattery}>
                Remove Battery
              </Button>
            </div>
          </Card>
        )}

        {!hasBatteryUpgrade && (
          <div className="battery-skip">
            <Button variant="ghost" onClick={handleSkipBattery}>
              Skip Battery Storage for Now
            </Button>
          </div>
        )}

        <Card variant="bordered" title="Important Considerations">
          <ul className="battery-considerations">
            <li>
              <strong>Installation:</strong> Requires professional installation, typically
              completed in 1-2 days
            </li>
            <li>
              <strong>Space:</strong> Indoor or outdoor installation, about the size of a
              small air conditioning unit
            </li>
            <li>
              <strong>Permits:</strong> Local permits may be required, installer will handle
            </li>
            <li>
              <strong>Incentives:</strong> Federal tax credit available, especially when
              paired with solar
            </li>
            <li>
              <strong>Warranty:</strong> Typically 10 years with guaranteed capacity retention
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
};
