/**
 * Step 2: Equipment Selection
 * Compare and select upgrade equipment
 */

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store/store';
import { addUpgrade, removeUpgrade } from '../../store/slices/upgradesSlice';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Alert } from '../common/Alert';
import { formatCurrency, formatBtu } from '../../utils/formatting';
import type { HeatPump, WaterHeater, EquipmentUpgrade } from '../../types';

// Mock product data - in real app, this would come from a database/API
const MOCK_HEAT_PUMPS: HeatPump[] = [
  {
    id: 'hp1',
    brand: 'Mitsubishi',
    model: 'MXZ-5C42NAHZ',
    category: 'Heating',
    type: 'upgrade',
    efficiency: { cop: 3.5, seer: 20, hspf: 10 },
    capacity: { heating: 48000, cooling: 48000 },
    lifespan: 20,
    description: 'High-efficiency multi-zone heat pump system',
    energyStarCertified: true,
    operatingRange: { heatingMin: -13, coolingMax: 115 },
    installation: {
      equipmentCost: 8000,
      laborCost: 3000,
      totalCost: 11000,
      laborHours: 24,
      difficulty: 'professional',
      timeframe: '2-3 days',
    },
    rebates: {
      federal: 2000,
      state: 1000,
      utility: 500,
      total: 3500,
    },
    operating: {
      annualHeatingCost: 600,
      annualCoolingCost: 300,
      totalAnnual: 900,
    },
    warranty: { parts: 5, compressor: 12, labor: 1 },
    features: ['Multi-zone', 'Variable speed', 'WiFi control', 'Quiet operation'],
    recommendedFor: ['2000-3000 sq ft', 'Cold climates', 'Whole-house comfort'],
  },
  {
    id: 'hp2',
    brand: 'Daikin',
    model: 'DZ18TC',
    category: 'Heating',
    type: 'upgrade',
    efficiency: { cop: 3.2, seer: 18, hspf: 9.5 },
    capacity: { heating: 42000, cooling: 42000 },
    lifespan: 18,
    description: 'Mid-range cold-climate heat pump',
    energyStarCertified: true,
    operatingRange: { heatingMin: -5, coolingMax: 110 },
    installation: {
      equipmentCost: 6500,
      laborCost: 2500,
      totalCost: 9000,
      laborHours: 20,
      difficulty: 'professional',
      timeframe: '2 days',
    },
    rebates: {
      federal: 2000,
      state: 800,
      utility: 400,
      total: 3200,
    },
    operating: {
      annualHeatingCost: 700,
      annualCoolingCost: 350,
      totalAnnual: 1050,
    },
    warranty: { parts: 5, compressor: 10, labor: 1 },
    features: ['Cold climate rated', 'Variable speed', 'Quiet operation'],
    recommendedFor: ['1500-2500 sq ft', 'Moderate to cold climates'],
  },
];

const MOCK_WATER_HEATERS: WaterHeater[] = [
  {
    id: 'wh1',
    brand: 'Rheem',
    model: 'ProTerra 65',
    category: 'Water Heating',
    type: 'upgrade',
    efficiency: { uniformEnergyFactor: 3.75 },
    capacity: { storage: 65 },
    watts: 4500,
    hoursPerDay: 3,
    lifespan: 15,
    description: 'High-efficiency heat pump water heater',
    energyStarCertified: true,
    fuelType: 'heat-pump',
    installation: {
      equipmentCost: 1800,
      laborCost: 800,
      totalCost: 2600,
      laborHours: 6,
      difficulty: 'professional',
      timeframe: '1 day',
    },
    rebates: {
      federal: 2000,
      state: 300,
      utility: 200,
      total: 2500,
    },
    operating: {
      annualWaterHeatingCost: 200,
      totalAnnual: 200,
    },
    warranty: { parts: 6, labor: 1 },
  },
  {
    id: 'wh2',
    brand: 'AO Smith',
    model: 'Voltex 60',
    category: 'Water Heating',
    type: 'upgrade',
    efficiency: { uniformEnergyFactor: 3.45 },
    capacity: { storage: 60 },
    watts: 4500,
    hoursPerDay: 3,
    lifespan: 14,
    description: 'Efficient heat pump water heater with WiFi',
    energyStarCertified: true,
    fuelType: 'heat-pump',
    installation: {
      equipmentCost: 1600,
      laborCost: 700,
      totalCost: 2300,
      laborHours: 5,
      difficulty: 'professional',
      timeframe: '1 day',
    },
    rebates: {
      federal: 2000,
      state: 300,
      utility: 150,
      total: 2450,
    },
    operating: {
      annualWaterHeatingCost: 220,
      totalAnnual: 220,
    },
    warranty: { parts: 6, labor: 1 },
  },
];

export const Step2Products: React.FC = () => {
  const dispatch = useDispatch();
  const selectedUpgrades = useSelector((state: RootState) => state.upgrades.selectedUpgrades);
  const [category, setCategory] = useState<'heating' | 'waterHeating'>('heating');

  const hasHeatingUpgrade = selectedUpgrades.some((u) => u.category === 'Heating');
  const hasWaterHeatingUpgrade = selectedUpgrades.some((u) => u.category === 'Water Heating');

  const handleSelectHeatPump = (hp: HeatPump) => {
    const upgrade: EquipmentUpgrade = {
      id: `upgrade-${hp.id}`,
      equipmentId: hp.id,
      category: 'Heating',
      action: 'replace',
      priority: 1,
    };
    dispatch(addUpgrade(upgrade));
  };

  const handleSelectWaterHeater = (wh: WaterHeater) => {
    const upgrade: EquipmentUpgrade = {
      id: `upgrade-${wh.id}`,
      equipmentId: wh.id,
      category: 'Water Heating',
      action: 'replace',
      priority: 2,
    };
    dispatch(addUpgrade(upgrade));
  };

  const handleRemoveUpgrade = (category: string) => {
    const upgrade = selectedUpgrades.find((u) => u.category === category);
    if (upgrade) {
      dispatch(removeUpgrade(upgrade.id));
    }
  };

  return (
    <div className="step step--products">
      <div className="step__header">
        <h2 className="step__title">Equipment Selection</h2>
        <p className="step__description">
          Compare and select high-efficiency equipment for your upgrade
        </p>
      </div>

      <div className="step__content">
        <div className="product-categories">
          <Button
            variant={category === 'heating' ? 'primary' : 'secondary'}
            onClick={() => setCategory('heating')}
          >
            Heat Pumps
          </Button>
          <Button
            variant={category === 'waterHeating' ? 'primary' : 'secondary'}
            onClick={() => setCategory('waterHeating')}
          >
            Water Heaters
          </Button>
        </div>

        {category === 'heating' && (
          <>
            {hasHeatingUpgrade && (
              <Alert type="success">
                Heat pump selected! This will replace your heating and cooling systems.
              </Alert>
            )}

            <div className="product-grid">
              {MOCK_HEAT_PUMPS.map((hp) => (
                <Card
                  key={hp.id}
                  variant="bordered"
                  hoverable
                  className="product-card"
                >
                  <div className="product-card__header">
                    <h3 className="product-card__title">
                      {hp.brand} {hp.model}
                    </h3>
                    {hp.energyStarCertified && (
                      <span className="product-card__badge">ENERGY STAR</span>
                    )}
                  </div>

                  <p className="product-card__description">{hp.description}</p>

                  <div className="product-card__specs">
                    <div className="product-card__spec">
                      <span className="product-card__spec-label">Capacity:</span>
                      <span>{formatBtu(hp.capacity.heating!)}</span>
                    </div>
                    <div className="product-card__spec">
                      <span className="product-card__spec-label">SEER:</span>
                      <span>{hp.efficiency.seer}</span>
                    </div>
                    <div className="product-card__spec">
                      <span className="product-card__spec-label">HSPF:</span>
                      <span>{hp.efficiency.hspf}</span>
                    </div>
                    <div className="product-card__spec">
                      <span className="product-card__spec-label">COP:</span>
                      <span>{hp.efficiency.cop}</span>
                    </div>
                  </div>

                  <div className="product-card__pricing">
                    <div className="product-card__price-row">
                      <span>Equipment + Install:</span>
                      <span>{formatCurrency(hp.installation.totalCost)}</span>
                    </div>
                    <div className="product-card__price-row">
                      <span>Total Rebates:</span>
                      <span className="product-card__rebate">
                        -{formatCurrency(hp.rebates.total)}
                      </span>
                    </div>
                    <div className="product-card__price-row product-card__price-row--total">
                      <span>Net Cost:</span>
                      <span>
                        {formatCurrency(hp.installation.totalCost - hp.rebates.total)}
                      </span>
                    </div>
                  </div>

                  <div className="product-card__features">
                    {hp.features.map((feature, i) => (
                      <span key={i} className="product-card__feature-tag">
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="product-card__actions">
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={() => handleSelectHeatPump(hp)}
                    >
                      Select This System
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}

        {category === 'waterHeating' && (
          <>
            {hasWaterHeatingUpgrade && (
              <Alert type="success">
                Heat pump water heater selected! This will significantly reduce water heating costs.
              </Alert>
            )}

            <div className="product-grid">
              {MOCK_WATER_HEATERS.map((wh) => (
                <Card
                  key={wh.id}
                  variant="bordered"
                  hoverable
                  className="product-card"
                >
                  <div className="product-card__header">
                    <h3 className="product-card__title">
                      {wh.brand} {wh.model}
                    </h3>
                    {wh.energyStarCertified && (
                      <span className="product-card__badge">ENERGY STAR</span>
                    )}
                  </div>

                  <p className="product-card__description">{wh.description}</p>

                  <div className="product-card__specs">
                    <div className="product-card__spec">
                      <span className="product-card__spec-label">Capacity:</span>
                      <span>{wh.capacity.storage} gallons</span>
                    </div>
                    <div className="product-card__spec">
                      <span className="product-card__spec-label">UEF:</span>
                      <span>{wh.efficiency.uniformEnergyFactor}</span>
                    </div>
                    <div className="product-card__spec">
                      <span className="product-card__spec-label">Type:</span>
                      <span>Heat Pump</span>
                    </div>
                    <div className="product-card__spec">
                      <span className="product-card__spec-label">Lifespan:</span>
                      <span>{wh.lifespan} years</span>
                    </div>
                  </div>

                  <div className="product-card__pricing">
                    <div className="product-card__price-row">
                      <span>Equipment + Install:</span>
                      <span>{formatCurrency(wh.installation.totalCost)}</span>
                    </div>
                    <div className="product-card__price-row">
                      <span>Total Rebates:</span>
                      <span className="product-card__rebate">
                        -{formatCurrency(wh.rebates!.total)}
                      </span>
                    </div>
                    <div className="product-card__price-row product-card__price-row--total">
                      <span>Net Cost:</span>
                      <span>
                        {formatCurrency(wh.installation.totalCost - wh.rebates!.total)}
                      </span>
                    </div>
                  </div>

                  <div className="product-card__actions">
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={() => handleSelectWaterHeater(wh)}
                    >
                      Select This System
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}

        {(hasHeatingUpgrade || hasWaterHeatingUpgrade) && (
          <Card variant="highlighted" title="Selected Systems">
            <div className="selected-systems">
              {hasHeatingUpgrade && (
                <div className="selected-system">
                  <span>Heat Pump System</span>
                  <Button
                    variant="danger"
                    size="small"
                    onClick={() => handleRemoveUpgrade('Heating')}
                  >
                    Remove
                  </Button>
                </div>
              )}
              {hasWaterHeatingUpgrade && (
                <div className="selected-system">
                  <span>Heat Pump Water Heater</span>
                  <Button
                    variant="danger"
                    size="small"
                    onClick={() => handleRemoveUpgrade('Water Heating')}
                  >
                    Remove
                  </Button>
                </div>
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
