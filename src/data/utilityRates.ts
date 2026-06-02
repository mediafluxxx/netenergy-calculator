/**
 * Utility Rates Database
 * Default utility rates by region and state
 */

export interface RegionalUtilityRates {
  region: string;
  state: string;
  electricRate: number; // $ per kWh
  gasRate: number; // $ per therm
  solarFeedInRate?: number; // $ per kWh (net metering)
  demandCharge?: number; // $ per kW
  fixedMonthlyCharge: number; // $
  timeOfUseEnabled: boolean;
  timeOfUseRates?: {
    peak: number; // $ per kWh
    offPeak: number; // $ per kWh
    superOffPeak?: number; // $ per kWh
    peakHours: string;
    offPeakHours: string;
  };
  notes?: string;
}

// National average utility rates (2025)
export const nationalAverage: RegionalUtilityRates = {
  region: 'National',
  state: 'US',
  electricRate: 0.14,
  gasRate: 1.20,
  solarFeedInRate: 0.10,
  fixedMonthlyCharge: 12,
  timeOfUseEnabled: false,
  notes: 'National average rates'
};

// Regional utility rates by state
export const utilityRatesByState: Record<string, RegionalUtilityRates> = {
  // Northeast
  'CT': {
    region: 'Northeast',
    state: 'Connecticut',
    electricRate: 0.22,
    gasRate: 1.50,
    solarFeedInRate: 0.15,
    fixedMonthlyCharge: 18,
    timeOfUseEnabled: true,
    timeOfUseRates: {
      peak: 0.28,
      offPeak: 0.16,
      peakHours: '12pm-8pm',
      offPeakHours: '8pm-12pm'
    },
    notes: 'High electricity costs, excellent solar incentives'
  },
  'MA': {
    region: 'Northeast',
    state: 'Massachusetts',
    electricRate: 0.24,
    gasRate: 1.45,
    solarFeedInRate: 0.16,
    fixedMonthlyCharge: 20,
    timeOfUseEnabled: true,
    timeOfUseRates: {
      peak: 0.30,
      offPeak: 0.18,
      peakHours: '2pm-7pm',
      offPeakHours: '7pm-2pm'
    },
    notes: 'Highest electricity rates in nation, strong renewable programs'
  },
  'NY': {
    region: 'Northeast',
    state: 'New York',
    electricRate: 0.20,
    gasRate: 1.35,
    solarFeedInRate: 0.14,
    fixedMonthlyCharge: 17,
    timeOfUseEnabled: true,
    timeOfUseRates: {
      peak: 0.26,
      offPeak: 0.14,
      peakHours: '8am-10pm',
      offPeakHours: '10pm-8am'
    },
    notes: 'NY-Sun program, excellent rebates'
  },
  'PA': {
    region: 'Northeast',
    state: 'Pennsylvania',
    electricRate: 0.13,
    gasRate: 1.10,
    solarFeedInRate: 0.08,
    fixedMonthlyCharge: 12,
    timeOfUseEnabled: false,
    notes: 'Moderate rates, growing solar market'
  },

  // Mid-Atlantic
  'MD': {
    region: 'Mid-Atlantic',
    state: 'Maryland',
    electricRate: 0.13,
    gasRate: 1.15,
    solarFeedInRate: 0.09,
    fixedMonthlyCharge: 11,
    timeOfUseEnabled: false,
    notes: 'Solar renewable energy credits available'
  },
  'VA': {
    region: 'Mid-Atlantic',
    state: 'Virginia',
    electricRate: 0.12,
    gasRate: 1.05,
    solarFeedInRate: 0.08,
    fixedMonthlyCharge: 10,
    timeOfUseEnabled: false,
    notes: 'Growing solar market'
  },

  // Southeast
  'FL': {
    region: 'Southeast',
    state: 'Florida',
    electricRate: 0.12,
    gasRate: 1.25,
    solarFeedInRate: 0.07,
    fixedMonthlyCharge: 10,
    timeOfUseEnabled: false,
    notes: 'High cooling demand, excellent solar resource'
  },
  'GA': {
    region: 'Southeast',
    state: 'Georgia',
    electricRate: 0.12,
    gasRate: 1.10,
    solarFeedInRate: 0.07,
    fixedMonthlyCharge: 12,
    timeOfUseEnabled: false,
    notes: 'Moderate rates, growing renewable adoption'
  },
  'NC': {
    region: 'Southeast',
    state: 'North Carolina',
    electricRate: 0.11,
    gasRate: 1.08,
    solarFeedInRate: 0.06,
    fixedMonthlyCharge: 11,
    timeOfUseEnabled: false,
    notes: 'Strong solar market, Duke Energy territory'
  },

  // Midwest
  'IL': {
    region: 'Midwest',
    state: 'Illinois',
    electricRate: 0.13,
    gasRate: 0.95,
    solarFeedInRate: 0.08,
    fixedMonthlyCharge: 10,
    timeOfUseEnabled: false,
    notes: 'ComEd territory, renewable portfolio standard'
  },
  'MI': {
    region: 'Midwest',
    state: 'Michigan',
    electricRate: 0.16,
    gasRate: 0.90,
    solarFeedInRate: 0.10,
    fixedMonthlyCharge: 11,
    timeOfUseEnabled: false,
    notes: 'Higher electric rates, good solar incentives'
  },
  'MN': {
    region: 'Midwest',
    state: 'Minnesota',
    electricRate: 0.13,
    gasRate: 0.98,
    solarFeedInRate: 0.08,
    fixedMonthlyCharge: 12,
    timeOfUseEnabled: false,
    notes: 'Cold climate heat pump programs available'
  },
  'OH': {
    region: 'Midwest',
    state: 'Ohio',
    electricRate: 0.13,
    gasRate: 1.00,
    solarFeedInRate: 0.07,
    fixedMonthlyCharge: 10,
    timeOfUseEnabled: false,
    notes: 'Moderate rates across state'
  },

  // Southwest
  'AZ': {
    region: 'Southwest',
    state: 'Arizona',
    electricRate: 0.13,
    gasRate: 1.15,
    solarFeedInRate: 0.08,
    demandCharge: 15,
    fixedMonthlyCharge: 13,
    timeOfUseEnabled: true,
    timeOfUseRates: {
      peak: 0.24,
      offPeak: 0.08,
      superOffPeak: 0.06,
      peakHours: '3pm-8pm',
      offPeakHours: '8pm-3pm'
    },
    notes: 'Excellent solar resource, demand charges common'
  },
  'NM': {
    region: 'Southwest',
    state: 'New Mexico',
    electricRate: 0.13,
    gasRate: 0.95,
    solarFeedInRate: 0.08,
    fixedMonthlyCharge: 10,
    timeOfUseEnabled: false,
    notes: 'Great solar potential, growing market'
  },
  'TX': {
    region: 'Southwest',
    state: 'Texas',
    electricRate: 0.12,
    gasRate: 0.90,
    solarFeedInRate: 0.06,
    fixedMonthlyCharge: 10,
    timeOfUseEnabled: false,
    notes: 'Deregulated market, rates vary by provider'
  },

  // West
  'CA': {
    region: 'West',
    state: 'California',
    electricRate: 0.26,
    gasRate: 1.35,
    solarFeedInRate: 0.08,
    fixedMonthlyCharge: 12,
    timeOfUseEnabled: true,
    timeOfUseRates: {
      peak: 0.42,
      offPeak: 0.21,
      superOffPeak: 0.18,
      peakHours: '4pm-9pm',
      offPeakHours: '9pm-4pm'
    },
    notes: 'Highest rates, best solar incentives, NEM 3.0 in effect'
  },
  'CO': {
    region: 'West',
    state: 'Colorado',
    electricRate: 0.13,
    gasRate: 0.95,
    solarFeedInRate: 0.08,
    fixedMonthlyCharge: 10,
    timeOfUseEnabled: true,
    timeOfUseRates: {
      peak: 0.17,
      offPeak: 0.09,
      peakHours: '2pm-6pm',
      offPeakHours: '6pm-2pm'
    },
    notes: 'Excellent solar resource, Xcel Energy rebates'
  },
  'NV': {
    region: 'West',
    state: 'Nevada',
    electricRate: 0.12,
    gasRate: 1.10,
    solarFeedInRate: 0.07,
    fixedMonthlyCharge: 13,
    timeOfUseEnabled: true,
    timeOfUseRates: {
      peak: 0.18,
      offPeak: 0.08,
      peakHours: '1pm-7pm',
      offPeakHours: '7pm-1pm'
    },
    notes: 'Excellent solar resource, NV Energy territory'
  },
  'OR': {
    region: 'West',
    state: 'Oregon',
    electricRate: 0.11,
    gasRate: 1.05,
    solarFeedInRate: 0.08,
    fixedMonthlyCharge: 12,
    timeOfUseEnabled: false,
    notes: 'Low rates due to hydro power, good solar incentives'
  },
  'WA': {
    region: 'West',
    state: 'Washington',
    electricRate: 0.10,
    gasRate: 1.00,
    solarFeedInRate: 0.07,
    fixedMonthlyCharge: 11,
    timeOfUseEnabled: false,
    notes: 'Lowest rates in nation (hydro), heat pump focus'
  }
};

// Utility rate lookup function
export function getUtilityRates(stateCode: string): RegionalUtilityRates {
  return utilityRatesByState[stateCode.toUpperCase()] || nationalAverage;
}

// Calculate time-of-use savings potential
export function calculateTOUSavings(
  stateCode: string,
  annualKwh: number,
  shiftablePercentage: number = 0.3
): {
  standardCost: number;
  touCost: number;
  savings: number;
  savingsPercent: number;
} {
  const rates = getUtilityRates(stateCode);

  if (!rates.timeOfUseEnabled || !rates.timeOfUseRates) {
    return {
      standardCost: annualKwh * rates.electricRate,
      touCost: annualKwh * rates.electricRate,
      savings: 0,
      savingsPercent: 0
    };
  }

  const standardCost = annualKwh * rates.electricRate;

  // Assume 40% peak, 60% off-peak usage without shifting
  const peakKwh = annualKwh * 0.4;
  const offPeakKwh = annualKwh * 0.6;

  // After shifting, move shiftablePercentage of peak to off-peak
  const shiftedKwh = peakKwh * shiftablePercentage;
  const newPeakKwh = peakKwh - shiftedKwh;
  const newOffPeakKwh = offPeakKwh + shiftedKwh;

  const touCost = (newPeakKwh * rates.timeOfUseRates.peak) +
                   (newOffPeakKwh * rates.timeOfUseRates.offPeak);

  const savings = standardCost - touCost;
  const savingsPercent = (savings / standardCost) * 100;

  return {
    standardCost,
    touCost,
    savings,
    savingsPercent
  };
}

// Default export
export default {
  nationalAverage,
  utilityRatesByState,
  getUtilityRates,
  calculateTOUSavings
};
