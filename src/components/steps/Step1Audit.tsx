/**
 * Step 1: Property Audit
 * Property details, envelope, and existing equipment forms
 */

import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store/store';
import { setProperty, setEnvelope, setExisting, setUtilityRates } from '../../store/slices/auditSlice';
import { ValidationService } from '../../services/ValidationService';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { Card } from '../common/Card';
import { Alert } from '../common/Alert';
import { Tooltip } from '../common/Tooltip';
import { PROPERTY_TYPES } from '../../utils/constants';
import type { PropertyType } from '../../utils/constants';

export const Step1Audit: React.FC = () => {
  const dispatch = useDispatch();
  const audit = useSelector((state: RootState) => state.audit);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [warnings, setWarnings] = useState<Record<string, string>>({});

  // Validate on change
  useEffect(() => {
    const validation = ValidationService.validateAudit(
      audit.property,
      audit.envelope,
      audit.existing
    );

    const errorMap: Record<string, string> = {};
    const warningMap: Record<string, string> = {};

    validation.errors.forEach((e) => {
      errorMap[e.field] = e.message;
    });

    validation.warnings.forEach((w) => {
      warningMap[w.field] = w.message;
    });

    setErrors(errorMap);
    setWarnings(warningMap);
  }, [audit]);

  return (
    <div className="step step--audit">
      <div className="step__header">
        <h2 className="step__title">Property Audit</h2>
        <p className="step__description">
          Tell us about your home and current energy systems
        </p>
      </div>

      <div className="step__content">
        {/* Property Details */}
        <Card title="Property Details" variant="bordered">
          <div className="form-grid">
            <Select
              label="Property Type"
              name="propertyType"
              value={audit.property.type || ''}
              onChange={(value) =>
                dispatch(
                  setProperty({
                    type: value as PropertyType,
                    squareFootage: PROPERTY_TYPES[value as PropertyType]?.sqft || audit.property.squareFootage,
                    occupants: PROPERTY_TYPES[value as PropertyType]?.occupants || audit.property.occupants,
                  })
                )
              }
              options={Object.entries(PROPERTY_TYPES).map(([key, val]) => ({
                value: key,
                label: val.label,
              }))}
              required
              error={errors.type}
            />

            <Input
              label="Square Footage"
              name="squareFootage"
              type="number"
              value={audit.property.squareFootage || 0}
              onChange={(value) => dispatch(setProperty({ squareFootage: Number(value) }))}
              required
              min={500}
              max={10000}
              error={errors.squareFootage}
              warning={warnings.squareFootage}
              helpText="Conditioned living space"
            />

            <Input
              label="Year Built"
              name="yearBuilt"
              type="number"
              value={audit.property.yearBuilt || 1990}
              onChange={(value) => dispatch(setProperty({ yearBuilt: Number(value) }))}
              required
              min={1800}
              max={new Date().getFullYear()}
              error={errors.yearBuilt}
              warning={warnings.yearBuilt}
            />

            <Input
              label="ZIP Code"
              name="zipCode"
              type="text"
              value={audit.property.zipCode || ''}
              onChange={(value) => dispatch(setProperty({ zipCode: String(value) }))}
              required
              error={errors.zipCode}
              helpText="For climate zone and utility rates"
            />

            <Input
              label="Stories"
              name="stories"
              type="number"
              value={audit.property.stories || 1}
              onChange={(value) => dispatch(setProperty({ stories: Number(value) }))}
              required
              min={1}
              max={5}
            />

            <Input
              label="Occupants"
              name="occupants"
              type="number"
              value={audit.property.occupants || 3}
              onChange={(value) => dispatch(setProperty({ occupants: Number(value) }))}
              required
              min={1}
              max={20}
              error={errors.occupants}
              warning={warnings.occupants}
            />
          </div>
        </Card>

        {/* Building Envelope */}
        <Card title="Building Envelope" variant="bordered">
          <div className="form-grid">
            <Input
              label={
                <Tooltip content="Attic insulation R-value. Higher is better. Recommended: R-49+">
                  <span>Attic R-Value</span>
                </Tooltip>
              }
              name="atticRValue"
              type="number"
              value={audit.envelope.insulationRValue?.attic || 30}
              onChange={(value) =>
                dispatch(
                  setEnvelope({
                    insulationRValue: {
                      ...audit.envelope.insulationRValue!,
                      attic: Number(value),
                    },
                  })
                )
              }
              min={0}
              max={100}
              error={errors.attic}
              warning={warnings.attic}
            />

            <Input
              label={
                <Tooltip content="Wall insulation R-value. Recommended: R-13 to R-21">
                  <span>Wall R-Value</span>
                </Tooltip>
              }
              name="wallRValue"
              type="number"
              value={audit.envelope.insulationRValue?.walls || 13}
              onChange={(value) =>
                dispatch(
                  setEnvelope({
                    insulationRValue: {
                      ...audit.envelope.insulationRValue!,
                      walls: Number(value),
                    },
                  })
                )
              }
              min={0}
              max={50}
              error={errors.walls}
              warning={warnings.walls}
            />

            <Input
              label="Basement R-Value"
              name="basementRValue"
              type="number"
              value={audit.envelope.insulationRValue?.basement || 11}
              onChange={(value) =>
                dispatch(
                  setEnvelope({
                    insulationRValue: {
                      ...audit.envelope.insulationRValue!,
                      basement: Number(value),
                    },
                  })
                )
              }
              min={0}
              max={50}
              error={errors.basement}
            />

            <Select
              label="Window Type"
              name="windowType"
              value={audit.envelope.windows?.type || 'double-pane'}
              onChange={(value) =>
                dispatch(
                  setEnvelope({
                    windows: {
                      ...audit.envelope.windows!,
                      type: value as 'single-pane' | 'double-pane' | 'triple-pane',
                    },
                  })
                )
              }
              options={[
                { value: 'single-pane', label: 'Single Pane' },
                { value: 'double-pane', label: 'Double Pane' },
                { value: 'triple-pane', label: 'Triple Pane' },
              ]}
            />

            <Input
              label="Window Count"
              name="windowCount"
              type="number"
              value={audit.envelope.windows?.count || 12}
              onChange={(value) =>
                dispatch(
                  setEnvelope({
                    windows: {
                      ...audit.envelope.windows!,
                      count: Number(value),
                    },
                  })
                )
              }
              min={1}
              max={100}
              error={errors.count}
            />

            <Input
              label={
                <Tooltip content="Window U-Factor. Lower is better. Range: 0.15-1.2">
                  <span>Window U-Factor</span>
                </Tooltip>
              }
              name="windowUFactor"
              type="number"
              step={0.01}
              value={audit.envelope.windows?.uFactor || 0.30}
              onChange={(value) =>
                dispatch(
                  setEnvelope({
                    windows: {
                      ...audit.envelope.windows!,
                      uFactor: Number(value),
                    },
                  })
                )
              }
              min={0.15}
              max={1.2}
              error={errors.uFactor}
              warning={warnings.uFactor}
            />
          </div>

          <div className="form-section">
            <h4>Air Leakage</h4>
            <div className="form-grid">
              <Input
                label={
                  <Tooltip content="Air Changes per Hour at 50 Pascals. Lower is better. Good: <3, Average: 3-7, Poor: >7">
                    <span>ACH50</span>
                  </Tooltip>
                }
                name="ach50"
                type="number"
                step={0.1}
                value={audit.envelope.airLeakage?.ach50 || 7}
                onChange={(value) =>
                  dispatch(
                    setEnvelope({
                      airLeakage: {
                        ...audit.envelope.airLeakage!,
                        ach50: Number(value),
                      },
                    })
                  )
                }
                min={0}
                max={30}
                error={errors.ach50}
                warning={warnings.ach50}
              />

              <Select
                label="Estimated Air Leakage Level"
                name="airLeakageLevel"
                value={audit.envelope.airLeakage?.estimatedLevel || 'average'}
                onChange={(value) =>
                  dispatch(
                    setEnvelope({
                      airLeakage: {
                        ...audit.envelope.airLeakage!,
                        estimatedLevel: value as 'poor' | 'average' | 'good' | 'excellent',
                      },
                    })
                  )
                }
                options={[
                  { value: 'poor', label: 'Poor - Very leaky' },
                  { value: 'average', label: 'Average - Some leaks' },
                  { value: 'good', label: 'Good - Well sealed' },
                  { value: 'excellent', label: 'Excellent - Very tight' },
                ]}
              />
            </div>
          </div>
        </Card>

        {/* Existing Equipment */}
        <Card title="Existing Equipment" variant="bordered">
          <div className="form-section">
            <h4>Heating System</h4>
            <div className="form-grid">
              <Select
                label="Heating Type"
                name="heatingType"
                value={audit.existing.heating?.type || 'gas-furnace'}
                onChange={(value) =>
                  dispatch(
                    setExisting({
                      heating: {
                        ...audit.existing.heating!,
                        type: value as any,
                      },
                    })
                  )
                }
                options={[
                  { value: 'gas-furnace', label: 'Gas Furnace' },
                  { value: 'electric-resistance', label: 'Electric Resistance' },
                  { value: 'oil-furnace', label: 'Oil Furnace' },
                  { value: 'propane', label: 'Propane' },
                  { value: 'heat-pump', label: 'Heat Pump' },
                  { value: 'none', label: 'None' },
                ]}
              />

              <Input
                label="Age (years)"
                name="heatingAge"
                type="number"
                value={audit.existing.heating?.age || 10}
                onChange={(value) =>
                  dispatch(
                    setExisting({
                      heating: {
                        ...audit.existing.heating!,
                        age: Number(value),
                      },
                    })
                  )
                }
                min={0}
                max={100}
                error={errors['heating.age']}
                warning={warnings['heating.age']}
              />

              <Input
                label="Efficiency (AFUE %)"
                name="heatingEfficiency"
                type="number"
                value={audit.existing.heating?.efficiency || 80}
                onChange={(value) =>
                  dispatch(
                    setExisting({
                      heating: {
                        ...audit.existing.heating!,
                        efficiency: Number(value),
                      },
                    })
                  )
                }
                min={0}
                max={100}
                error={errors['heating.efficiency']}
                warning={warnings['heating.efficiency']}
                suffix="%"
              />

              <Input
                label="Annual Heating Cost"
                name="heatingCost"
                type="number"
                value={audit.existing.heating?.annualCost || 1200}
                onChange={(value) =>
                  dispatch(
                    setExisting({
                      heating: {
                        ...audit.existing.heating!,
                        annualCost: Number(value),
                      },
                    })
                  )
                }
                min={0}
                prefix="$"
                error={errors['heating.annualCost']}
              />
            </div>
          </div>

          <div className="form-section">
            <h4>Cooling System</h4>
            <div className="form-grid">
              <Select
                label="Cooling Type"
                name="coolingType"
                value={audit.existing.cooling?.type || 'central-ac'}
                onChange={(value) =>
                  dispatch(
                    setExisting({
                      cooling: {
                        ...audit.existing.cooling!,
                        type: value as any,
                      },
                    })
                  )
                }
                options={[
                  { value: 'central-ac', label: 'Central AC' },
                  { value: 'window-units', label: 'Window Units' },
                  { value: 'mini-split', label: 'Mini-Split' },
                  { value: 'none', label: 'None' },
                ]}
              />

              <Input
                label="Age (years)"
                name="coolingAge"
                type="number"
                value={audit.existing.cooling?.age || 10}
                onChange={(value) =>
                  dispatch(
                    setExisting({
                      cooling: {
                        ...audit.existing.cooling!,
                        age: Number(value),
                      },
                    })
                  )
                }
                min={0}
                max={100}
                error={errors['cooling.age']}
                warning={warnings['cooling.age']}
              />

              <Input
                label="SEER Rating"
                name="coolingSEER"
                type="number"
                value={audit.existing.cooling?.seer || 13}
                onChange={(value) =>
                  dispatch(
                    setExisting({
                      cooling: {
                        ...audit.existing.cooling!,
                        seer: Number(value),
                      },
                    })
                  )
                }
                min={8}
                max={30}
                error={errors['cooling.seer']}
                warning={warnings['cooling.seer']}
              />

              <Input
                label="Annual Cooling Cost"
                name="coolingCost"
                type="number"
                value={audit.existing.cooling?.annualCost || 600}
                onChange={(value) =>
                  dispatch(
                    setExisting({
                      cooling: {
                        ...audit.existing.cooling!,
                        annualCost: Number(value),
                      },
                    })
                  )
                }
                min={0}
                prefix="$"
                error={errors['cooling.annualCost']}
              />
            </div>
          </div>

          <div className="form-section">
            <h4>Water Heating</h4>
            <div className="form-grid">
              <Select
                label="Water Heater Type"
                name="waterHeatingType"
                value={audit.existing.waterHeating?.type || 'electric-tank'}
                onChange={(value) =>
                  dispatch(
                    setExisting({
                      waterHeating: {
                        ...audit.existing.waterHeating!,
                        type: value as any,
                      },
                    })
                  )
                }
                options={[
                  { value: 'electric-tank', label: 'Electric Tank' },
                  { value: 'gas-tank', label: 'Gas Tank' },
                  { value: 'tankless-gas', label: 'Tankless Gas' },
                  { value: 'tankless-electric', label: 'Tankless Electric' },
                  { value: 'heat-pump', label: 'Heat Pump Water Heater' },
                ]}
              />

              <Input
                label="Size (gallons)"
                name="waterHeaterSize"
                type="number"
                value={audit.existing.waterHeating?.size || 50}
                onChange={(value) =>
                  dispatch(
                    setExisting({
                      waterHeating: {
                        ...audit.existing.waterHeating!,
                        size: Number(value),
                      },
                    })
                  )
                }
                min={10}
                max={200}
                error={errors['waterHeating.size']}
                suffix="gal"
              />

              <Input
                label="Age (years)"
                name="waterHeatingAge"
                type="number"
                value={audit.existing.waterHeating?.age || 8}
                onChange={(value) =>
                  dispatch(
                    setExisting({
                      waterHeating: {
                        ...audit.existing.waterHeating!,
                        age: Number(value),
                      },
                    })
                  )
                }
                min={0}
                max={50}
                error={errors['waterHeating.age']}
                warning={warnings['waterHeating.age']}
              />

              <Input
                label="Efficiency (UEF)"
                name="waterHeatingEfficiency"
                type="number"
                step={0.01}
                value={audit.existing.waterHeating?.efficiency || 0.90}
                onChange={(value) =>
                  dispatch(
                    setExisting({
                      waterHeating: {
                        ...audit.existing.waterHeating!,
                        efficiency: Number(value),
                      },
                    })
                  )
                }
                min={0}
                max={5}
                error={errors['waterHeating.efficiency']}
                warning={warnings['waterHeating.efficiency']}
              />

              <Input
                label="Annual Water Heating Cost"
                name="waterHeatingCost"
                type="number"
                value={audit.existing.waterHeating?.annualCost || 600}
                onChange={(value) =>
                  dispatch(
                    setExisting({
                      waterHeating: {
                        ...audit.existing.waterHeating!,
                        annualCost: Number(value),
                      },
                    })
                  )
                }
                min={0}
                prefix="$"
                error={errors['waterHeating.annualCost']}
              />
            </div>
          </div>
        </Card>

        {/* Utility Rates */}
        <Card title="Utility Rates" variant="bordered">
          <div className="form-grid">
            <Input
              label="Electric Rate"
              name="electricRate"
              type="number"
              step={0.01}
              value={audit.utilityRates.electricRate}
              onChange={(value) => dispatch(setUtilityRates({ electricRate: Number(value) }))}
              min={0}
              max={1}
              prefix="$"
              suffix="per kWh"
              helpText="Check your utility bill for your average rate"
            />

            <Input
              label="Gas Rate (if applicable)"
              name="gasRate"
              type="number"
              step={0.01}
              value={audit.utilityRates.gasRate || 0}
              onChange={(value) => dispatch(setUtilityRates({ gasRate: Number(value) }))}
              min={0}
              max={10}
              prefix="$"
              suffix="per therm"
            />

            <Input
              label="Fixed Monthly Charge"
              name="fixedCharge"
              type="number"
              value={audit.utilityRates.fixedMonthlyCharge || 0}
              onChange={(value) => dispatch(setUtilityRates({ fixedMonthlyCharge: Number(value) }))}
              min={0}
              prefix="$"
            />
          </div>
        </Card>

        {Object.keys(warnings).length > 0 && (
          <Alert type="warning" title="Recommendations">
            <ul>
              {Object.values(warnings).map((warning, i) => (
                <li key={i}>{warning}</li>
              ))}
            </ul>
          </Alert>
        )}
      </div>
    </div>
  );
};
