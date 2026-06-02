/**
 * Product Database
 * Complete database of energy systems with specifications, costs, and rebates
 * Converted from prototype dev/product-database.js
 */

import type { ProductDatabase, HeatPump, WaterHeater, SolarPanel, BatterySystem } from '../types/index';

// Heat Pump Systems
const heatPumps: Record<string, HeatPump> = {
  'mitsubishi-hyper-heat-h2i': {
    id: 'mitsubishi-hyper-heat-h2i',
    brand: 'Mitsubishi',
    model: 'Hyper-Heat H2i',
    category: 'Heating',
    type: 'upgrade',
    capacity: {
      heating: 18000,
      cooling: 18000
    },
    efficiency: {
      cop: 3.2,
      hspf: 12.0,
      seer: 20.0
    },
    operatingRange: {
      heatingMin: -15,
      coolingMax: 115
    },
    installation: {
      equipmentCost: 6500,
      laborCost: 3000,
      totalCost: 9500,
      laborHours: 16,
      difficulty: 'professional',
      timeframe: '2-3 days'
    },
    rebates: {
      federal: 2000,
      state: 1500,
      utility: 500,
      total: 4000
    },
    operating: {
      annualHeatingCost: 420,
      annualCoolingCost: 140,
      totalAnnual: 560
    },
    warranty: {
      parts: 10,
      compressor: 12,
      labor: 1
    },
    features: [
      'Inverter-driven compressor',
      'Quiet operation (19 dB)',
      'Smart thermostat compatible',
      'Zoned heating/cooling',
      'Air filtration included',
      'Works to -15°F'
    ],
    energyStarCertified: true,
    availability: 'in-stock',
    leadTime: '1-2 weeks',
    lifespan: 15,
    recommendedFor: ['cold-climate', 'efficient', 'quiet'],
    description: 'Premium cold-climate heat pump with exceptional efficiency and quiet operation'
  },

  'carrier-infinity-25vna': {
    id: 'carrier-infinity-25vna',
    brand: 'Carrier',
    model: 'Infinity 25VNA8',
    category: 'Heating',
    type: 'upgrade',
    capacity: {
      heating: 16000,
      cooling: 18000
    },
    efficiency: {
      cop: 2.8,
      hspf: 10.0,
      seer: 16.0
    },
    operatingRange: {
      heatingMin: 5,
      coolingMax: 115
    },
    installation: {
      equipmentCost: 5000,
      laborCost: 2500,
      totalCost: 7500,
      laborHours: 14,
      difficulty: 'professional',
      timeframe: '2 days'
    },
    rebates: {
      federal: 2000,
      state: 1000,
      utility: 500,
      total: 3500
    },
    operating: {
      annualHeatingCost: 540,
      annualCoolingCost: 180,
      totalAnnual: 720
    },
    warranty: {
      parts: 10,
      compressor: 10,
      labor: 1
    },
    features: [
      'Variable-speed compressor',
      'Humidity control',
      'Greenspeed intelligence',
      'WiFi enabled',
      'Sound level: 56 dB'
    ],
    energyStarCertified: true,
    availability: 'in-stock',
    leadTime: '1 week',
    lifespan: 15,
    recommendedFor: ['moderate-climate', 'budget-friendly'],
    description: 'Reliable mid-range heat pump with smart features'
  },

  'daikin-aurora': {
    id: 'daikin-aurora',
    brand: 'Daikin',
    model: 'Aurora DM80VC',
    category: 'Heating',
    type: 'upgrade',
    capacity: {
      heating: 20000,
      cooling: 20000
    },
    efficiency: {
      cop: 4.0,
      hspf: 14.0,
      seer: 23.0
    },
    operatingRange: {
      heatingMin: -20,
      coolingMax: 120
    },
    installation: {
      equipmentCost: 9000,
      laborCost: 3000,
      totalCost: 12000,
      laborHours: 18,
      difficulty: 'professional',
      timeframe: '3 days'
    },
    rebates: {
      federal: 2000,
      state: 1500,
      utility: 500,
      total: 4000
    },
    operating: {
      annualHeatingCost: 375,
      annualCoolingCost: 125,
      totalAnnual: 500
    },
    warranty: {
      parts: 12,
      compressor: 12,
      labor: 2
    },
    features: [
      'Ultra-efficient inverter',
      'Extreme cold weather capability',
      'Whisper-quiet (17 dB)',
      'Advanced air purification',
      'Smart home integration',
      'Premium build quality'
    ],
    energyStarCertified: true,
    availability: 'custom-order',
    leadTime: '3-4 weeks',
    lifespan: 18,
    recommendedFor: ['extreme-climate', 'premium', 'maximum-efficiency'],
    description: 'Top-tier heat pump for extreme climates with industry-leading efficiency'
  },

  'gas-furnace-current': {
    id: 'gas-furnace-current',
    brand: 'Various',
    model: 'Typical 15-year-old gas furnace',
    category: 'Heating',
    type: 'current',
    capacity: {
      heating: 80000,
      cooling: 0
    },
    efficiency: {
      afue: 75
    },
    operatingRange: {
      heatingMin: -40,
      coolingMax: 0
    },
    installation: {
      equipmentCost: 0,
      laborCost: 0,
      totalCost: 0,
      difficulty: 'professional',
      timeframe: 'N/A'
    },
    rebates: {
      federal: 0,
      state: 0,
      utility: 0,
      total: 0
    },
    operating: {
      annualHeatingCost: 1800,
      totalAnnual: 1800
    },
    warranty: {
      parts: 0,
      labor: 0
    },
    features: [
      'Aging equipment',
      'Reduced efficiency',
      'Higher maintenance needs',
      'Combustion safety concerns'
    ],
    energyStarCertified: false,
    availability: 'in-stock',
    lifespan: 5,
    recommendedFor: [],
    description: 'Aging gas furnace with reduced efficiency and higher operating costs'
  }
};

// Water Heater Systems
const waterHeaters: Record<string, WaterHeater> = {
  'rheem-proterra-hybrid': {
    id: 'rheem-proterra-hybrid',
    brand: 'Rheem',
    model: 'ProTerra Hybrid Electric (50 gal)',
    category: 'Water Heating',
    type: 'upgrade',
    capacity: {
      storage: 50
    },
    watts: 870,
    hoursPerDay: 2,
    efficiency: {
      uniformEnergyFactor: 3.55,
      cop: 3.5
    },
    installation: {
      equipmentCost: 1800,
      laborCost: 400,
      totalCost: 2200,
      laborHours: 4,
      difficulty: 'professional',
      timeframe: '4-6 hours'
    },
    rebates: {
      federal: 2000,
      state: 750,
      utility: 300,
      total: 3050
    },
    operating: {
      annualWaterHeatingCost: 125,
      totalAnnual: 125
    },
    warranty: {
      parts: 6,
      battery: 10,
      labor: 1
    },
    features: [
      'WiFi monitoring',
      'Vacation mode',
      'Leak detection',
      '4 operating modes (efficiency/auto/electric/high-demand)',
      'Self-diagnostic',
      'Electronic interface'
    ],
    energyStarCertified: true,
    availability: 'in-stock',
    leadTime: '1 week',
    lifespan: 12,
    recommendedFor: ['efficiency', 'smart-home', 'cost-savings'],
    description: 'Smart heat pump water heater with 70% energy savings',
    fuelType: 'heat-pump'
  },

  'ao-smith-voltex-60': {
    id: 'ao-smith-voltex-60',
    brand: 'A.O. Smith',
    model: 'Voltex 60-gallon Hybrid',
    category: 'Water Heating',
    type: 'upgrade',
    capacity: {
      storage: 60
    },
    watts: 870,
    hoursPerDay: 2,
    efficiency: {
      uniformEnergyFactor: 3.45,
      cop: 3.4
    },
    installation: {
      equipmentCost: 1700,
      laborCost: 300,
      totalCost: 2000,
      laborHours: 4,
      difficulty: 'professional',
      timeframe: '4 hours'
    },
    rebates: {
      federal: 2000,
      state: 650,
      utility: 150,
      total: 2800
    },
    operating: {
      annualWaterHeatingCost: 140,
      totalAnnual: 140
    },
    warranty: {
      parts: 6,
      battery: 10,
      labor: 1
    },
    features: [
      'Larger capacity',
      'Durable stainless tank',
      'Multiple operating modes',
      'Vacation mode',
      'LCD display'
    ],
    energyStarCertified: true,
    availability: 'in-stock',
    leadTime: '1 week',
    lifespan: 12,
    recommendedFor: ['large-family', 'high-usage'],
    description: 'High-capacity heat pump water heater for larger households',
    fuelType: 'heat-pump'
  },

  'electric-tank-current': {
    id: 'electric-tank-current',
    brand: 'Various',
    model: 'Standard electric resistance (50 gal)',
    category: 'Water Heating',
    type: 'current',
    capacity: {
      storage: 50
    },
    watts: 4500,
    hoursPerDay: 3,
    efficiency: {
      uniformEnergyFactor: 0.92,
      cop: 1.0
    },
    installation: {
      equipmentCost: 0,
      laborCost: 0,
      totalCost: 0,
      difficulty: 'professional',
      timeframe: 'N/A'
    },
    rebates: {
      federal: 0,
      state: 0,
      utility: 0,
      total: 0
    },
    operating: {
      annualWaterHeatingCost: 500,
      totalAnnual: 500
    },
    warranty: {
      parts: 0,
      labor: 0
    },
    features: [
      'Simple operation',
      'High energy consumption',
      'Inefficient compared to heat pump'
    ],
    energyStarCertified: false,
    availability: 'in-stock',
    lifespan: 3,
    recommendedFor: [],
    description: 'Standard electric resistance water heater with high operating costs',
    fuelType: 'electric'
  }
};

// Solar Panel Systems
const solarPanels: Record<string, SolarPanel> = {
  'trina-vertex-s': {
    id: 'trina-vertex-s',
    brand: 'Trina Solar',
    model: 'Vertex S TSM-360W',
    category: 'Solar',
    type: 'upgrade',
    wattage: 360,
    panelEfficiency: 20.1,
    efficiency: {},
    dimensions: {
      length: 68.9,
      width: 39.4,
      depth: 1.4,
      weight: 40
    },
    installation: {
      equipmentCost: 1008,
      laborCost: 500,
      totalCost: 1508,
      difficulty: 'professional',
      timeframe: '1-3 days'
    },
    rebates: {
      federal: 0,
      state: 0,
      utility: 0,
      total: 0
    },
    warranty: {
      parts: 12,
      compressor: 25,
      labor: 1
    },
    degradationRate: 0.55,
    temperatureCoefficient: -0.37,
    features: [
      'Mono-crystalline cells',
      'High-efficiency design',
      'Excellent temperature coefficient',
      'PID resistant',
      'Salt and ammonia corrosion resistant'
    ],
    energyStarCertified: true,
    availability: 'in-stock',
    leadTime: '1-2 weeks',
    lifespan: 30,
    description: 'Budget-friendly reliable solar panel with solid performance'
  },

  'canadian-solar-hiku6': {
    id: 'canadian-solar-hiku6',
    brand: 'Canadian Solar',
    model: 'HiKu6 CS6W-405MS',
    category: 'Solar',
    type: 'upgrade',
    wattage: 405,
    panelEfficiency: 20.9,
    efficiency: {},
    dimensions: {
      length: 72.4,
      width: 43.5,
      depth: 1.4,
      weight: 48
    },
    installation: {
      equipmentCost: 1255,
      laborCost: 500,
      totalCost: 1755,
      difficulty: 'professional',
      timeframe: '1-3 days'
    },
    rebates: {
      federal: 0,
      state: 0,
      utility: 0,
      total: 0
    },
    warranty: {
      parts: 15,
      compressor: 25,
      labor: 1
    },
    degradationRate: 0.50,
    temperatureCoefficient: -0.34,
    features: [
      'Mono PERC cells',
      'Better low-light performance',
      'Reduced hot-spot risk',
      'High snow and wind loads',
      'PID resistant'
    ],
    energyStarCertified: true,
    availability: 'in-stock',
    leadTime: '1 week',
    lifespan: 30,
    description: 'Balanced efficiency and performance for cloudy climates'
  },

  'rec-alpha-pure-r': {
    id: 'rec-alpha-pure-r',
    brand: 'REC',
    model: 'Alpha Pure-R 420W',
    category: 'Solar',
    type: 'upgrade',
    wattage: 420,
    panelEfficiency: 21.7,
    efficiency: {},
    dimensions: {
      length: 67.6,
      width: 39.9,
      depth: 1.4,
      weight: 44
    },
    installation: {
      equipmentCost: 1428,
      laborCost: 500,
      totalCost: 1928,
      difficulty: 'professional',
      timeframe: '1-3 days'
    },
    rebates: {
      federal: 0,
      state: 0,
      utility: 0,
      total: 0
    },
    warranty: {
      parts: 20,
      compressor: 25,
      labor: 1
    },
    degradationRate: 0.25,
    temperatureCoefficient: -0.26,
    features: [
      'Heterojunction technology',
      'Best-in-class temperature coefficient',
      'Superior low-light performance',
      'All-black aesthetic design',
      'Lead-free',
      'European quality'
    ],
    energyStarCertified: true,
    availability: 'in-stock',
    leadTime: '2-3 weeks',
    lifespan: 35,
    description: 'Premium solar panel with industry-leading degradation rate'
  },

  'sunpower-maxeon-6': {
    id: 'sunpower-maxeon-6',
    brand: 'SunPower',
    model: 'Maxeon 6 AC 440W',
    category: 'Solar',
    type: 'upgrade',
    wattage: 440,
    panelEfficiency: 22.8,
    efficiency: {},
    dimensions: {
      length: 66.9,
      width: 41.2,
      depth: 1.6,
      weight: 47
    },
    installation: {
      equipmentCost: 1760,
      laborCost: 500,
      totalCost: 2260,
      difficulty: 'professional',
      timeframe: '1-3 days'
    },
    rebates: {
      federal: 0,
      state: 0,
      utility: 0,
      total: 0
    },
    warranty: {
      parts: 40,
      compressor: 40,
      labor: 1
    },
    degradationRate: 0.25,
    temperatureCoefficient: -0.29,
    features: [
      'Integrated microinverter',
      'Industry-leading efficiency',
      'Best warranty (40 years)',
      'Solid copper foundation',
      'Maxeon cell technology',
      'Premium aesthetics',
      'Complete system monitoring'
    ],
    energyStarCertified: true,
    availability: 'custom-order',
    leadTime: '4-6 weeks',
    lifespan: 40,
    description: 'Top-of-the-line solar panel with 40-year warranty and maximum efficiency'
  }
};

// Battery Storage Systems
const batteries: Record<string, BatterySystem> = {
  'tesla-powerwall': {
    id: 'tesla-powerwall',
    brand: 'Tesla',
    model: 'Powerwall 2',
    category: 'Battery',
    type: 'upgrade',
    capacity: {
      storage: 13.5
    },
    power: 5,
    peakPower: 10,
    roundTripEfficiency: 90,
    installation: {
      equipmentCost: 9500,
      laborCost: 3000,
      totalCost: 12500,
      laborHours: 8,
      difficulty: 'professional',
      timeframe: '1 day'
    },
    rebates: {
      federal: 3750,
      state: 0,
      utility: 0,
      total: 3750
    },
    warranty: {
      parts: 10,
      battery: 10,
      labor: 1
    },
    cycleLife: 3650,
    features: [
      'Integrated inverter',
      'Liquid cooling',
      'AC-coupled',
      'Backup gateway included',
      'Tesla app monitoring',
      'Seamless grid switchover',
      'Stackable (up to 10 units)',
      'Indoor/outdoor rated'
    ],
    energyStarCertified: false,
    availability: 'in-stock',
    leadTime: '2-4 weeks',
    lifespan: 15,
    description: 'Popular home battery with app control and seamless integration',
    efficiency: {}
  },

  'lg-chem-resu-prime': {
    id: 'lg-chem-resu-prime',
    brand: 'LG Chem',
    model: 'RESU Prime 16',
    category: 'Battery',
    type: 'upgrade',
    capacity: {
      storage: 16
    },
    power: 7,
    peakPower: 11,
    roundTripEfficiency: 95,
    installation: {
      equipmentCost: 11500,
      laborCost: 3700,
      totalCost: 15200,
      laborHours: 10,
      difficulty: 'professional',
      timeframe: '1-2 days'
    },
    rebates: {
      federal: 4560,
      state: 0,
      utility: 0,
      total: 4560
    },
    warranty: {
      parts: 10,
      battery: 10,
      labor: 1
    },
    cycleLife: 6000,
    features: [
      'Higher capacity (16 kWh)',
      'Higher continuous power (7 kW)',
      'Excellent efficiency (95%)',
      'Modular design',
      'LG app monitoring',
      'Floor or wall mount',
      'Compact footprint'
    ],
    energyStarCertified: false,
    availability: 'in-stock',
    leadTime: '3-5 weeks',
    lifespan: 15,
    description: 'High-capacity battery with excellent efficiency and power output',
    efficiency: {}
  },

  'enphase-iq-battery': {
    id: 'enphase-iq-battery',
    brand: 'Enphase',
    model: 'IQ Battery 10T',
    category: 'Battery',
    type: 'upgrade',
    capacity: {
      storage: 10.1
    },
    power: 5.7,
    peakPower: 7.7,
    roundTripEfficiency: 89,
    installation: {
      equipmentCost: 6800,
      laborCost: 2700,
      totalCost: 9500,
      laborHours: 6,
      difficulty: 'professional',
      timeframe: '1 day'
    },
    rebates: {
      federal: 2850,
      state: 0,
      utility: 0,
      total: 2850
    },
    warranty: {
      parts: 15,
      battery: 15,
      labor: 1
    },
    cycleLife: 7300,
    features: [
      'Modular system (add more units)',
      'Only works with Enphase microinverters',
      'Longer warranty (15 years)',
      'Lithium iron phosphate (LFP) cells',
      'Safer chemistry',
      'Enlighten app monitoring',
      'Wall or floor mount'
    ],
    energyStarCertified: false,
    availability: 'in-stock',
    leadTime: '1-2 weeks',
    lifespan: 18,
    description: 'Modular battery system with safe LFP chemistry and long warranty',
    efficiency: {}
  }
};

// Export complete database
export const productDatabase: ProductDatabase = {
  heatPumps,
  waterHeaters,
  solarPanels,
  batteries
};
