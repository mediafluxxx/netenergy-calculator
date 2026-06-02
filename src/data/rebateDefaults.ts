/**
 * Rebate Defaults Database
 * Typical federal, state, and utility rebate values for common equipment
 * Based on Inflation Reduction Act (IRA) 2022 and state programs
 */

export interface RebateProgram {
  name: string;
  description: string;
  category: 'federal' | 'state' | 'utility' | 'manufacturer';
  equipmentType: string[];
  maxAmount: number;
  percentageOfCost?: number;
  incomeQualified?: boolean;
  expirationDate?: string;
  requirements?: string[];
  notes?: string;
}

// Federal Tax Credits (IRA 2022)
export const federalRebates: Record<string, RebateProgram> = {
  'heat-pump-25c': {
    name: 'Federal Heat Pump Tax Credit (25C)',
    description: 'Energy Efficient Home Improvement Credit',
    category: 'federal',
    equipmentType: ['heat-pump', 'central-ac'],
    maxAmount: 2000,
    percentageOfCost: 30,
    incomeQualified: false,
    expirationDate: '2032-12-31',
    requirements: [
      'Must meet ENERGY STAR Most Efficient criteria',
      'HSPF2 ≥ 7.8 for air-source heat pumps',
      'EER2 ≥ 9.5 for central AC'
    ],
    notes: 'Annual limit of $1,200 for energy efficiency improvements, $2,000 for heat pumps'
  },
  'heat-pump-water-heater-25c': {
    name: 'Federal Heat Pump Water Heater Credit (25C)',
    description: 'Energy Efficient Home Improvement Credit',
    category: 'federal',
    equipmentType: ['heat-pump-water-heater'],
    maxAmount: 2000,
    percentageOfCost: 30,
    incomeQualified: false,
    expirationDate: '2032-12-31',
    requirements: [
      'UEF ≥ 3.3 for 55-gallon tank',
      'ENERGY STAR certified'
    ],
    notes: 'Up to $2,000 for qualified heat pump water heaters'
  },
  'solar-itc': {
    name: 'Federal Solar Investment Tax Credit (ITC)',
    description: '30% tax credit for residential solar',
    category: 'federal',
    equipmentType: ['solar-panels', 'solar-inverters', 'solar-batteries'],
    maxAmount: 999999, // No maximum
    percentageOfCost: 30,
    incomeQualified: false,
    expirationDate: '2032-12-31',
    requirements: [
      'Must be installed at primary or secondary residence',
      'System must be new (not used)',
      'Must own the system (not leased)'
    ],
    notes: '30% through 2032, then 26% in 2033, 22% in 2034'
  },
  'battery-storage-itc': {
    name: 'Federal Battery Storage Tax Credit',
    description: '30% tax credit for standalone battery storage',
    category: 'federal',
    equipmentType: ['battery-storage'],
    maxAmount: 999999,
    percentageOfCost: 30,
    incomeQualified: false,
    expirationDate: '2032-12-31',
    requirements: [
      'Minimum 3 kWh capacity',
      'Can be installed standalone (no solar required)'
    ],
    notes: 'New in 2023: batteries qualify even without solar'
  },
  'insulation-windows-25c': {
    name: 'Federal Insulation & Windows Credit (25C)',
    description: 'Energy Efficient Home Improvement Credit',
    category: 'federal',
    equipmentType: ['insulation', 'windows', 'doors', 'air-sealing'],
    maxAmount: 1200,
    percentageOfCost: 30,
    incomeQualified: false,
    expirationDate: '2032-12-31',
    requirements: [
      'ENERGY STAR certified products',
      'Annual limit of $1,200 for improvements',
      '$600 for windows, $250 for doors'
    ],
    notes: 'Aggregate annual limit of $1,200 across all improvements'
  },
  'electrical-panel-25c': {
    name: 'Federal Electrical Panel Upgrade Credit (25C)',
    description: 'Credit for panel upgrades to support electrification',
    category: 'federal',
    equipmentType: ['electrical-panel'],
    maxAmount: 600,
    percentageOfCost: 30,
    incomeQualified: false,
    expirationDate: '2032-12-31',
    requirements: [
      'Must be needed to enable installation of other qualifying equipment',
      'Includes wiring and electrical upgrades'
    ],
    notes: 'Part of the $1,200 annual limit for 25C credit'
  },
  'home-energy-audit': {
    name: 'Federal Home Energy Audit Credit',
    description: 'Credit for professional energy audits',
    category: 'federal',
    equipmentType: ['energy-audit'],
    maxAmount: 150,
    percentageOfCost: 30,
    incomeQualified: false,
    expirationDate: '2032-12-31',
    requirements: [
      'Must be performed by certified auditor',
      'One-time credit'
    ],
    notes: 'Get audit first to prioritize improvements'
  }
};

// High-Efficiency Electric Home Rebate Act (HEEHRA) - Income-Qualified
export const heehra: Record<string, RebateProgram> = {
  'heat-pump-heehra': {
    name: 'HEEHRA Heat Pump Rebate',
    description: 'Point-of-sale rebate for heat pumps',
    category: 'federal',
    equipmentType: ['heat-pump'],
    maxAmount: 8000,
    incomeQualified: true,
    requirements: [
      'Household income ≤150% of area median income (80% discount)',
      'Household income 150-200% AMI (50% discount)',
      'ENERGY STAR certified'
    ],
    notes: 'Point-of-sale discount, not tax credit. Subject to state implementation.'
  },
  'heat-pump-water-heater-heehra': {
    name: 'HEEHRA Heat Pump Water Heater Rebate',
    description: 'Point-of-sale rebate for HPWH',
    category: 'federal',
    equipmentType: ['heat-pump-water-heater'],
    maxAmount: 1750,
    incomeQualified: true,
    requirements: [
      'Household income ≤150% AMI (100% discount up to $1,750)',
      'Household income 150-200% AMI (50% discount)'
    ],
    notes: 'Stackable with 25C tax credit in some cases'
  },
  'electrical-heehra': {
    name: 'HEEHRA Electrical System Upgrade',
    description: 'Rebate for panel and wiring upgrades',
    category: 'federal',
    equipmentType: ['electrical-panel', 'wiring'],
    maxAmount: 4000,
    incomeQualified: true,
    requirements: [
      'Required to enable installation of qualifying equipment',
      'Household income ≤200% AMI'
    ],
    notes: 'Critical for electrification readiness'
  },
  'insulation-airsealing-heehra': {
    name: 'HEEHRA Insulation & Air Sealing',
    description: 'Rebate for envelope improvements',
    category: 'federal',
    equipmentType: ['insulation', 'air-sealing'],
    maxAmount: 1600,
    incomeQualified: true,
    requirements: [
      'Must reduce energy use by at least 20%',
      'Household income ≤200% AMI'
    ],
    notes: 'Do envelope work first for maximum savings'
  }
};

// State Rebate Defaults (Examples by State)
export const stateRebates: Record<string, Record<string, RebateProgram>> = {
  'CA': {
    'tech-clean-california-heat-pump': {
      name: 'Tech Clean California Heat Pump Rebate',
      description: 'California statewide heat pump incentive',
      category: 'state',
      equipmentType: ['heat-pump'],
      maxAmount: 3000,
      incomeQualified: false,
      requirements: ['ENERGY STAR certified', 'Replace gas furnace'],
      notes: 'Additional $1,000 for income-qualified households'
    },
    'sgip-battery': {
      name: 'Self-Generation Incentive Program (SGIP)',
      description: 'California battery storage rebate',
      category: 'state',
      equipmentType: ['battery-storage'],
      maxAmount: 1000,
      percentageOfCost: 25,
      incomeQualified: false,
      requirements: ['Must be paired with solar', 'Enrolled through utility'],
      notes: 'Higher rebates for equity and equity-resiliency customers'
    }
  },
  'MA': {
    'mass-save-heat-pump': {
      name: 'Mass Save Heat Pump Program',
      description: 'Massachusetts heat pump rebate',
      category: 'state',
      equipmentType: ['heat-pump', 'mini-split'],
      maxAmount: 10000,
      incomeQualified: false,
      requirements: ['ENERGY STAR certified', 'Enrolled installer'],
      notes: 'Up to $10,000 for whole-home systems'
    },
    'mass-save-water-heater': {
      name: 'Mass Save Water Heater Rebate',
      description: 'Heat pump water heater incentive',
      category: 'state',
      equipmentType: ['heat-pump-water-heater'],
      maxAmount: 750,
      incomeQualified: false,
      requirements: ['ENERGY STAR certified'],
      notes: 'Additional rebates for income-qualified'
    }
  },
  'NY': {
    'ny-sun': {
      name: 'NY-Sun Solar Incentive',
      description: 'New York State solar rebate',
      category: 'state',
      equipmentType: ['solar-panels'],
      maxAmount: 5000,
      incomeQualified: false,
      requirements: ['Registered installer', 'NY-Sun enrolled'],
      notes: 'Varies by region and system size'
    },
    'nyserda-heat-pump': {
      name: 'NYSERDA Heat Pump Rebate',
      description: 'NY heat pump incentive',
      category: 'state',
      equipmentType: ['heat-pump'],
      maxAmount: 1500,
      incomeQualified: false,
      requirements: ['ENERGY STAR Most Efficient'],
      notes: 'Can combine with federal credits'
    }
  },
  'CO': {
    'energysmart-colorado': {
      name: 'EnergySmart Colorado',
      description: 'Colorado heat pump rebate',
      category: 'state',
      equipmentType: ['heat-pump'],
      maxAmount: 4500,
      incomeQualified: false,
      requirements: ['Replace electric resistance or fossil fuel'],
      notes: 'Xcel Energy customers'
    }
  },
  'OR': {
    'energy-trust-heat-pump': {
      name: 'Energy Trust of Oregon Heat Pump',
      description: 'Oregon heat pump incentive',
      category: 'state',
      equipmentType: ['heat-pump'],
      maxAmount: 3200,
      incomeQualified: false,
      requirements: ['Ductless or ducted heat pump'],
      notes: 'Available to Portland General Electric and Pacific Power customers'
    }
  }
};

// Utility Rebate Examples
export const utilityRebates: Record<string, RebateProgram> = {
  'utility-heat-pump-typical': {
    name: 'Typical Utility Heat Pump Rebate',
    description: 'Average rebate from electric utilities',
    category: 'utility',
    equipmentType: ['heat-pump'],
    maxAmount: 500,
    incomeQualified: false,
    requirements: ['ENERGY STAR certified'],
    notes: 'Varies widely by utility'
  },
  'utility-water-heater-typical': {
    name: 'Typical Utility Water Heater Rebate',
    description: 'Average rebate from electric utilities',
    category: 'utility',
    equipmentType: ['heat-pump-water-heater'],
    maxAmount: 300,
    incomeQualified: false,
    requirements: ['ENERGY STAR certified'],
    notes: 'Check local utility website'
  },
  'utility-solar-incentive': {
    name: 'Typical Utility Solar Incentive',
    description: 'Performance-based incentive',
    category: 'utility',
    equipmentType: ['solar-panels'],
    maxAmount: 1000,
    incomeQualified: false,
    requirements: ['Net metering agreement'],
    notes: 'Often performance-based ($/kWh generated)'
  }
};

// Default rebate lookup by equipment type
export const defaultRebatesByEquipment: Record<string, {
  federal: number;
  state: number;
  utility: number;
  total: number;
}> = {
  'heat-pump': {
    federal: 2000,
    state: 1500,
    utility: 500,
    total: 4000
  },
  'heat-pump-water-heater': {
    federal: 2000,
    state: 750,
    utility: 300,
    total: 3050
  },
  'solar-5kw': {
    federal: 4500, // 30% of $15,000
    state: 2000,
    utility: 500,
    total: 7000
  },
  'battery-storage': {
    federal: 3750, // 30% of typical $12,500 system
    state: 1000,
    utility: 0,
    total: 4750
  },
  'insulation': {
    federal: 1200,
    state: 800,
    utility: 0,
    total: 2000
  },
  'windows': {
    federal: 600,
    state: 500,
    utility: 0,
    total: 1100
  },
  'electrical-panel': {
    federal: 600,
    state: 500,
    utility: 0,
    total: 1100
  },
  'ev-charger': {
    federal: 1000,
    state: 500,
    utility: 250,
    total: 1750
  }
};

// Calculate total rebates for equipment
export function calculateRebates(
  equipmentType: string,
  cost: number,
  stateCode?: string,
  incomeQualified: boolean = false
): {
  federal: number;
  state: number;
  utility: number;
  total: number;
  details: string[];
} {
  const defaults = defaultRebatesByEquipment[equipmentType] || {
    federal: 0,
    state: 0,
    utility: 0,
    total: 0
  };

  const details: string[] = [];

  // Check for federal ITC (solar/battery)
  if (equipmentType.includes('solar') || equipmentType.includes('battery')) {
    const federal = Math.round(cost * 0.30);
    details.push(`Federal Solar ITC: 30% of $${cost.toLocaleString()} = $${federal.toLocaleString()}`);
    defaults.federal = federal;
  }

  // Add state-specific rebates if available
  if (stateCode && stateRebates[stateCode]) {
    const statePrograms = stateRebates[stateCode];
    const matchingProgram = Object.values(statePrograms).find(
      program => program.equipmentType.includes(equipmentType)
    );
    if (matchingProgram) {
      defaults.state = matchingProgram.maxAmount;
      details.push(`${matchingProgram.name}: $${matchingProgram.maxAmount.toLocaleString()}`);
    }
  }

  // Add HEEHRA if income-qualified
  if (incomeQualified) {
    const heeraKey = `${equipmentType}-heehra`;
    if (heehra[heeraKey]) {
      const heeraRebate = heehra[heeraKey].maxAmount;
      defaults.federal += heeraRebate;
      details.push(`${heehra[heeraKey].name}: $${heeraRebate.toLocaleString()}`);
    }
  }

  defaults.total = defaults.federal + defaults.state + defaults.utility;

  return {
    ...defaults,
    details
  };
}

// Export all rebate data
export default {
  federalRebates,
  heehra,
  stateRebates,
  utilityRebates,
  defaultRebatesByEquipment,
  calculateRebates
};
