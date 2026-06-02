/**
 * Solar Calculator
 * Handles solar PV system calculations and production estimates
 */

import { BaseCalculator } from './BaseCalculator';
import type { EnergyCalculation, SolarPanel, PropertyDetails } from '../../types';

interface SolarInputs {
  property: PropertyDetails;
  systemSize?: number; // kW DC
  panelCount?: number;
  solarIrradiance?: number; // kWh/m²/day
  azimuth?: number; // degrees (180 = south)
  tilt?: number; // degrees
  shading?: number; // percentage
}

export class SolarCalculator extends BaseCalculator {
  /**
   * Calculate solar production and savings
   */
  calculate(
    _currentSystem: null,
    solarSystem?: Partial<SolarPanel>,
    inputs?: SolarInputs
  ): EnergyCalculation {
    // Current system (no solar)
    const currentKwh = 0;
    const currentCost = 0;

    // Solar system calculations
    const systemSize = inputs?.systemSize ||
                      (inputs?.panelCount || 20) * ((solarSystem?.wattage || 400) / 1000);

    const solarIrradiance = inputs?.solarIrradiance ||
                           this.estimateSolarIrradiance(inputs?.property.zipCode);

    const annualProduction = this.calculateAnnualProduction(
      systemSize,
      solarIrradiance,
      inputs?.azimuth,
      inputs?.tilt,
      inputs?.shading
    );

    const annualValue = annualProduction * (this.utilityRates.electricRate || 0.12);

    return {
      category: 'Solar Production',
      currentUsage: {
        kwhPerYear: currentKwh,
        annualCost: currentCost,
      },
      upgradeUsage: {
        kwhPerYear: -annualProduction, // Negative = production
        annualCost: -annualValue, // Negative = savings/credits
      },
      savings: {
        kwhPerYear: annualProduction,
        annualCost: annualValue,
        percentReduction: 100, // Not applicable for production
      },
    };
  }

  /**
   * Calculate annual solar production in kWh
   */
  private calculateAnnualProduction(
    systemSize: number,
    solarIrradiance: number,
    azimuth: number = 180,
    tilt: number = 30,
    shading: number = 0
  ): number {
    // Base production: system size × irradiance × 365 days
    let annualProduction = systemSize * solarIrradiance * 365;

    // Apply performance ratio (typically 0.75-0.85)
    const performanceRatio = 0.80;
    annualProduction *= performanceRatio;

    // Apply azimuth factor (optimal = 180° south)
    const azimuthFactor = this.getAzimuthFactor(azimuth);
    annualProduction *= azimuthFactor;

    // Apply tilt factor (optimal varies by latitude)
    const tiltFactor = this.getTiltFactor(tilt);
    annualProduction *= tiltFactor;

    // Apply shading factor
    annualProduction *= (1 - shading / 100);

    return Math.round(annualProduction);
  }

  /**
   * Estimate solar irradiance based on location
   */
  private estimateSolarIrradiance(_zipCode?: string): number {
    // Simplified: Return average US value
    // In production, use NREL API or lookup table by zip code
    return 4.5; // kWh/m²/day (US average)
  }

  /**
   * Get azimuth adjustment factor
   */
  private getAzimuthFactor(azimuth: number): number {
    // Optimal is 180° (south)
    const deviation = Math.abs(180 - azimuth);
    if (deviation <= 15) return 1.0;
    if (deviation <= 30) return 0.98;
    if (deviation <= 45) return 0.95;
    if (deviation <= 90) return 0.88;
    return 0.75; // North-facing
  }

  /**
   * Get tilt adjustment factor
   */
  private getTiltFactor(tilt: number): number {
    // Optimal tilt is typically latitude (30-40° for most US)
    if (tilt >= 25 && tilt <= 40) return 1.0;
    if (tilt >= 20 && tilt <= 45) return 0.98;
    if (tilt >= 15 && tilt <= 50) return 0.95;
    if (tilt >= 10 && tilt <= 60) return 0.90;
    return 0.85;
  }

  /**
   * Calculate system size needed to offset usage
   */
  static calculateSystemSize(annualUsageKwh: number, solarIrradiance: number = 4.5): number {
    // Reverse calculation with 80% performance ratio
    const performanceRatio = 0.80;
    const systemSize = annualUsageKwh / (solarIrradiance * 365 * performanceRatio);
    return Math.round(systemSize * 10) / 10; // Round to 1 decimal
  }

  /**
   * Calculate panel count needed
   */
  static calculatePanelCount(systemSize: number, panelWattage: number = 400): number {
    return Math.ceil((systemSize * 1000) / panelWattage);
  }

  /**
   * Calculate roof area needed
   */
  static calculateRoofArea(panelCount: number, panelLength: number = 65, panelWidth: number = 39): number {
    // Add 25% for spacing and access
    const panelArea = (panelLength * panelWidth) / 144; // Convert to sq ft
    return Math.ceil(panelArea * panelCount * 1.25);
  }

  /**
   * Calculate production degradation over time
   */
  static calculateDegradedProduction(
    initialProduction: number,
    years: number,
    degradationRate: number = 0.5
  ): number {
    // Compound degradation
    return initialProduction * Math.pow(1 - degradationRate / 100, years);
  }
}
