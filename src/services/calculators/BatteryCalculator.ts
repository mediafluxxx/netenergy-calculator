/**
 * Battery Storage Calculator
 * Handles energy storage system calculations and backup analysis
 */

import { BaseCalculator } from './BaseCalculator';
import type { EnergyCalculation, BatterySystem, PropertyDetails } from '../../types';

interface BatteryInputs {
  property: PropertyDetails;
  solarProduction?: number; // Annual kWh
  criticalLoads?: number; // kW
  backupHours?: number;
  timeOfUseOptimization?: boolean;
}

export class BatteryCalculator extends BaseCalculator {
  /**
   * Calculate battery storage benefits
   */
  calculate(
    _currentSystem: null,
    batterySystem?: Partial<BatterySystem>,
    inputs?: BatteryInputs
  ): EnergyCalculation {
    if (!batterySystem) {
      return {
        category: 'Battery Storage',
        currentUsage: { kwhPerYear: 0, annualCost: 0 },
        upgradeUsage: { kwhPerYear: 0, annualCost: 0 },
        savings: { kwhPerYear: 0, annualCost: 0, percentReduction: 0 },
      };
    }

    // Calculate savings from time-of-use arbitrage
    const touSavings = inputs?.timeOfUseOptimization
      ? this.calculateTOUSavings(batterySystem, inputs)
      : 0;

    // Calculate backup value (not direct savings, but value)
    // Note: backupValue is calculated for informational purposes but not included in savings
    this.calculateBackupValue(batterySystem, inputs);

    // Calculate self-consumption improvement with solar
    const selfConsumptionSavings = inputs?.solarProduction
      ? this.calculateSelfConsumptionSavings(batterySystem, inputs)
      : 0;

    const totalSavings = touSavings + selfConsumptionSavings;

    return {
      category: 'Battery Storage',
      currentUsage: {
        kwhPerYear: 0,
        annualCost: 0,
      },
      upgradeUsage: {
        kwhPerYear: 0,
        annualCost: -totalSavings, // Negative = savings
      },
      savings: {
        kwhPerYear: 0,
        annualCost: totalSavings,
        percentReduction: 0,
      },
    };
  }

  /**
   * Calculate savings from time-of-use rate optimization
   */
  private calculateTOUSavings(
    battery: Partial<BatterySystem>,
    _inputs?: BatteryInputs
  ): number {
    // Assume TOU rates: off-peak $0.08, peak $0.25
    const offPeakRate = 0.08;
    const peakRate = 0.25;
    const rateDiff = peakRate - offPeakRate;

    // Estimate daily cycles
    const usableCapacity = (battery.capacity?.storage || 13.5) * 0.90; // 90% usable
    const dailyCycles = 0.8; // 80% utilization on average
    const efficiency = battery.roundTripEfficiency || 90;

    const dailyShiftedKwh = usableCapacity * dailyCycles * (efficiency / 100);
    const annualShiftedKwh = dailyShiftedKwh * 365;
    const annualSavings = annualShiftedKwh * rateDiff;

    return Math.round(annualSavings);
  }

  /**
   * Calculate value of backup power capability
   */
  private calculateBackupValue(
    battery: Partial<BatterySystem>,
    inputs?: BatteryInputs
  ): number {
    // This is subjective value, not direct financial savings
    // Can be quantified by avoiding losses during outages
    const criticalLoads = inputs?.criticalLoads || 5; // kW
    const backupHours = inputs?.backupHours || 12;
    const capacity = battery.capacity?.storage || 13.5;

    const hoursAvailable = (capacity * 0.90) / criticalLoads;
    const meetsBackupNeeds = hoursAvailable >= backupHours;

    // Not included in financial savings, but noted for user
    return meetsBackupNeeds ? 1 : 0; // Boolean indicator
  }

  /**
   * Calculate increased self-consumption savings with solar
   */
  private calculateSelfConsumptionSavings(
    _battery: Partial<BatterySystem>,
    inputs?: BatteryInputs
  ): number {
    const solarProduction = inputs?.solarProduction || 0;
    const electricRate = this.utilityRates.electricRate || 0.12;
    const feedInRate = this.utilityRates.solarFeedInRate || electricRate * 0.75;

    // Without battery: ~30% self-consumption, 70% exported
    // With battery: ~80% self-consumption, 20% exported
    const withoutBattery = solarProduction * 0.30 * electricRate +
                          solarProduction * 0.70 * feedInRate;
    const withBattery = solarProduction * 0.80 * electricRate +
                       solarProduction * 0.20 * feedInRate;

    return Math.round(withBattery - withoutBattery);
  }

  /**
   * Calculate backup duration for loads
   */
  static calculateBackupDuration(
    batteryCapacity: number,
    criticalLoads: number,
    usableCapacity: number = 0.90
  ): number {
    const usableKwh = batteryCapacity * usableCapacity;
    return usableKwh / criticalLoads;
  }

  /**
   * Recommend battery size based on usage
   */
  static recommendBatterySize(
    dailyUsage: number,
    backupHours: number = 12,
    criticalLoadPercentage: number = 0.50
  ): number {
    const dailyKwh = dailyUsage / 365;
    const criticalDailyKwh = dailyKwh * criticalLoadPercentage;
    const hourlyKw = criticalDailyKwh / 24;
    const neededCapacity = hourlyKw * backupHours;

    // Round up to common battery sizes
    if (neededCapacity <= 10) return 10;
    if (neededCapacity <= 13.5) return 13.5;
    if (neededCapacity <= 20) return 20;
    return Math.ceil(neededCapacity / 5) * 5;
  }

  /**
   * Calculate cycling impact on lifespan
   */
  static calculateCycleLife(
    ratedCycles: number,
    dailyCycles: number = 1,
    depthOfDischarge: number = 0.80
  ): number {
    // Adjust for depth of discharge
    const effectiveCycles = ratedCycles * (0.80 / depthOfDischarge);
    const yearsOfLife = effectiveCycles / (dailyCycles * 365);
    return Math.round(yearsOfLife * 10) / 10;
  }
}
