/**
 * Financing Programs and Incentives Database
 * Comprehensive federal, state, and utility rebate/financing programs
 */

export interface IncentiveProgram {
  id: string;
  name: string;
  type: 'tax-credit' | 'rebate' | 'loan' | 'grant' | 'performance-payment';
  jurisdiction: 'federal' | 'state' | 'utility' | 'local';
  administrator: string;
  eligibility: string[];
  incomeQualified: boolean;
  maxAmount?: number;
  percentageBased?: number; // percentage of cost
  equipmentTypes: string[];
  requirements: string[];
  applicationProcess: string;
  timeline: string;
  combinable: boolean;
  expirationDate?: string;
  website: string;
}

export interface FinancingOption {
  id: string;
  name: string;
  type: 'loan' | 'lease' | 'ppa' | 'pace' | 'line-of-credit';
  provider: string;
  interestRate: number; // APR
  term: number; // months
  minAmount: number;
  maxAmount: number;
  downPayment: number; // percentage
  monthlyPaymentEstimate?: number;
  fees: {
    origination?: number;
    application?: number;
    closing?: number;
  };
  benefits: string[];
  eligibility: string[];
  states: string[];
}

// ========================================
// FEDERAL PROGRAMS
// ========================================

export const federalIncentives: Record<string, IncentiveProgram> = {
  'ira-25c': {
    id: 'ira-25c',
    name: 'Energy Efficient Home Improvement Credit (25C)',
    type: 'tax-credit',
    jurisdiction: 'federal',
    administrator: 'IRS',
    eligibility: ['All US taxpayers', 'Primary residence only', 'Existing homes'],
    incomeQualified: false,
    maxAmount: 3200, // Annual limit
    percentageBased: 30,
    equipmentTypes: [
      'Heat Pumps (Air Source)',
      'Heat Pump Water Heaters',
      'Biomass Stoves',
      'Insulation',
      'Windows & Doors',
      'Electrical Panel Upgrades',
    ],
    requirements: [
      'Equipment must meet ENERGY STAR Most Efficient or CEE Tier 2',
      'Primary residence in the United States',
      'Placed in service during tax year',
    ],
    applicationProcess: 'File IRS Form 5695 with tax return',
    timeline: 'Available through 2032',
    combinable: true,
    expirationDate: '2032-12-31',
    website: 'https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit',
  },

  'ira-solar-itc': {
    id: 'ira-solar-itc',
    name: 'Residential Clean Energy Credit (Solar ITC)',
    type: 'tax-credit',
    jurisdiction: 'federal',
    administrator: 'IRS',
    eligibility: ['All US taxpayers', 'Primary or secondary residence'],
    incomeQualified: false,
    percentageBased: 30,
    equipmentTypes: [
      'Solar PV Systems',
      'Solar Water Heaters',
      'Battery Storage (with solar)',
      'Fuel Cells',
      'Geothermal Heat Pumps',
      'Small Wind Turbines',
    ],
    requirements: [
      'New equipment only',
      'Solar panels must be certified',
      'Battery storage must be 3kWh or larger',
      'Must have tax liability to claim credit',
    ],
    applicationProcess: 'File IRS Form 5695 with tax return',
    timeline: 'Available through 2034, then steps down',
    combinable: true,
    expirationDate: '2034-12-31',
    website: 'https://www.irs.gov/credits-deductions/residential-clean-energy-credit',
  },

  'heehra-rebates': {
    id: 'heehra-rebates',
    name: 'High-Efficiency Electric Home Rebate (HEEHRA)',
    type: 'rebate',
    jurisdiction: 'federal',
    administrator: 'State Energy Offices',
    eligibility: ['Income-qualified households', 'Varies by state'],
    incomeQualified: true,
    maxAmount: 14000, // Low/moderate income
    equipmentTypes: [
      'Heat Pumps (HVAC)',
      'Heat Pump Water Heaters',
      'Electric Stoves',
      'Heat Pump Dryers',
      'Insulation',
      'Air Sealing',
      'Electrical Upgrades',
    ],
    requirements: [
      '≤80% AMI: Up to $8,000 for heat pumps',
      '≤150% AMI: Up to $4,000 for heat pumps',
      'Point-of-sale discount',
      'Aggregated max: $14,000 per household',
    ],
    applicationProcess: 'Apply through state energy office or participating retailers',
    timeline: 'Rolling out 2024-2025, varies by state',
    combinable: false, // Cannot combine with 25C for same equipment
    website: 'https://www.energy.gov/scep/home-energy-rebate-programs',
  },

  'homes-rebates': {
    id: 'homes-rebates',
    name: 'Home Efficiency Rebates (HOMES)',
    type: 'rebate',
    jurisdiction: 'federal',
    administrator: 'State Energy Offices',
    eligibility: ['All households', 'Performance-based'],
    incomeQualified: false,
    maxAmount: 8000, // Up to 80% AMI
    percentageBased: 30, // Of project cost
    equipmentTypes: ['Whole-home efficiency improvements'],
    requirements: [
      'Minimum 20% modeled energy savings',
      'Home energy assessment required',
      'Measured savings (utility bills or modeling)',
      '≤80% AMI: Up to $8,000 or 80% of project cost',
      '>80% AMI: Up to $4,000 or 50% of project cost',
    ],
    applicationProcess: 'Home assessment → improvements → verification → rebate',
    timeline: 'Rolling out 2024-2025, varies by state',
    combinable: true,
    website: 'https://www.energy.gov/scep/home-energy-rebate-programs',
  },
};

// ========================================
// STATE PROGRAMS (Examples)
// ========================================

export const stateIncentives: Record<string, IncentiveProgram[]> = {
  CA: [
    {
      id: 'ca-sgip',
      name: 'Self-Generation Incentive Program (SGIP)',
      type: 'rebate',
      jurisdiction: 'state',
      administrator: 'California Public Utilities Commission',
      eligibility: ['PG&E, SCE, SoCalGas, SDG&E customers'],
      incomeQualified: false,
      percentageBased: 20, // Of battery cost
      equipmentTypes: ['Battery Storage', 'Fuel Cells', 'Wind Turbines'],
      requirements: [
        'Battery must be 3kWh or larger',
        'Paired with solar (new or existing)',
        'Equity Resilience budget available for high-risk communities',
      ],
      applicationProcess: 'Apply through utility program',
      timeline: 'First-come, first-served until funds depleted',
      combinable: true,
      website: 'https://www.selfgenca.com/',
    },
    {
      id: 'ca-tech-clean',
      name: 'Tech Clean California',
      type: 'rebate',
      jurisdiction: 'state',
      administrator: 'BayREN, SoCalREN, 3C-REN',
      eligibility: ['Single-family and multifamily homeowners'],
      incomeQualified: true,
      maxAmount: 6000,
      equipmentTypes: [
        'Heat Pump Water Heaters',
        'Induction Stoves',
        'Heat Pump Dryers',
        'Weatherization',
      ],
      requirements: [
        'Income limits: ≤80% AMI',
        'Replace gas appliances with electric',
        'Must be California resident',
      ],
      applicationProcess: 'Apply through regional administrator',
      timeline: 'Ongoing program',
      combinable: true,
      website: 'https://techcleanca.com/',
    },
  ],

  MA: [
    {
      id: 'ma-mass-save',
      name: 'Mass Save Heat Pump Program',
      type: 'rebate',
      jurisdiction: 'state',
      administrator: 'Mass Save',
      eligibility: ['All Massachusetts residents'],
      incomeQualified: false,
      maxAmount: 10000,
      equipmentTypes: ['Air Source Heat Pumps', 'Ductless Mini-Splits'],
      requirements: [
        '$1,250 per outdoor unit (up to 8 units)',
        'Must use qualified installer',
        'ENERGY STAR certified equipment',
      ],
      applicationProcess: 'Schedule assessment → installation → rebate',
      timeline: 'Ongoing program',
      combinable: true,
      website: 'https://www.masssave.com/',
    },
  ],

  NY: [
    {
      id: 'ny-clean-heat',
      name: 'NYS Clean Heat Program',
      type: 'rebate',
      jurisdiction: 'state',
      administrator: 'NYSERDA',
      eligibility: ['New York homeowners and renters'],
      incomeQualified: false,
      maxAmount: 10000,
      equipmentTypes: [
        'Air Source Heat Pumps',
        'Ground Source Heat Pumps',
        'Heat Pump Water Heaters',
      ],
      requirements: [
        'Replace fossil fuel heating',
        'ENERGY STAR certified',
        'Moderate income: Additional $1,000',
      ],
      applicationProcess: 'Find contractor → apply → install → rebate',
      timeline: 'Ongoing program',
      combinable: true,
      website: 'https://www.nyserda.ny.gov/cleanheat',
    },
  ],

  CO: [
    {
      id: 'co-heat-pump',
      name: 'Colorado Heat Pump Tax Credit',
      type: 'tax-credit',
      jurisdiction: 'state',
      administrator: 'Colorado Department of Revenue',
      eligibility: ['Colorado taxpayers'],
      incomeQualified: false,
      maxAmount: 2500,
      equipmentTypes: ['Air Source Heat Pumps', 'Geothermal Heat Pumps'],
      requirements: [
        'Primary residence',
        'ENERGY STAR certified',
        'Installed by qualified contractor',
      ],
      applicationProcess: 'File with Colorado state tax return',
      timeline: 'Available through 2025',
      combinable: true,
      expirationDate: '2025-12-31',
      website: 'https://tax.colorado.gov/',
    },
  ],
};

// ========================================
// UTILITY PROGRAMS
// ========================================

export const utilityIncentives: IncentiveProgram[] = [
  {
    id: 'utility-heat-pump',
    name: 'Utility Heat Pump Rebate (Generic)',
    type: 'rebate',
    jurisdiction: 'utility',
    administrator: 'Local utility company',
    eligibility: ['Utility customers'],
    incomeQualified: false,
    maxAmount: 1500,
    equipmentTypes: ['Heat Pumps', 'High-Efficiency HVAC'],
    requirements: [
      'Minimum efficiency: 15 SEER, 8.5 HSPF',
      'Must be utility customer',
      'Pre-approval may be required',
    ],
    applicationProcess: 'Contact utility before installation',
    timeline: 'Varies by utility',
    combinable: true,
    website: 'https://www.dsireusa.org/',
  },
];

// ========================================
// FINANCING OPTIONS
// ========================================

export const financingOptions: FinancingOption[] = [
  {
    id: 'pace-residential',
    name: 'Property Assessed Clean Energy (PACE)',
    type: 'pace',
    provider: 'Local PACE program',
    interestRate: 6.5,
    term: 240, // 20 years
    minAmount: 2500,
    maxAmount: 150000,
    downPayment: 0,
    fees: {
      origination: 3.5,
      application: 0,
    },
    benefits: [
      'No upfront cost',
      'Transferable to new owner',
      'Repaid through property tax bill',
      '100% project financing',
      'Long-term fixed rate',
    ],
    eligibility: [
      'Property owner',
      'Current on property taxes',
      'Sufficient equity',
      'Available in 38 states',
    ],
    states: [
      'CA',
      'FL',
      'MO',
      'TX',
      'GA',
      'SC',
      'OH',
      'PA',
      'NY',
      'CT',
      'RI',
      'VT',
      'NH',
      'ME',
    ],
  },
  {
    id: 'greensky-loan',
    name: 'GreenSky Home Improvement Loan',
    type: 'loan',
    provider: 'GreenSky',
    interestRate: 7.99,
    term: 120, // 10 years
    minAmount: 1000,
    maxAmount: 100000,
    downPayment: 0,
    fees: {
      origination: 0,
      application: 0,
    },
    benefits: [
      'No origination fees',
      'Same-day approval',
      'Deferred interest options available',
      'No prepayment penalty',
    ],
    eligibility: ['Credit score 640+', 'Debt-to-income <50%'],
    states: ['All 50 states'],
  },
  {
    id: 'solar-loan',
    name: 'Solar-Specific Loan',
    type: 'loan',
    provider: 'Dividend Finance / Mosaic / Sunlight Financial',
    interestRate: 5.99,
    term: 300, // 25 years
    minAmount: 5000,
    maxAmount: 200000,
    downPayment: 0,
    fees: {
      origination: 0,
      application: 0,
    },
    benefits: [
      'No down payment',
      'Tax credit capture option',
      'No prepayment penalty',
      '25-year warranty match',
    ],
    eligibility: ['Credit score 650+', 'Homeowner', 'Sufficient income'],
    states: ['All 50 states'],
  },
  {
    id: 'heloc',
    name: 'Home Equity Line of Credit (HELOC)',
    type: 'line-of-credit',
    provider: 'Banks and Credit Unions',
    interestRate: 8.5,
    term: 120, // 10-year draw + 20-year repay
    minAmount: 10000,
    maxAmount: 500000, // Up to 85% LTV
    downPayment: 0,
    fees: {
      application: 0,
      closing: 500,
    },
    benefits: [
      'Flexible borrowing',
      'Only pay interest on amount used',
      'May be tax-deductible if used for home improvements',
      'Revolving credit',
    ],
    eligibility: [
      'Sufficient home equity',
      'Credit score 680+',
      'Debt-to-income <43%',
      'Homeowner',
    ],
    states: ['All 50 states'],
  },
  {
    id: 'fha-203k',
    name: 'FHA 203(k) Rehab Loan',
    type: 'loan',
    provider: 'FHA-approved lenders',
    interestRate: 6.5,
    term: 360, // 30 years
    minAmount: 5000,
    maxAmount: 500000,
    downPayment: 3.5,
    fees: {
      origination: 1,
      application: 0,
    },
    benefits: [
      'Low down payment',
      'Single loan for purchase + improvements',
      'Government-backed',
      'Long-term fixed rate',
    ],
    eligibility: [
      'Primary residence',
      'Credit score 580+ (3.5% down) or 500+ (10% down)',
      'Property must meet FHA standards',
    ],
    states: ['All 50 states'],
  },
];

// ========================================
// INCOME QUALIFICATION THRESHOLDS
// ========================================

export const incomeQualificationLevels = {
  '50%AMI': { name: 'Very Low Income', maxMultiplier: 0.5 },
  '80%AMI': { name: 'Low Income', maxMultiplier: 0.8 },
  '100%AMI': { name: 'Moderate Income', maxMultiplier: 1.0 },
  '150%AMI': { name: 'Middle Income', maxMultiplier: 1.5 },
};

// 2024 Area Median Income (AMI) by household size (national median)
export const nationalAMI: Record<number, number> = {
  1: 61200,
  2: 69950,
  3: 78700,
  4: 87400,
  5: 94450,
  6: 101450,
  7: 108450,
  8: 115450,
};

// ========================================
// HELPER FUNCTIONS
// ========================================

/**
 * Get all available incentives for equipment and location
 */
export function getAvailableIncentives(
  state: string,
  equipmentType: string,
  householdIncome?: number,
  householdSize?: number
): IncentiveProgram[] {
  const available: IncentiveProgram[] = [];

  // Federal programs
  Object.values(federalIncentives).forEach((program) => {
    if (program.equipmentTypes.some((type) => equipmentType.includes(type))) {
      // Check income qualification if required
      if (program.incomeQualified && householdIncome && householdSize) {
        const ami = nationalAMI[householdSize] || nationalAMI[4];
        const threshold = ami * 1.5; // Most programs use 150% AMI
        if (householdIncome <= threshold) {
          available.push(program);
        }
      } else if (!program.incomeQualified) {
        available.push(program);
      }
    }
  });

  // State programs
  const statePrograms = stateIncentives[state] || [];
  statePrograms.forEach((program) => {
    if (program.equipmentTypes.some((type) => equipmentType.includes(type))) {
      available.push(program);
    }
  });

  // Utility programs (generic)
  utilityIncentives.forEach((program) => {
    if (program.equipmentTypes.some((type) => equipmentType.includes(type))) {
      available.push(program);
    }
  });

  return available;
}

/**
 * Calculate total potential incentives
 */
export function calculateTotalIncentives(
  programs: IncentiveProgram[],
  equipmentCost: number
): number {
  let total = 0;

  programs.forEach((program) => {
    if (program.percentageBased) {
      const amount = equipmentCost * (program.percentageBased / 100);
      total += program.maxAmount ? Math.min(amount, program.maxAmount) : amount;
    } else if (program.maxAmount) {
      total += program.maxAmount;
    }
  });

  return total;
}

/**
 * Get available financing options for state
 */
export function getFinancingOptions(state: string, loanAmount: number): FinancingOption[] {
  return financingOptions.filter(
    (option) =>
      (option.states.includes(state) || option.states.includes('All 50 states')) &&
      loanAmount >= option.minAmount &&
      loanAmount <= option.maxAmount
  );
}

/**
 * Calculate monthly payment
 */
export function calculateMonthlyPayment(
  principal: number,
  annualRate: number,
  termMonths: number
): number {
  const monthlyRate = annualRate / 100 / 12;
  if (monthlyRate === 0) return principal / termMonths;

  const payment =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, termMonths)) /
    (Math.pow(1 + monthlyRate, termMonths) - 1);

  return payment;
}
