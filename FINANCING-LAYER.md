# Financing & Incentives Layer - Complete Documentation

## 🎉 Overview

A comprehensive financing and incentives layer has been added to the NetEnergy Calculator, creating a complete 6-step wizard that helps homeowners understand and access the complex landscape of rebates, tax credits, and financing options for energy upgrades.

## 🚀 What's New

### Updated User Journey (Now 6 Steps)

1. **Property Audit** - Property details and existing equipment
2. **Equipment Selection** - Compare and select upgrades
3. **🆕 Financing & Incentives** - Explore rebates, tax credits, and financing
4. **Solar Design** - Size solar PV system (formerly Step 3)
5. **Battery Storage** - Add energy storage (formerly Step 4)
6. **Results & Analysis** - Comprehensive analysis (formerly Step 5)

## 📋 Key Features

### 1. Income Qualification System

**Optional Household Information:**
- Household size selector (1-8 people)
- Annual income input
- Automatic Area Median Income (AMI) calculation
- Qualification status display

**Pre-Populated Demo Data:**
- Household size: 3 people
- Income: $85,000/year
- Qualifies for 114% of AMI
- Unlocks income-qualified programs

**Benefits Display:**
- Shows which additional programs you qualify for
- Highlights income-restricted rebates (HEEHRA, state programs)
- Clear "You qualify!" messaging

### 2. Comprehensive Incentive Database

**Federal Programs:**
- **IRA 25C Tax Credit** - 30% of equipment cost, up to $3,200/year
  - Heat pumps, heat pump water heaters, insulation, windows
  - Available through 2032

- **Solar ITC** - 30% of solar system cost
  - Solar PV, battery storage (with solar), geothermal
  - Available through 2034, then steps down

- **HEEHRA Rebates** - Up to $14,000 for income-qualified households
  - $8,000 for heat pumps (≤80% AMI)
  - $4,000 for heat pumps (≤150% AMI)
  - Point-of-sale discount (no waiting for tax refund)

- **HOMES Rebates** - Up to $8,000 for whole-home efficiency
  - Performance-based (20%+ energy savings required)
  - 80% of project cost for low-income, 50% for moderate-income

**State Programs (Examples Included):**
- **California:**
  - SGIP (Battery storage rebates)
  - Tech Clean California (Up to $6,000 for electrification)

- **Massachusetts:**
  - Mass Save Heat Pump Program (Up to $10,000)

- **New York:**
  - NYS Clean Heat Program (Up to $10,000)

- **Colorado:**
  - Heat Pump Tax Credit (Up to $2,500)

**Utility Incentives:**
- Generic utility rebate templates
- Typically $500-$1,500 per heat pump
- Varies by local utility company

### 3. Financing Options Comparison

**Five Financing Methods:**

#### A. Cash Purchase (Baseline)
- **Upfront Cost:** Full equipment cost minus rebates
- **Monthly Payment:** $0
- **Total Cost:** Lowest (no interest)
- **Best For:** Those with available funds
- **Pros:** No interest, own equipment immediately
- **Cons:** High upfront cost, opportunity cost

#### B. Solar Loan (Recommended Default)
- **Terms:** 5.99% APR, 25 years, $0 down
- **Monthly Payment:** Calculated with amortization
- **Total Interest:** Displayed transparently
- **Best For:** Solar + battery installations
- **Pros:** No down payment, tax credit capture option, long warranty match
- **Cons:** Interest charges, 25-year commitment

#### C. PACE Financing
- **Terms:** 6.5% APR, 20 years, attached to property tax bill
- **Monthly Payment:** Via property tax (tax-deductible)
- **Available:** 38 states (CA, FL, TX, NY, PA, etc.)
- **Best For:** Those wanting transferable financing
- **Pros:** Transferable to buyer, long-term, 100% financing
- **Cons:** 3.5% origination fee, lien on property

#### D. HELOC (Home Equity Line of Credit)
- **Terms:** 8.5% APR variable, revolving credit
- **Equity Required:** Up to 85% loan-to-value
- **Best For:** Those with significant home equity
- **Pros:** Flexible borrowing, may be tax-deductible
- **Cons:** Variable rate, requires equity, closing costs

#### E. FHA 203(k) Rehab Loan
- **Terms:** 6.5% APR, 30 years, 3.5% down
- **Purpose:** Purchase + improvements in single loan
- **Best For:** Home buyers planning upgrades
- **Pros:** Low down payment, government-backed
- **Cons:** Only for primary residence, property must meet FHA standards

### 4. Financial Analysis

**For Each Financing Option:**
- **Upfront Cost** - Down payment and fees
- **Monthly Payment** - Principal + interest
- **Monthly Energy Savings** - From upgrades
- **Net Monthly Cost** - Payment minus savings
- **Break-Even Timeline** - Years until cumulative savings equal total costs
- **25-Year Net Savings** - Lifetime financial impact
- **Eligibility Status** - Clear indicators if option unavailable

### 5. Interactive Visualizations

**Four Chart Types:**

1. **Monthly Payment vs. Savings**
   - Bar chart comparing payment to energy savings
   - Shows net monthly cost (positive or negative)
   - Color-coded: green for net savings, red for net cost

2. **Cumulative Cost Over Time**
   - Line chart showing 25-year trajectory
   - Compares all financing options
   - Accounts for energy savings over time
   - Shows where lines cross (break-even points)

3. **Incentive Breakdown**
   - Horizontal bar chart of all available rebates
   - Color-coded by type: federal (blue), state (green), utility (orange)
   - Shows combinable vs. mutually exclusive programs

4. **Break-Even Comparison**
   - Bar chart ranking options by years to break-even
   - Shorter bars = faster payback
   - Highlights best financial option

## 📊 Technical Implementation

### New Files Created

**Data Layer:**
- `src/data/financingPrograms.ts` (615 lines)
  - Complete database of federal, state, utility programs
  - Financing option definitions
  - National AMI lookup table
  - Helper functions for calculations

**Services:**
- `src/services/FinancingCalculator.ts` (587 lines)
  - Income qualification engine
  - Incentive stack calculator
  - Payment schedule generator
  - Scenario comparison engine
  - 25-year financial projections

**State Management:**
- `src/store/slices/financingSlice.ts` (143 lines)
  - Household information state
  - Selected financing option
  - Available programs
  - Calculated scenarios
  - UI state (expanded cards, etc.)

**Components:**
- `src/components/steps/Step3Financing.tsx` (677 lines)
  - 4-section layout
  - Income qualification form
  - Incentive program cards
  - Financing option cards with details
  - Comparison charts integration

**Visualizations:**
- `src/components/visualizations/FinancingComparison.tsx` (354 lines)
  - 4 Recharts-based visualizations
  - Responsive containers
  - Professional tooltips
  - Color-coded data series

### Files Modified

**Configuration:**
- `src/utils/constants.ts` - Updated STEPS to include FINANCING
- `src/store/store.ts` - Added financingReducer and localStorage persistence
- `src/store/slices/uiSlice.ts` - Updated Step type to 1-6
- `src/types/index.ts` - Added financing interfaces

**Components:**
- `src/components/Calculator.tsx` - Integrated Step3Financing, renumbered steps
- `src/components/steps/Step3Solar.tsx` → `Step4Solar.tsx` (renamed)
- `src/components/steps/Step4Battery.tsx` → `Step5Battery.tsx` (renamed)
- `src/components/steps/Step5Results.tsx` → `Step6Results.tsx` (renamed)

## 🎯 User Experience

### Progressive Disclosure

**Income Qualification (Optional):**
- Collapsed by default
- User can expand to unlock additional programs
- Clear value proposition: "Check if you qualify for up to $14,000 in additional rebates"
- No penalty for skipping - still see base programs

**Financing Options:**
- All options shown with clear eligibility
- Disabled/grayed out options show why they're unavailable
- Expandable detail sections for those who want more info
- Recommended option highlighted (solar loan for most users)

**Interactive Selection:**
- Click card to select financing method
- Visual feedback (border highlight, checkmark)
- Updates comparison charts in real-time
- Persists selection through wizard

### Visual Hierarchy

**Clear Sections:**
1. Income qualification (optional, top)
2. Available incentives (always visible)
3. Financing options (main content)
4. Comparison charts (bottom)

**Color Coding:**
- Federal programs: Blue
- State programs: Green
- Utility programs: Orange
- Selected financing: Primary green (#059669)
- Ineligible options: Gray with red warning

**Typography:**
- Large numbers for key metrics ($X/month, $X total)
- Clear labels and descriptions
- Hierarchical headings
- Tooltips for complex terms

## 💰 Financial Calculations

### Incentive Stacking Logic

**Combinable Programs:**
- IRA 25C + State + Utility = Stack all
- Solar ITC + SGIP (CA battery) = Stack both
- Federal + State + Utility = Maximum savings

**Mutually Exclusive:**
- HEEHRA vs. 25C (cannot claim both for same equipment)
- Some state programs exclude those receiving federal rebates
- System warns user about conflicts

**Example Calculation:**
```
Heat Pump Cost: $9,500
- IRA 25C (30%): -$2,850 (max $2,000 for heat pump)
- State Rebate: -$1,500
- Utility Rebate: -$500
- Total Incentives: -$4,000
- Net Cost: $5,500
```

### Payment Schedule Calculation

**Amortization Formula:**
```
Monthly Payment = P * [r(1+r)^n] / [(1+r)^n - 1]

Where:
P = Principal (net cost after rebates)
r = Monthly interest rate (APR/12)
n = Number of monthly payments
```

**Example:**
```
Principal: $5,500 (after rebates)
APR: 5.99%
Term: 300 months (25 years)
Monthly Payment: $37.67
Total Interest: $5,802
Total Paid: $11,302
```

### Break-Even Analysis

**Formula:**
```
Break-Even Year = Total Cost / Annual Savings

Where:
Total Cost = Equipment Cost + Interest - Incentives
Annual Savings = Energy cost reduction
```

**Example:**
```
Total Cost: $11,302 (with interest)
Incentives: -$4,000
Net Cost: $7,302
Annual Savings: $1,120
Break-Even: 6.5 years
```

### Lifetime Savings Projection

**25-Year Analysis:**
```
Total Payments: Monthly payment * 300
Energy Savings: $1,120/yr * 25 = $28,000
Total Interest: $5,802
Net Savings: $28,000 - ($5,500 + $5,802) = $16,698
```

## 🔍 State-Specific Logic

### ZIP Code to State Mapping

Currently using simplified logic:
- Extract state from user-entered ZIP code (planned)
- Default to user-selected state
- Cross-reference with program databases

### Program Availability

**State-Level:**
- PACE financing (38 states)
- State rebate programs (varies)
- Income limits (varies by county AMI)

**Utility-Level:**
- Depends on electric/gas provider
- Requires utility account verification
- Often pre-approval required

## 📈 Demo Data

### Pre-Populated Values

**Household Information:**
- Size: 3 people
- Income: $85,000/year
- AMI Percentage: 114%
- **Qualifies for:** Moderate-income programs

**Equipment Costs (from upgrades):**
- Heat Pump: $9,500
- Water Heater: $3,500
- Total: $13,000

**Expected Incentives:**
- Federal (IRA 25C): $3,900 (30% of equipment)
- State (varies): $1,500-$6,000
- Utility: $500-$1,000
- **Total Range:** $5,900-$11,400

**Financing Scenarios:**
- Cash: $7,100-$1,600 net
- Solar Loan: $75/month for 25 years
- PACE: $60/month via property tax
- HELOC: Variable rate, flexible
- FHA 203(k): Only if buying home

## 🚀 Next Steps

### Phase 1: Enhanced Data (Immediate)
- [ ] Integrate real ZIP-to-state mapping
- [ ] Add all 50 state programs
- [ ] Partner with DSIRE for live incentive data
- [ ] Add county-specific AMI lookups

### Phase 2: API Integration
- [ ] Connect to state energy office APIs
- [ ] Real-time utility program lookup
- [ ] Credit score checking (soft pull)
- [ ] Financing pre-qualification

### Phase 3: Advanced Features
- [ ] Compare multiple equipment scenarios
- [ ] Tax situation simulator (bracket optimization)
- [ ] Application assistance wizard
- [ ] Document upload for verification
- [ ] Direct apply links to lenders

### Phase 4: Contractor Integration
- [ ] Financing partner referrals
- [ ] Pre-approved contractor network
- [ ] Instant financing decisions
- [ ] Project coordination tools

## 📚 Resources & Links

### For Users
- [IRS Form 5695 Instructions](https://www.irs.gov/forms-pubs/about-form-5695)
- [DSIRE Incentive Database](https://www.dsireusa.org/)
- [DOE Home Energy Rebates](https://www.energy.gov/scep/home-energy-rebate-programs)
- [ENERGY STAR Rebate Finder](https://www.energystar.gov/rebate-finder)

### For Developers
- Federal program documentation in `financingPrograms.ts`
- State program templates ready for expansion
- Calculation engine fully documented
- Test scenarios in demo data

## 🎓 Educational Content

### Tooltips & Help Text

Throughout the financing step, users see:
- **What is AMI?** - Area Median Income explanation
- **What's the difference between a tax credit and rebate?**
- **Can I combine programs?** - Stacking rules
- **What's PACE financing?** - Property tax assessment explanation
- **Is the tax credit refundable?** - Non-refundable credit explanation

### Decision Guidance

**When to choose each option:**
- **Cash** - If you have funds and want to avoid interest
- **Solar Loan** - If adding solar/battery and want $0 down
- **PACE** - If you want transferable financing and plan to sell
- **HELOC** - If you have equity and want flexibility
- **FHA 203(k)** - If buying a home and planning upgrades

---

**The financing layer is now live at http://localhost:5175/**

Navigate to Step 3 after selecting equipment to explore all financing and incentive options! 🎉
