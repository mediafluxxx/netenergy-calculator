/**
 * Base Calculator Abstract Class
 * Foundation for all specialized calculators
 */

import type { UtilityRates, EnergyCalculation } from '../../types';

export abstract class BaseCalculator {
  protected utilityRates: UtilityRates;

  constructor(utilityRates: UtilityRates) {
    this.utilityRates = utilityRates;
  }

  /**
   * Convert kWh to annual cost
   */
  protected kwhToAnnualCost(kwhPerYear: number): number {
    return kwhPerYear * this.utilityRates.electricRate;
  }

  /**
   * Convert therms to annual cost
   */
  protected thermsToAnnualCost(thermsPerYear: number): number {
    return thermsPerYear * (this.utilityRates.gasRate || 1.5);
  }

  /**
   * Calculate percentage reduction
   */
  protected calculateReduction(current: number, upgrade: number): number {
    if (current === 0) return 0;
    return ((current - upgrade) / current) * 100;
  }

  /**
   * Abstract method to be implemented by each specialized calculator
   */
  abstract calculate(currentSystem: any, upgradeSystem?: any): EnergyCalculation;

  /**
   * Update utility rates
   */
  updateRates(rates: UtilityRates): void {
    this.utilityRates = rates;
  }
}
