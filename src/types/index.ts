/**
 * Core TypeScript types for NetEnergy Calculator
 * Following recommendations from CLARIFICATION-QUESTIONS.md
 */

// ========================================
// Equipment & Product Types
// ========================================

export interface Efficiency {
  cop?: number; // Coefficient of Performance
  hspf?: number; // Heating Seasonal Performance Factor
  seer?: number; // Seasonal Energy Efficiency Ratio
  afue?: number; // Annual Fuel Utilization Efficiency
  uniformEnergyFactor?: number; // For water heaters
}

export interface Capacity {
  heating?: number; // BTU
  cooling?: number; // BTU
  storage?: number; // kWh for batteries, gallons for water heaters
}

export interface InstallationCost {
  equipmentCost: number;
  laborCost: number;
  totalCost: number;
  laborHours?: number;
  difficulty: 'diy' | 'professional' | 'specialist';
  timeframe: string;
}

export interface Rebates {
  federal: number;
  state: number;
  utility: number;
  manufacturer?: number;
  total: number;
}

export interface OperatingCosts {
  annualHeatingCost?: number;
  annualCoolingCost?: number;
  annualWaterHeatingCost?: number;
  totalAnnual: number;
  monthlyAverage?: number;
}

export interface Warranty {
  parts: number; // years
  compressor?: number; // years
  labor: number; // years
  battery?: number; // years (for energy storage)
}

// ========================================
// Equipment Base Types
// ========================================

export interface BaseEquipment {
  id: string;
  brand: string;
  model: string;
  category: 'Heating' | 'Cooling' | 'Water Heating' | 'Solar' | 'Battery' | 'Appliance' | 'Envelope' | 'Ventilation' | 'Electrical';
  type: 'current' | 'upgrade';
  efficiency: Efficiency;
  lifespan: number; // years
  description: string;
  energyStarCertified?: boolean;
  availability?: 'in-stock' | 'backordered' | 'custom-order';
  leadTime?: string;
}

export interface HeatPump extends BaseEquipment {
  category: 'Heating' | 'Cooling';
  capacity: Capacity;
  operatingRange: {
    heatingMin: number; // °F
    coolingMax: number; // °F
  };
  installation: InstallationCost;
  rebates: Rebates;
  operating: OperatingCosts;
  warranty: Warranty;
  features: string[];
  recommendedFor: string[];
}

export interface WaterHeater extends BaseEquipment {
  category: 'Water Heating';
  capacity: Capacity;
  watts?: number;
  therms?: number;
  hoursPerDay: number;
  installation: InstallationCost;
  rebates?: Rebates;
  operating: OperatingCosts;
  warranty: Warranty;
  fuelType: 'electric' | 'gas' | 'heat-pump' | 'solar';
  features?: string[];
  recommendedFor?: string[];
}

export interface SolarPanel extends BaseEquipment {
  category: 'Solar';
  wattage: number; // watts per panel
  panelEfficiency: number; // percentage - panel-specific efficiency
  dimensions: {
    length: number; // inches
    width: number; // inches
    depth: number; // inches
    weight: number; // pounds
  };
  installation: InstallationCost;
  rebates: Rebates;
  warranty: Warranty;
  degradationRate: number; // % per year
  temperatureCoefficient: number;
  features?: string[];
}

export interface BatterySystem extends BaseEquipment {
  category: 'Battery';
  capacity: Capacity;
  power: number; // kW continuous output
  peakPower: number; // kW peak output
  roundTripEfficiency: number; // percentage
  installation: InstallationCost;
  rebates: Rebates;
  warranty: Warranty;
  cycleLife: number;
  features: string[];
}

// ========================================
// Property & Audit Types
// ========================================

export interface PropertyDetails {
  type: '1br' | '2br' | '3br' | '4br' | '5br' | 'custom';
  squareFootage: number;
  stories: number;
  yearBuilt: number;
  zipCode: string;
  climateZone?: string;
  occupants: number;
}

export interface BuildingEnvelope {
  insulationRValue: {
    attic: number;
    walls: number;
    basement: number;
  };
  windows: {
    type: 'single-pane' | 'double-pane' | 'triple-pane';
    uFactor: number;
    solarHeatGainCoefficient: number;
    count: number;
  };
  airLeakage: {
    ach50: number; // Air Changes per Hour at 50 Pascals
    estimatedLevel: 'poor' | 'average' | 'good' | 'excellent';
  };
}

export interface ExistingEquipment {
  heating: {
    type: 'gas-furnace' | 'electric-resistance' | 'oil-furnace' | 'propane' | 'heat-pump' | 'none';
    age: number;
    efficiency: number;
    annualCost: number;
  };
  cooling: {
    type: 'central-ac' | 'window-units' | 'mini-split' | 'none';
    age: number;
    seer: number;
    annualCost: number;
  };
  waterHeating: {
    type: 'electric-tank' | 'gas-tank' | 'tankless-gas' | 'tankless-electric' | 'heat-pump';
    size: number; // gallons or kW
    age: number;
    efficiency: number;
    annualCost: number;
  };
  appliances: Appliance[];
  solar?: {
    systemSize: number; // kW
    yearInstalled: number;
    panelCount: number;
    estimatedProduction: number; // kWh/year
  };
}

export interface Appliance {
  id: string;
  name: string;
  type: 'refrigerator' | 'washer' | 'dryer' | 'dishwasher' | 'oven' | 'ev-charger' | 'pool-pump' | 'other';
  watts: number;
  hoursPerDay: number;
  daysPerWeek?: number;
  quantity: number;
  energyStarCertified: boolean;
  annualKwh: number;
  annualCost: number;
}

// ========================================
// Calculation & Results Types
// ========================================

export interface UtilityRates {
  electricRate: number; // $ per kWh
  gasRate?: number; // $ per therm
  solarFeedInRate?: number; // $ per kWh
  demandCharge?: number; // $ per kW
  fixedMonthlyCharge?: number; // $
}

export interface CalculationInputs {
  property: PropertyDetails;
  envelope: BuildingEnvelope;
  existing: ExistingEquipment;
  utilityRates: UtilityRates;
  upgrades: EquipmentUpgrade[];
}

export interface EquipmentUpgrade {
  id: string;
  equipmentId: string;
  category: BaseEquipment['category'];
  action: 'replace' | 'add' | 'remove';
  priority: number;
  notes?: string;
}

export interface EnergyCalculation {
  category: string;
  currentUsage: {
    kwhPerYear: number;
    thermsPerYear?: number;
    annualCost: number;
  };
  upgradeUsage: {
    kwhPerYear: number;
    thermsPerYear?: number;
    annualCost: number;
  };
  savings: {
    kwhPerYear: number;
    thermsPerYear?: number;
    annualCost: number;
    percentReduction: number;
  };
}

export interface EnvironmentalImpact {
  carbonReduction: number; // lbs CO2 per year
  equivalentTrees: number;
  equivalentMiles: number; // miles not driven
  coalAvoided: number; // pounds of coal
}

export interface FinancialAnalysis {
  totalUpgradeCost: number;
  totalRebates: number;
  netCost: number;
  annualSavings: number;
  simplePayback: number; // years
  roi25Year: number; // percentage
  netPresentValue: number;
  breakEvenYear: number;
}

export interface CalculationResult {
  timestamp: string;
  inputs: CalculationInputs;
  energyCalculations: EnergyCalculation[];
  totalSavings: {
    annualKwh: number;
    annualCost: number;
    lifetimeCost: number;
  };
  environmental: EnvironmentalImpact;
  financial: FinancialAnalysis;
  financingOptions?: FinancingScenario[];
  recommendations: string[];
}

// ========================================
// Financing Types
// ========================================

export interface IncentiveStack {
  programs: Array<{
    id: string;
    name: string;
    type: 'tax-credit' | 'rebate' | 'grant' | 'performance-payment';
    amount: number;
    percentage?: number;
    equipmentCost: number;
    isCombinable: boolean;
    requiresIncomeQualification: boolean;
    qualified: boolean;
  }>;
  totalAmount: number;
  effectiveDiscount: number; // percentage
  applicationDeadlines: string[];
  notes: string[];
}

export interface PaymentSchedule {
  month: number;
  principal: number;
  interest: number;
  totalPayment: number;
  remainingBalance: number;
  cumulativeInterest: number;
  cumulativePayments: number;
}

export interface FinancingScenario {
  id: string;
  name: string;
  type: 'cash' | 'loan' | 'pace' | 'lease' | 'heloc' | 'fha-203k';
  description: string;

  // Costs
  upfrontCost: number; // Total project cost before incentives
  downPayment: number;
  netUpfrontCost: number; // After down payment and upfront rebates

  // Loan details (if applicable)
  loanAmount?: number;
  interestRate?: number; // APR
  termMonths?: number;
  monthlyPayment?: number;

  // Total costs
  totalInterestPaid: number;
  totalPaid: number; // All costs including interest and fees
  fees: {
    origination?: number;
    application?: number;
    closing?: number;
    total: number;
  };

  // Savings analysis
  monthlySavings: number; // Energy savings per month
  netMonthlyCost: number; // Payment - savings (can be negative)
  annualSavings: number;
  breakEvenMonth: number; // When total savings = total costs
  year25NetSavings: number; // Lifetime savings over 25 years

  // Incentives
  incentives: IncentiveStack;

  // Payment schedule
  paymentSchedule?: PaymentSchedule[];

  // Pros and cons
  pros: string[];
  cons: string[];

  // Eligibility
  eligible: boolean;
  eligibilityNotes: string[];

  // Additional info
  taxDeductible: boolean;
  transferableToNextOwner: boolean;
  prepaymentPenalty: boolean;
}

// ========================================
// UI State Types
// ========================================

export interface StepStatus {
  completed: boolean;
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export interface AuditFormState {
  currentStep: 1 | 2 | 3 | 4 | 5 | 6;
  steps: {
    audit: StepStatus;
    products: StepStatus;
    financing: StepStatus;
    solar: StepStatus;
    battery: StepStatus;
    results: StepStatus;
  };
  calculationInputs: Partial<CalculationInputs>;
  selectedUpgrades: EquipmentUpgrade[];
  result: CalculationResult | null;
  isDirty: boolean;
  lastSaved: string | null;
}

// ========================================
// System Package Types (Pre-configured bundles)
// ========================================

export interface SystemPackage {
  id: string;
  name: string;
  description: string;
  systems: EquipmentUpgrade[];
  estimatedCost: number;
  estimatedSavings: number;
  paybackPeriod: number;
  tags: string[];
  recommendedFor: string[];
}

// ========================================
// Validation Types
// ========================================

export interface ValidationRule {
  field: string;
  rule: 'required' | 'min' | 'max' | 'range' | 'pattern' | 'custom';
  value?: number | string | RegExp;
  message: string;
  severity: 'error' | 'warning' | 'info';
}

export interface ValidationResult {
  valid: boolean;
  errors: Array<{ field: string; message: string }>;
  warnings: Array<{ field: string; message: string }>;
}

// ========================================
// Export Types
// ========================================

export type Equipment = HeatPump | WaterHeater | SolarPanel | BatterySystem;

export interface ProductDatabase {
  heatPumps: Record<string, HeatPump>;
  waterHeaters: Record<string, WaterHeater>;
  solarPanels: Record<string, SolarPanel>;
  batteries: Record<string, BatterySystem>;
}
