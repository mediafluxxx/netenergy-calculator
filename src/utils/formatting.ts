/**
 * Formatting Utilities
 * Helper functions for formatting numbers, currency, and units
 */

/**
 * Format currency with $ symbol
 */
export const formatCurrency = (amount: number, decimals: number = 0): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
};

/**
 * Format large numbers with commas
 */
export const formatNumber = (num: number, decimals: number = 0): string => {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num);
};

/**
 * Format percentage
 */
export const formatPercent = (value: number, decimals: number = 1): string => {
  return `${value.toFixed(decimals)}%`;
};

/**
 * Format kWh with units
 */
export const formatKwh = (kwh: number, decimals: number = 0): string => {
  return `${formatNumber(kwh, decimals)} kWh`;
};

/**
 * Format kW with units
 */
export const formatKw = (kw: number, decimals: number = 1): string => {
  return `${kw.toFixed(decimals)} kW`;
};

/**
 * Format BTU with units
 */
export const formatBtu = (btu: number): string => {
  if (btu >= 1000000) {
    return `${(btu / 1000000).toFixed(1)}M BTU`;
  }
  if (btu >= 1000) {
    return `${(btu / 1000).toFixed(0)}K BTU`;
  }
  return `${btu} BTU`;
};

/**
 * Format square footage
 */
export const formatSqFt = (sqft: number): string => {
  return `${formatNumber(sqft)} sq ft`;
};

/**
 * Format payback period
 */
export const formatPayback = (years: number): string => {
  if (years > 50) return '50+ years';
  if (years < 0) return 'Immediate';
  if (years < 1) return `${Math.round(years * 12)} months`;
  return `${years.toFixed(1)} years`;
};

/**
 * Format CO2 reduction
 */
export const formatCO2 = (lbs: number): string => {
  if (lbs >= 2000) {
    return `${(lbs / 2000).toFixed(1)} tons`;
  }
  return `${formatNumber(lbs)} lbs`;
};

/**
 * Format time duration
 */
export const formatDuration = (hours: number): string => {
  if (hours < 1) return `${Math.round(hours * 60)} minutes`;
  if (hours < 24) return `${hours.toFixed(1)} hours`;
  const days = Math.floor(hours / 24);
  const remainingHours = hours % 24;
  if (remainingHours < 1) return `${days} day${days !== 1 ? 's' : ''}`;
  return `${days} day${days !== 1 ? 's' : ''}, ${Math.round(remainingHours)} hr${Math.round(remainingHours) !== 1 ? 's' : ''}`;
};

/**
 * Format efficiency rating
 */
export const formatEfficiency = (value: number, type: 'cop' | 'seer' | 'hspf' | 'afue' | 'uef'): string => {
  switch (type) {
    case 'cop':
      return `COP ${value.toFixed(1)}`;
    case 'seer':
      return `${value.toFixed(0)} SEER`;
    case 'hspf':
      return `${value.toFixed(1)} HSPF`;
    case 'afue':
      return `${value.toFixed(0)}% AFUE`;
    case 'uef':
      return `${value.toFixed(2)} UEF`;
    default:
      return `${value}`;
  }
};

/**
 * Abbreviate large numbers
 */
export const abbreviateNumber = (num: number): string => {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
};

/**
 * Format date for display
 */
export const formatDate = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Format date with time
 */
export const formatDateTime = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};
