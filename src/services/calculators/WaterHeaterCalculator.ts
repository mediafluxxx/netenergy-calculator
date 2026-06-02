/**
 * Water Heater Calculator
 * Handles water heating system calculations
 */

import { BaseCalculator } from './BaseCalculator';
import type { EnergyCalculation, WaterHeater, PropertyDetails } from '../../types';

interface WaterHeaterInputs {
  property: PropertyDetails;
  gallonsPerDay?: number; // Hot water usage
}

export class WaterHeaterCalculator extends BaseCalculator {
  /**
   * Calculate water heating energy usage and costs
   */
  calculate(
    currentSystem: Partial<WaterHeater>,
    upgradeSystem?: Partial<WaterHeater>,
    inputs?: WaterHeaterInputs
  ): EnergyCalculation {
    const occupants = inputs?.property.occupants || 3;
    const gallonsPerDay = inputs?.gallonsPerDay || this.estimateHotWaterUsage(occupants);

    // Current system calculations
    const currentKwh = this.calculateWaterHeatingKwh(
      gallonsPerDay,
      currentSystem.efficiency?.uniformEnergyFactor || 0.90,
      currentSystem.watts || 4500
    );
    const currentCost = currentSystem.operating?.totalAnnual ||
                       this.kwhToAnnualCost(currentKwh);

    // Upgrade system calculations (if provided)
    let upgradeKwh = currentKwh;
    let upgradeCost = currentCost;

    if (upgradeSystem) {
      upgradeKwh = this.calculateWaterHeatingKwh(
        gallonsPerDay,
        upgradeSystem.efficiency?.uniformEnergyFactor || 3.5,
        upgradeSystem.watts || 870
      );
      upgradeCost = upgradeSystem.operating?.totalAnnual ||
                   this.kwhToAnnualCost(upgradeKwh);
    }

    return {
      category: 'Water Heating',
      currentUsage: {
        kwhPerYear: currentKwh,
        annualCost: currentCost,
      },
      upgradeUsage: {
        kwhPerYear: upgradeKwh,
        annualCost: upgradeCost,
      },
      savings: {
        kwhPerYear: currentKwh - upgradeKwh,
        annualCost: currentCost - upgradeCost,
        percentReduction: this.calculateReduction(currentCost, upgradeCost),
      },
    };
  }

  /**
   * Calculate annual kWh for water heating
   */
  private calculateWaterHeatingKwh(
    gallonsPerDay: number,
    efficiency: number,
    _watts: number
  ): number {
    // Energy to heat water: gallons × 8.33 lbs/gal × 1 BTU/lb°F × temp rise (60°F)
    const btuPerDay = gallonsPerDay * 8.33 * 60;
    const kwhPerDay = btuPerDay / 3412; // Convert BTU to kWh
    const annualKwh = (kwhPerDay * 365) / efficiency;

    return annualKwh;
  }

  /**
   * Estimate hot water usage based on occupants
   */
  private estimateHotWaterUsage(occupants: number): number {
    // Average: 20 gallons per person per day
    return occupants * 20;
  }

  /**
   * Calculate tank size recommendation
   */
  static recommendTankSize(occupants: number): number {
    // General rule: 40 gal for 1-2 people, 50 gal for 2-3, 80 gal for 4-5
    if (occupants <= 2) return 40;
    if (occupants <= 3) return 50;
    if (occupants <= 4) return 65;
    return 80;
  }

  /**
   * Calculate recovery time
   */
  static calculateRecoveryTime(
    tankSize: number,
    watts: number,
    tempRise: number = 60
  ): number {
    // Time in hours to heat full tank
    const btuNeeded = tankSize * 8.33 * tempRise;
    const btuPerHour = watts * 3.412;
    return btuNeeded / btuPerHour;
  }
}
