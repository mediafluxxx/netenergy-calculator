/**
 * Advanced Systems Database
 * Comprehensive system modeling for regenerative upgrades
 * Converted from prototype dev/advanced-systems-data.js
 */

export interface SystemData {
  name: string;
  category: string;
  type: 'current' | 'upgrade';
  efficiency: number;
  averageCost: number;
  carbonIntensity?: number;
  lifespan: number;
  description: string;
  watts?: number;
  hoursPerDay?: number;
  therms?: number;
  installCost?: number;
  rebates?: {
    federal: number;
    state: number;
  };
  savings?: number;
  solarFraction?: number;
  systemSize?: number;
  annualProduction?: number;
  batteryCapacity?: number;
  batteryLifespan?: number;
  monthlyFee?: number;
  rValueWalls?: number;
  rValueAttic?: number;
  heatLoss?: number;
  infiltrationReduction?: number;
  uValue?: number;
  heatRecovery?: number;
  capacity?: number;
  features?: string[];
}

export interface SystemCategory {
  [key: string]: SystemData;
}

export interface SystemPackage {
  name: string;
  description: string;
  systems: string[];
  totalCost: number;
  totalSavings: number;
  totalRebates: number;
  paybackYears: number;
  difficulty: 'Moderate' | 'Advanced';
}

export interface EducationalContent {
  title: string;
  subtitle: string;
  content: string;
  benefits?: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  customerStory?: {
    quote: string;
    name: string;
    property: string;
  };
  costs?: {
    installCost?: number;
    systemCost?: number;
    federalCredit?: number;
    stateRebate?: number;
    stateIncentive?: number;
    netCost: number;
    annualSavings: number;
    paybackYears: number;
    freeYears?: string;
  };
  systemSize?: {
    typical: string;
    coverage: string;
    panels: string;
    roofSpace: string;
    generation: string;
  };
  principles?: Array<{
    number: string;
    title: string;
    description: string;
  }>;
  example?: {
    before: {
      cost: number;
      carbon: string;
      outages: string;
    };
    after: {
      cost: number;
      surplus: string;
      carbon: string;
      backup: string;
    };
    investment: number;
    rebates: number;
    netCost: number;
    annualBenefit: number;
    payback: number;
  };
  applications?: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  savingsExample?: {
    withoutStorage: number;
    withStorage: number;
    dailySavings: number;
    annualSavings: number;
  };
  roi?: {
    smartThermostat: number;
    waterTimer: number;
    investment: number;
    annualSavings: number;
    paybackMonths: number;
  };
  learnMore?: string;
}

export interface UpgradeScenario {
  name: string;
  timeline: string;
  approach: string;
  steps: Array<{
    phase: number;
    action: string;
    cost: number;
    diy?: boolean;
    savings?: number;
  }>;
}

// HVAC & Thermal Systems
export const heating: SystemCategory = {
  'gas-furnace': {
    name: 'Natural Gas Furnace',
    category: 'Heating',
    type: 'current',
    efficiency: 0.80,
    averageCost: 1200,
    carbonIntensity: 117,
    lifespan: 15,
    description: 'Traditional forced-air gas heating'
  },
  'electric-resistance': {
    name: 'Electric Resistance Heat',
    category: 'Heating',
    type: 'current',
    efficiency: 1.0,
    averageCost: 1800,
    carbonIntensity: 105,
    lifespan: 20,
    description: 'Baseboard or wall heaters'
  },
  'air-source-heat-pump': {
    name: 'Air Source Heat Pump',
    category: 'Heating',
    type: 'upgrade',
    efficiency: 3.0,
    averageCost: 600,
    installCost: 8500,
    carbonIntensity: 35,
    lifespan: 15,
    rebates: { federal: 2000, state: 1500 },
    savings: 1200,
    description: 'Efficient heating/cooling in one system'
  },
  'ground-source-heat-pump': {
    name: 'Ground Source (Geothermal) Heat Pump',
    category: 'Heating',
    type: 'upgrade',
    efficiency: 4.5,
    averageCost: 400,
    installCost: 25000,
    carbonIntensity: 23,
    lifespan: 25,
    rebates: { federal: 3000, state: 2000 },
    savings: 1800,
    description: 'Most efficient heating/cooling available'
  },
  'mini-split-heat-pump': {
    name: 'Ductless Mini-Split Heat Pump',
    category: 'Heating',
    type: 'upgrade',
    efficiency: 3.2,
    averageCost: 500,
    installCost: 5500,
    carbonIntensity: 33,
    lifespan: 20,
    rebates: { federal: 1500, state: 1000 },
    savings: 1400,
    description: 'Zone heating/cooling without ductwork'
  }
};

// Water Heating Systems
export const waterHeating: SystemCategory = {
  'tank-electric': {
    name: '50-Gal Electric Tank Water Heater',
    category: 'Water Heating',
    type: 'current',
    watts: 4500,
    hoursPerDay: 3,
    efficiency: 0.90,
    averageCost: 600,
    lifespan: 10,
    description: 'Standard tank water heater'
  },
  'tank-gas': {
    name: '50-Gal Gas Tank Water Heater',
    category: 'Water Heating',
    type: 'current',
    therms: 240,
    efficiency: 0.60,
    averageCost: 400,
    lifespan: 10,
    description: 'Traditional gas water heater'
  },
  'heat-pump-water-heater': {
    name: 'Heat Pump Water Heater',
    category: 'Water Heating',
    type: 'upgrade',
    watts: 870,
    hoursPerDay: 2,
    efficiency: 3.5,
    averageCost: 175,
    installCost: 3500,
    rebates: { federal: 2000, state: 750 },
    savings: 425,
    lifespan: 15,
    description: '70% more efficient than standard electric'
  },
  'tankless-electric': {
    name: 'Tankless Electric Water Heater',
    category: 'Water Heating',
    type: 'upgrade',
    watts: 18000,
    hoursPerDay: 0.5,
    efficiency: 0.99,
    averageCost: 300,
    installCost: 2500,
    rebates: { federal: 0, state: 300 },
    savings: 300,
    lifespan: 20,
    description: 'On-demand hot water, no standby loss'
  },
  'solar-water-heater': {
    name: 'Solar Water Heater (with backup)',
    category: 'Water Heating',
    type: 'upgrade',
    efficiency: 0.70,
    solarFraction: 0.70,
    watts: 1500,
    hoursPerDay: 0.5,
    averageCost: 180,
    installCost: 8000,
    rebates: { federal: 2400, state: 1000 },
    savings: 420,
    lifespan: 20,
    description: 'Sun-powered hot water with electric backup'
  }
};

// Solar & Renewable Energy
export const solar: SystemCategory = {
  'grid-tied-solar': {
    name: 'Grid-Tied Solar PV System',
    category: 'Solar Energy',
    type: 'upgrade',
    systemSize: 5,
    annualProduction: 6500,
    installCost: 15000,
    rebates: { federal: 4500, state: 2000 },
    savings: 780,
    lifespan: 25,
    efficiency: 0.005,
    averageCost: 0,
    description: 'Offset electricity with solar, sell excess to grid'
  },
  'solar-plus-storage': {
    name: 'Solar + Battery Storage',
    category: 'Solar Energy',
    type: 'upgrade',
    systemSize: 5,
    batteryCapacity: 13.5,
    annualProduction: 6500,
    installCost: 25000,
    rebates: { federal: 7500, state: 3000 },
    savings: 1200,
    lifespan: 25,
    batteryLifespan: 10,
    efficiency: 0.005,
    averageCost: 0,
    description: 'Solar power with backup battery for outages'
  },
  'community-solar': {
    name: 'Community Solar Subscription',
    category: 'Solar Energy',
    type: 'upgrade',
    annualProduction: 3000,
    installCost: 0,
    monthlyFee: 50,
    savings: 240,
    efficiency: 0,
    averageCost: 600,
    lifespan: 20,
    description: 'Support solar without roof installation'
  }
};

// Building Envelope & Insulation
export const envelope: SystemCategory = {
  'standard-insulation': {
    name: 'Standard Insulation (R-19 walls, R-30 attic)',
    category: 'Building Envelope',
    type: 'current',
    rValueWalls: 19,
    rValueAttic: 30,
    heatLoss: 1.0,
    efficiency: 1.0,
    averageCost: 0,
    lifespan: 50,
    description: 'Typical existing insulation'
  },
  'high-performance-insulation': {
    name: 'High-Performance Insulation (R-30 walls, R-60 attic)',
    category: 'Building Envelope',
    type: 'upgrade',
    rValueWalls: 30,
    rValueAttic: 60,
    heatLoss: 0.60,
    installCost: 5000,
    rebates: { federal: 1200, state: 800 },
    savings: 400,
    lifespan: 50,
    efficiency: 1.0,
    averageCost: 0,
    description: 'Reduce heating/cooling needs by 40%'
  },
  'air-sealing': {
    name: 'Comprehensive Air Sealing',
    category: 'Building Envelope',
    type: 'upgrade',
    infiltrationReduction: 0.50,
    installCost: 1500,
    rebates: { federal: 0, state: 300 },
    savings: 250,
    lifespan: 20,
    efficiency: 1.0,
    averageCost: 0,
    description: 'Seal leaks to prevent energy waste'
  },
  'high-performance-windows': {
    name: 'Triple-Pane Low-E Windows',
    category: 'Building Envelope',
    type: 'upgrade',
    uValue: 0.18,
    installCost: 12000,
    rebates: { federal: 1200, state: 500 },
    savings: 350,
    lifespan: 30,
    efficiency: 1.0,
    averageCost: 0,
    description: 'Minimize heat transfer through windows'
  }
};

// Ventilation & Air Quality
export const ventilation: SystemCategory = {
  'standard-ventilation': {
    name: 'Standard Exhaust Fans',
    category: 'Ventilation',
    type: 'current',
    watts: 100,
    hoursPerDay: 4,
    heatRecovery: 0,
    efficiency: 1.0,
    averageCost: 0,
    lifespan: 15,
    description: 'Basic bathroom/kitchen fans'
  },
  'hrv-erv': {
    name: 'Heat/Energy Recovery Ventilator (HRV/ERV)',
    category: 'Ventilation',
    type: 'upgrade',
    watts: 150,
    hoursPerDay: 24,
    heatRecovery: 0.85,
    installCost: 3500,
    rebates: { federal: 600, state: 400 },
    savings: 300,
    lifespan: 15,
    efficiency: 0.85,
    averageCost: 0,
    description: 'Fresh air without losing heat/cooling'
  }
};

// Electrical Infrastructure
export const electrical: SystemCategory = {
  'standard-panel': {
    name: 'Standard 200A Electrical Panel',
    category: 'Electrical',
    type: 'current',
    capacity: 200,
    efficiency: 1.0,
    averageCost: 0,
    lifespan: 30,
    description: 'Typical home electrical service'
  },
  'smart-panel': {
    name: 'Smart Electrical Panel',
    category: 'Electrical',
    type: 'upgrade',
    capacity: 200,
    features: ['Load monitoring', 'Remote control', 'EV charging management'],
    installCost: 4000,
    rebates: { federal: 0, state: 500 },
    savings: 150,
    lifespan: 30,
    efficiency: 1.0,
    averageCost: 0,
    description: 'Monitor and control home electricity usage'
  },
  'ev-charger': {
    name: 'Level 2 EV Charger',
    category: 'Electrical',
    type: 'upgrade',
    capacity: 7.2,
    installCost: 1500,
    rebates: { federal: 1000, state: 500 },
    efficiency: 1.0,
    averageCost: 0,
    lifespan: 15,
    description: 'Home charging for electric vehicles'
  }
};

// System Packages - Pre-configured upgrade bundles
export const systemPackages: Record<string, SystemPackage> = {
  'electrification-starter': {
    name: 'Home Electrification Starter',
    description: 'Begin your journey to all-electric home',
    systems: [
      'heat-pump-water-heater',
      'mini-split-heat-pump',
      'led-lighting'
    ],
    totalCost: 12000,
    totalSavings: 2000,
    totalRebates: 4500,
    paybackYears: 3.75,
    difficulty: 'Moderate'
  },
  'deep-energy-retrofit': {
    name: 'Deep Energy Retrofit',
    description: 'Comprehensive whole-home transformation',
    systems: [
      'high-performance-insulation',
      'high-performance-windows',
      'air-sealing',
      'air-source-heat-pump',
      'heat-pump-water-heater',
      'hrv-erv',
      'grid-tied-solar'
    ],
    totalCost: 55000,
    totalSavings: 4500,
    totalRebates: 13700,
    paybackYears: 9.2,
    difficulty: 'Advanced'
  },
  'net-zero-ready': {
    name: 'Net Zero Ready Home',
    description: 'Produce as much energy as you consume',
    systems: [
      'high-performance-insulation',
      'air-source-heat-pump',
      'heat-pump-water-heater',
      'solar-plus-storage',
      'smart-panel',
      'led-lighting',
      'energy-star-appliances'
    ],
    totalCost: 48000,
    totalSavings: 5200,
    totalRebates: 15000,
    paybackYears: 6.3,
    difficulty: 'Advanced'
  },
  'resilience-package': {
    name: 'Climate Resilience Package',
    description: 'Stay comfortable during grid outages',
    systems: [
      'solar-plus-storage',
      'mini-split-heat-pump',
      'heat-pump-water-heater',
      'smart-panel'
    ],
    totalCost: 35000,
    totalSavings: 2800,
    totalRebates: 11500,
    paybackYears: 8.4,
    difficulty: 'Moderate'
  }
};

// Educational Content
export const educationalContent: Record<string, EducationalContent> = {
  'heat-pump-basics': {
    title: 'Heat Pumps: Your Home\'s Climate Super-System',
    subtitle: 'Stop Burning Fuel. Start Moving Heat.',
    content: `Here's something that sounds like magic: What if you could heat your home using the "warmth" from freezing winter air? That's exactly what heat pumps do—and they'll cut your heating costs by 60% or more.

Think of a heat pump as a reversible refrigerator. In winter, it extracts heat from outside air (yes, even at -20°F!) and concentrates it inside your home. In summer, it flips to remove heat from your house. No gas, no flame, no combustion—just electricity moving heat around.`,
    benefits: [
      {
        icon: '🔹',
        title: 'One System, Two Jobs',
        description: 'Heat AND cool your home with a single unit. Replace both your furnace and AC.'
      },
      {
        icon: '🔹',
        title: '3X More Efficient Than Gas',
        description: 'For every $1 of electricity, you get $3 worth of heating. (Gas furnaces? At best, 90 cents per dollar.)'
      },
      {
        icon: '🔹',
        title: 'Healthier Indoor Air',
        description: 'No combustion means no carbon monoxide, no gas leaks, no burnt air smell.'
      },
      {
        icon: '🔹',
        title: 'Works in Real Cold',
        description: 'Modern heat pumps keep you cozy down to -20°F. We wouldn\'t sell them in Minnesota otherwise!'
      }
    ],
    customerStory: {
      quote: 'My gas bill was $180/month in winter. After installing a heat pump, my total electric bill is $120—for heating AND cooling. I\'m saving $1,500/year.',
      name: 'Sarah M.',
      property: '3BR home'
    },
    costs: {
      installCost: 8500,
      federalCredit: 2000,
      stateRebate: 1500,
      netCost: 5000,
      annualSavings: 1200,
      paybackYears: 4.2
    },
    learnMore: 'https://www.energy.gov/energysaver/heat-pump-systems'
  },
  'solar-economics': {
    title: 'Solar: Your Personal Power Plant',
    subtitle: 'What If Your Roof Paid Your Electric Bill?',
    content: `Solar panels have gotten so good and so cheap that they now pay for themselves faster than most home improvements. The average system produces free electricity for 25+ years after a 6-8 year payback. Do the math—that's 15-20 years of nearly free power.

Sunlight hits silicon panels on your roof. That creates a DC electrical current. An inverter converts it to AC power your home uses. Excess goes back to the grid, and your utility credits your account. At night or on cloudy days, you use grid power. Over a year, it typically balances out.`,
    benefits: [
      {
        icon: '⚡',
        title: 'Federal Tax Credit: 30%',
        description: 'Through 2032, you get 30% back from Uncle Sam. That\'s $4,500 on a $15,000 system.'
      },
      {
        icon: '⚡',
        title: 'Electricity Rates Keep Rising',
        description: 'National average has increased 3-4% annually. Lock in today\'s cost, avoid tomorrow\'s increases.'
      },
      {
        icon: '⚡',
        title: 'Home Value Boost',
        description: 'Studies show solar adds $15,000+ to home resale value. You get paid back even if you move.'
      },
      {
        icon: '⚡',
        title: 'Utility Companies Make It Easy',
        description: 'Net metering means your meter spins backwards. No batteries required (though they\'re awesome).'
      }
    ],
    systemSize: {
      typical: '5-7 kW system',
      coverage: '60-80% of annual electricity',
      panels: '15-20 panels (300-350W each)',
      roofSpace: '300-400 sq ft',
      generation: '6,000-9,000 kWh/year'
    },
    costs: {
      systemCost: 15000,
      federalCredit: 4500,
      stateIncentive: 2000,
      netCost: 8500,
      annualSavings: 780,
      paybackYears: 10.9,
      freeYears: '15+'
    },
    learnMore: 'https://www.energy.gov/eere/solar/homeowners-guide-going-solar'
  }
};

// Upgrade Scenarios
export const upgradeScenarios: Record<string, UpgradeScenario> = {
  'diy-first': {
    name: 'DIY Quick Wins First',
    timeline: '1-6 months',
    approach: 'Start with low-cost improvements you can do yourself',
    steps: [
      { phase: 1, action: 'LED bulbs throughout', cost: 200, diy: true },
      { phase: 1, action: 'Smart thermostat', cost: 250, diy: true },
      { phase: 2, action: 'Air sealing', cost: 500, diy: true },
      { phase: 3, action: 'Attic insulation', cost: 1500, diy: false },
      { phase: 4, action: 'Heat pump water heater', cost: 3500, diy: false }
    ]
  },
  'high-impact-first': {
    name: 'Biggest Savings First',
    timeline: '6-12 months',
    approach: 'Tackle highest-cost systems for maximum impact',
    steps: [
      { phase: 1, action: 'Air source heat pump', cost: 8500, savings: 1200 },
      { phase: 2, action: 'Heat pump water heater', cost: 3500, savings: 425 },
      { phase: 3, action: 'Solar PV system (5kW)', cost: 15000, savings: 780 },
      { phase: 4, action: 'High-performance insulation', cost: 5000, savings: 400 }
    ]
  },
  'envelope-first': {
    name: 'Envelope First (Recommended)',
    timeline: '12-18 months',
    approach: 'Reduce energy needs before upgrading systems',
    steps: [
      { phase: 1, action: 'Energy audit', cost: 500, diy: false },
      { phase: 2, action: 'Air sealing', cost: 1500, savings: 250 },
      { phase: 2, action: 'Insulation upgrade', cost: 5000, savings: 400 },
      { phase: 3, action: 'High-performance windows', cost: 12000, savings: 350 },
      { phase: 4, action: 'Right-sized heat pump', cost: 7000, savings: 1400 },
      { phase: 5, action: 'Solar system', cost: 15000, savings: 780 }
    ]
  }
};

// Export all systems
export const advancedSystems = {
  heating,
  waterHeating,
  solar,
  envelope,
  ventilation,
  electrical
};
