/**
 * Main Calculator Engine
 * Orchestrates all specialized calculators and generates comprehensive results
 */

import { HVACCalculator } from './calculators/HVACCalculator';
import { WaterHeaterCalculator } from './calculators/WaterHeaterCalculator';
import { SolarCalculator } from './calculators/SolarCalculator';
import { BatteryCalculator } from './calculators/BatteryCalculator';

import type {
  CalculationInputs,
  CalculationResult,
  UtilityRates,
  EnvironmentalImpact,
  FinancialAnalysis,
  EnergyCalculation,
} from '../types';

export class CalculatorEngine {
  private hvacCalc: HVACCalculator;
  private waterHeaterCalc: WaterHeaterCalculator;
  private solarCalc: SolarCalculator;
  private batteryCalc: BatteryCalculator;

  constructor(utilityRates: UtilityRates) {
    this.hvacCalc = new HVACCalculator(utilityRates);
    this.waterHeaterCalc = new WaterHeaterCalculator(utilityRates);
    this.solarCalc = new SolarCalculator(utilityRates);
    this.batteryCalc = new BatteryCalculator(utilityRates);
  }

  /**
   * Main calculation method - generates complete analysis
   */
  calculate(inputs: CalculationInputs): CalculationResult {
    const energyCalculations: EnergyCalculation[] = [];

    // HVAC calculations
    if (inputs.existing.heating && inputs.upgrades.some(u => u.category === 'Heating')) {
      // In production, look up equipment from productDatabase using upgrade.equipmentId
      const hvacResult = this.hvacCalc.calculate(
        inputs.existing.heating as any,
        undefined, // Would be actual upgrade equipment
        { property: inputs.property }
      );
      energyCalculations.push(hvacResult);
    }

    // Water heater calculations
    if (inputs.existing.waterHeating && inputs.upgrades.some(u => u.category === 'Water Heating')) {
      const waterResult = this.waterHeaterCalc.calculate(
        inputs.existing.waterHeating as any,
        undefined, // Would be actual upgrade equipment
        { property: inputs.property }
      );
      energyCalculations.push(waterResult);
    }

    // Solar calculations
    const solarUpgrade = inputs.upgrades.find(u => u.category === 'Solar');
    if (solarUpgrade) {
      const solarResult = this.solarCalc.calculate(
        null,
        undefined, // Would be actual solar system
        { property: inputs.property }
      );
      energyCalculations.push(solarResult);
    }

    // Battery calculations
    const batteryUpgrade = inputs.upgrades.find(u => u.category === 'Battery');
    if (batteryUpgrade) {
      const batteryResult = this.batteryCalc.calculate(
        null,
        undefined, // Would be actual battery system
        { property: inputs.property }
      );
      energyCalculations.push(batteryResult);
    }

    // Calculate totals
    const totalSavings = this.calculateTotalSavings(energyCalculations);
    const environmental = this.calculateEnvironmentalImpact(totalSavings.annualKwh);
    const financial = this.calculateFinancialAnalysis(inputs, totalSavings.annualCost);
    const recommendations = this.generateRecommendations(inputs, energyCalculations);

    return {
      timestamp: new Date().toISOString(),
      inputs,
      energyCalculations,
      totalSavings,
      environmental,
      financial,
      recommendations,
    };
  }

  /**
   * Calculate total savings across all systems
   */
  private calculateTotalSavings(calculations: EnergyCalculation[]) {
    const annualKwh = calculations.reduce((sum, calc) => sum + calc.savings.kwhPerYear, 0);
    const annualCost = calculations.reduce((sum, calc) => sum + calc.savings.annualCost, 0);

    return {
      annualKwh: Math.round(annualKwh),
      annualCost: Math.round(annualCost),
      lifetimeCost: Math.round(annualCost * 25), // 25-year horizon
    };
  }

  /**
   * Calculate environmental impact
   */
  private calculateEnvironmentalImpact(annualKwhSaved: number): EnvironmentalImpact {
    // EPA averages: 0.92 lbs CO2 per kWh (US grid average)
    const carbonReduction = annualKwhSaved * 0.92;

    // 1 tree absorbs ~48 lbs CO2 per year
    const equivalentTrees = carbonReduction / 48;

    // Average car: 404 grams CO2 per mile = 0.89 lbs per mile
    const equivalentMiles = carbonReduction / 0.89;

    // 1 kWh ≈ 1 lb coal burned
    const coalAvoided = annualKwhSaved;

    return {
      carbonReduction: Math.round(carbonReduction),
      equivalentTrees: Math.round(equivalentTrees),
      equivalentMiles: Math.round(equivalentMiles),
      coalAvoided: Math.round(coalAvoided),
    };
  }

  /**
   * Calculate financial analysis
   */
  private calculateFinancialAnalysis(
    inputs: CalculationInputs,
    annualSavings: number
  ): FinancialAnalysis {
    // Calculate total upgrade costs and rebates
    // In production, would look up actual equipment costs
    const totalUpgradeCost = inputs.upgrades.reduce((sum, _upgrade) => {
      // Placeholder: would get actual cost from productDatabase
      return sum + 10000; // Example cost
    }, 0);

    const totalRebates = inputs.upgrades.reduce((sum, _upgrade) => {
      // Placeholder: would get actual rebates from productDatabase
      return sum + 3000; // Example rebate
    }, 0);

    const netCost = totalUpgradeCost - totalRebates;
    const simplePayback = annualSavings > 0 ? netCost / annualSavings : 999;

    // Calculate NPV with 3% discount rate
    const discountRate = 0.03;
    const years = 25;
    let npv = -netCost; // Initial investment (negative)

    for (let year = 1; year <= years; year++) {
      npv += annualSavings / Math.pow(1 + discountRate, year);
    }

    const roi25Year = netCost > 0 ? (npv / netCost) * 100 : 0;
    const breakEvenYear = Math.ceil(simplePayback);

    return {
      totalUpgradeCost,
      totalRebates,
      netCost,
      annualSavings,
      simplePayback: Math.round(simplePayback * 10) / 10,
      roi25Year: Math.round(roi25Year),
      netPresentValue: Math.round(npv),
      breakEvenYear,
    };
  }

  /**
   * Generate personalized recommendations
   */
  private generateRecommendations(
    inputs: CalculationInputs,
    calculations: EnergyCalculation[]
  ): string[] {
    const recommendations: string[] = [];

    // Analyze envelope before systems
    if (inputs.envelope.insulationRValue.attic < 30) {
      recommendations.push(
        'Consider improving attic insulation to R-49 before upgrading HVAC systems for maximum efficiency.'
      );
    }

    // Check air sealing
    if (inputs.envelope.airLeakage.estimatedLevel === 'poor') {
      recommendations.push(
        'Air sealing should be your first priority - it\'s typically the most cost-effective upgrade.'
      );
    }

    // HVAC recommendations
    const hvacCalc = calculations.find(c => c.category === 'Heating & Cooling');
    if (hvacCalc && hvacCalc.savings.percentReduction > 50) {
      recommendations.push(
        'Heat pump upgrade shows exceptional savings potential - prioritize this upgrade.'
      );
    }

    // Solar recommendations
    const solarCalc = calculations.find(c => c.category === 'Solar Production');
    if (solarCalc && !calculations.find(c => c.category === 'Battery Storage')) {
      recommendations.push(
        'Consider adding battery storage to maximize solar self-consumption and provide backup power.'
      );
    }

    // Water heater recommendations
    const waterCalc = calculations.find(c => c.category === 'Water Heating');
    if (waterCalc && waterCalc.savings.percentReduction > 60) {
      recommendations.push(
        'Heat pump water heater offers quick payback - excellent first step in electrification.'
      );
    }

    // Default recommendations
    if (recommendations.length === 0) {
      recommendations.push(
        'Your current systems are relatively efficient. Focus on envelope improvements and monitor equipment age.'
      );
    }

    return recommendations;
  }

  /**
   * Update utility rates for all calculators
   */
  updateRates(rates: UtilityRates): void {
    this.hvacCalc.updateRates(rates);
    this.waterHeaterCalc.updateRates(rates);
    this.solarCalc.updateRates(rates);
    this.batteryCalc.updateRates(rates);
  }

  /**
   * Quick calculation for specific system only
   */
  calculateSystem(
    system: 'hvac' | 'water' | 'solar' | 'battery',
    currentSystem: any,
    upgradeSystem?: any,
    inputs?: any
  ): EnergyCalculation {
    switch (system) {
      case 'hvac':
        return this.hvacCalc.calculate(currentSystem, upgradeSystem, inputs);
      case 'water':
        return this.waterHeaterCalc.calculate(currentSystem, upgradeSystem, inputs);
      case 'solar':
        return this.solarCalc.calculate(currentSystem, upgradeSystem, inputs);
      case 'battery':
        return this.batteryCalc.calculate(currentSystem, upgradeSystem, inputs);
      default:
        throw new Error(`Unknown system type: ${system}`);
    }
  }
}

// Export singleton instance factory
export const createCalculatorEngine = (rates: UtilityRates) => new CalculatorEngine(rates);
