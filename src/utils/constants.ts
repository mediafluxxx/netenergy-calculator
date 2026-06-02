/**
 * Application Constants
 */

// Step configuration for 5-step journey
export const STEPS = {
  AUDIT: 1,
  PRODUCTS: 2,
  NETENERGY: 3,
  FINANCING: 4,
  RESULTS: 5,
} as const;

export const STEP_NAMES = {
  [STEPS.AUDIT]: 'Property Audit',
  [STEPS.PRODUCTS]: 'Equipment Selection',
  [STEPS.NETENERGY]: 'NetEnergy Upgrades',
  [STEPS.FINANCING]: 'Financing & Incentives',
  [STEPS.RESULTS]: 'Results Dashboard',
};

export const STEP_DESCRIPTIONS = {
  [STEPS.AUDIT]: 'Tell us about your property and current systems',
  [STEPS.PRODUCTS]: 'Compare and select upgrade equipment',
  [STEPS.NETENERGY]: 'Design solar and battery storage systems',
  [STEPS.FINANCING]: 'Explore incentives and financing options',
  [STEPS.RESULTS]: 'View comprehensive results and submit for review',
};

// Property types with typical square footage
export const PROPERTY_TYPES = {
  '1br': { label: '1 Bedroom', sqft: 800, occupants: 1 },
  '2br': { label: '2 Bedroom', sqft: 1200, occupants: 2 },
  '3br': { label: '3 Bedroom', sqft: 2000, occupants: 3 },
  '4br': { label: '4 Bedroom', sqft: 2800, occupants: 4 },
  '5br': { label: '5+ Bedroom', sqft: 3500, occupants: 5 },
  custom: { label: 'Custom', sqft: 2000, occupants: 3 },
};

// Climate zones
export const CLIMATE_ZONES = {
  '1': 'Very Hot-Humid',
  '2': 'Hot-Humid',
  '3': 'Warm-Humid',
  '4': 'Mixed-Humid',
  '5': 'Cool-Humid',
  '6': 'Cold-Humid',
  '7': 'Very Cold',
  '8': 'Subarctic',
};

// Default utility rates by state ($/kWh)
export const DEFAULT_ELECTRIC_RATES = {
  national: 0.12,
  CA: 0.28,
  NY: 0.20,
  MA: 0.23,
  TX: 0.11,
  FL: 0.12,
  IL: 0.13,
  PA: 0.14,
  OH: 0.12,
  NC: 0.11,
  MI: 0.16,
};

// Energy Star minimum requirements
export const ENERGY_STAR_MINIMUMS = {
  heatPump: { seer: 15, hspf: 8.5 },
  airConditioner: { seer: 15 },
  furnace: { afue: 95 },
  waterHeater: { uef: 3.0 },
};

// Equipment lifespan (years)
export const EQUIPMENT_LIFESPAN = {
  gasFurnace: 15,
  electricResistance: 20,
  heatPump: 15,
  airConditioner: 15,
  waterHeater: 10,
  heatPumpWaterHeater: 12,
  solarPanels: 25,
  battery: 10,
  inverter: 15,
};

// Conversion factors
export const CONVERSIONS = {
  BTU_TO_KWH: 3412, // 1 kWh = 3,412 BTU
  LBS_CO2_PER_KWH: 0.92, // US grid average
  LBS_CO2_PER_TREE: 48, // Annual CO2 absorption per tree
  LBS_CO2_PER_MILE: 0.89, // Average car emissions
  GALLONS_PER_PERSON_PER_DAY: 20, // Hot water usage
  LBS_PER_GALLON: 8.33, // Weight of water
};

// Financial constants
export const FINANCIAL = {
  DISCOUNT_RATE: 0.03, // 3% for NPV calculations
  ANALYSIS_PERIOD: 25, // Years
  INFLATION_RATE: 0.025, // 2.5%
  ENERGY_ESCALATION_RATE: 0.03, // 3%
};

// Chart colors
export const COLORS = {
  primary: '#059669', // Green for savings/upgrades
  danger: '#DC2626', // Red for current costs
  info: '#2563EB', // Blue for information
  warning: '#EA580C', // Orange for heating
  solar: '#CA8A04', // Yellow for solar
  battery: '#9333EA', // Purple for battery
  neutral: '#6B7280', // Gray for neutral items
};

// Validation limits
export const VALIDATION_LIMITS = {
  squareFootage: { min: 500, max: 10000 },
  yearBuilt: { min: 1800, max: new Date().getFullYear() },
  occupants: { min: 1, max: 20 },
  insulationRValue: { min: 0, max: 100 },
  windowUFactor: { min: 0.15, max: 1.2 },
  ach50: { min: 0, max: 30 },
  equipmentAge: { min: 0, max: 100 },
  seer: { min: 8, max: 30 },
  systemSize: { min: 0, max: 50 }, // kW
  batteryCapacity: { min: 0, max: 100 }, // kWh
};

// System categories
export const SYSTEM_CATEGORIES = [
  'Heating',
  'Cooling',
  'Water Heating',
  'Solar',
  'Battery',
  'Appliance',
  'Envelope',
  'Ventilation',
  'Electrical',
] as const;

// Export types
export type SystemCategory = (typeof SYSTEM_CATEGORIES)[number];
export type PropertyType = keyof typeof PROPERTY_TYPES;
export type ClimateZone = keyof typeof CLIMATE_ZONES;
