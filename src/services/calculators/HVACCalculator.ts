/**
 * HVAC Calculator
 * Handles heating and cooling system calculations
 */

import { BaseCalculator } from './BaseCalculator';
import type { EnergyCalculation, HeatPump, PropertyDetails } from '../../types';

interface HVACInputs {
  property: PropertyDetails;
  heatingDegreeDays?: number; // Default based on climate zone
  coolingDegreeDays?: number;
}

export class HVACCalculator extends BaseCalculator {
  /**
   * Calculate heating/cooling energy usage and costs
   */
  calculate(
    currentSystem: Partial<HeatPump>,
    upgradeSystem?: Partial<HeatPump>,
    inputs?: HVACInputs
  ): EnergyCalculation {
    const squareFootage = inputs?.property.squareFootage || 2000;
    const heatingDegDays = inputs?.heatingDegreeDays || 5000;
    const coolingDegDays = inputs?.coolingDegreeDays || 1000;

    // Current system calculations
    const currentHeatingBTU = this.calculateHeatingLoad(squareFootage, heatingDegDays);
    const currentCoolingBTU = this.calculateCoolingLoad(squareFootage, coolingDegDays);

    const currentEfficiency = currentSystem.efficiency?.cop ||
                             currentSystem.efficiency?.afue ||
                             0.80; // Default gas furnace efficiency

    const currentKwh = this.btuToKwh(currentHeatingBTU + currentCoolingBTU, currentEfficiency);
    const currentCost = currentSystem.operating?.totalAnnual ||
                       this.kwhToAnnualCost(currentKwh);

    // Upgrade system calculations (if provided)
    let upgradeKwh = currentKwh;
    let upgradeCost = currentCost;

    if (upgradeSystem) {
      const upgradeEfficiency = upgradeSystem.efficiency?.cop || 3.0;
      upgradeKwh = this.btuToKwh(currentHeatingBTU + currentCoolingBTU, upgradeEfficiency);
      upgradeCost = upgradeSystem.operating?.totalAnnual ||
                   this.kwhToAnnualCost(upgradeKwh);
    }

    return {
      category: 'Heating & Cooling',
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
   * Calculate heating load in BTU/year
   */
  private calculateHeatingLoad(squareFootage: number, degreeDays: number): number {
    // Simplified calculation: 25 BTU/sq ft/degree day
    return squareFootage * degreeDays * 25;
  }

  /**
   * Calculate cooling load in BTU/year
   */
  private calculateCoolingLoad(squareFootage: number, degreeDays: number): number {
    // Simplified calculation: 20 BTU/sq ft/degree day
    return squareFootage * degreeDays * 20;
  }

  /**
   * Convert BTU to kWh based on system efficiency
   */
  private btuToKwh(btu: number, efficiency: number): number {
    // 1 kWh = 3,412 BTU
    // Adjust for efficiency (COP or AFUE)
    return (btu / 3412) / efficiency;
  }

  /**
   * Estimate heating degree days based on climate zone
   */
  static estimateHeatingDegreeDays(climateZone: string): number {
    const zones: Record<string, number> = {
      '1': 1000,  // Very Hot-Humid
      '2': 2500,  // Hot-Humid
      '3': 3500,  // Warm-Humid
      '4': 5000,  // Mixed-Humid
      '5': 6500,  // Cool-Humid
      '6': 8000,  // Cold-Humid
      '7': 9500,  // Very Cold
      '8': 11000, // Subarctic
    };
    return zones[climateZone] || 5000;
  }

  /**
   * Estimate cooling degree days based on climate zone
   */
  static estimateCoolingDegreeDays(climateZone: string): number {
    const zones: Record<string, number> = {
      '1': 4000,  // Very Hot-Humid
      '2': 2500,  // Hot-Humid
      '3': 1500,  // Warm-Humid
      '4': 1000,  // Mixed-Humid
      '5': 800,   // Cool-Humid
      '6': 500,   // Cold-Humid
      '7': 300,   // Very Cold
      '8': 100,   // Subarctic
    };
    return zones[climateZone] || 1000;
  }
}
