# NetEnergy Calculator - Data Files

This directory contains all the structured data files for the NetEnergy Calculator production React app, converted from the prototype JavaScript files.

## Files

### 1. `productDatabase.ts`
Complete database of energy equipment with full specifications:
- **Heat Pumps**: 4 models (Mitsubishi, Carrier, Daikin, current gas furnace)
- **Water Heaters**: 3 models (Rheem, A.O. Smith, current electric tank)
- **Solar Panels**: 4 models (Trina, Canadian Solar, REC, SunPower)
- **Battery Storage**: 3 models (Tesla Powerwall, LG Chem, Enphase)

Each product includes:
- Technical specifications (capacity, efficiency, dimensions)
- Installation costs (equipment, labor, timeframe)
- Rebates (federal, state, utility)
- Operating costs
- Warranty information
- Features and recommendations

**Usage:**
```typescript
import { productDatabase } from '@/data/productDatabase';

// Access specific product
const mitsubishiHP = productDatabase.heatPumps['mitsubishi-hyper-heat-h2i'];

// Iterate through category
Object.values(productDatabase.solarPanels).forEach(panel => {
  console.log(`${panel.brand} ${panel.model}: ${panel.wattage}W`);
});
```

### 2. `systemsDatabase.ts`
Advanced systems data for comprehensive home energy modeling:
- **Heating Systems**: Gas furnace, electric resistance, heat pumps (air/ground/mini-split)
- **Water Heating**: Electric tank, gas tank, heat pump, tankless, solar
- **Solar & Storage**: Grid-tied solar, solar+battery, community solar
- **Building Envelope**: Insulation, air sealing, high-performance windows
- **Ventilation**: Standard fans, HRV/ERV systems
- **Electrical**: Panels, smart panels, EV chargers

Also includes:
- **System Packages**: Pre-configured bundles (electrification starter, deep retrofit, net-zero, resilience)
- **Educational Content**: Detailed explanations of heat pumps, solar economics, regenerative design, thermal storage
- **Upgrade Scenarios**: DIY-first, high-impact-first, envelope-first approaches

**Usage:**
```typescript
import { heating, systemPackages, educationalContent } from '@/data/systemsDatabase';

// Access system data
const airSourceHP = heating['air-source-heat-pump'];

// Get a package
const netZeroPackage = systemPackages['net-zero-ready'];

// Load educational content
const heatPumpInfo = educationalContent['heat-pump-basics'];
```

### 3. `utilityRates.ts`
Utility rate data by state and region:
- **National Average**: Baseline rates for comparison
- **State-by-State Rates**: Electric, gas, solar feed-in rates for 20+ states
- **Time-of-Use (TOU)**: Peak/off-peak pricing where available
- **Helper Functions**: `getUtilityRates()`, `calculateTOUSavings()`

States included: CT, MA, NY, PA, MD, VA, FL, GA, NC, IL, MI, MN, OH, AZ, NM, TX, CA, CO, NV, OR, WA

**Usage:**
```typescript
import { getUtilityRates, calculateTOUSavings } from '@/data/utilityRates';

// Get rates for a state
const rates = getUtilityRates('CA');
console.log(`California electric rate: $${rates.electricRate}/kWh`);

// Calculate TOU savings
const savings = calculateTOUSavings('CA', 10000, 0.3);
console.log(`Annual savings with TOU: $${savings.savings.toFixed(2)}`);
```

### 4. `rebateDefaults.ts`
Comprehensive rebate and incentive database:
- **Federal Tax Credits**: IRA 2022 programs (25C, Solar ITC, HEEHRA)
- **State Rebates**: Examples from CA, MA, NY, CO, OR
- **Utility Rebates**: Typical utility incentive amounts
- **Helper Functions**: `calculateRebates()` for total rebate calculation

Programs covered:
- Heat pump tax credits ($2,000 federal)
- Heat pump water heater credits ($2,000 federal)
- Solar ITC (30% of cost)
- Battery storage ITC (30% of cost)
- Insulation & windows ($1,200 annual limit)
- Electrical panel upgrades ($600)
- HEEHRA income-qualified rebates (up to $14,000)

**Usage:**
```typescript
import { calculateRebates, federalRebates } from '@/data/rebateDefaults';

// Calculate rebates for equipment
const rebates = calculateRebates('heat-pump', 8500, 'CA', false);
console.log(`Total rebates: $${rebates.total}`);
console.log(rebates.details); // Array of rebate descriptions

// Access specific program
const solarITC = federalRebates['solar-itc'];
```

### 5. `index.ts`
Barrel export file for convenient imports:

```typescript
// Import everything
import * as data from '@/data';

// Or import specific modules
import { productDatabase } from '@/data';
import { systemPackages } from '@/data';
import { getUtilityRates } from '@/data';
import { calculateRebates } from '@/data';
```

## Type Safety

All data files are fully typed using interfaces from `/src/types/index.ts`. This ensures:
- Type checking at compile time
- IntelliSense/autocomplete in VS Code
- Prevents runtime errors from missing or incorrect data
- Self-documenting code

## Data Sources

Converted from prototype files:
- `/dev/product-database.js` → `productDatabase.ts`
- `/dev/advanced-systems-data.js` → `systemsDatabase.ts`
- Utility rates compiled from EIA, state utility commission data
- Rebates from IRS, state energy offices, utility websites

## Updating Data

To update product data:
1. Modify the relevant TypeScript file
2. Ensure TypeScript types match (run `npm run type-check`)
3. Test in development environment
4. Document changes in commit message

## Notes

- All prices are in USD
- Rates and rebates current as of 2025
- State rebates vary by program availability and funding
- Check local utility websites for most accurate current rates
- Federal tax credits subject to IRS rules and income limits
