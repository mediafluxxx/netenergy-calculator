# NetEnergy Calculator - Demo Walkthrough

The application is now pre-populated with realistic default values so you can immediately walk through the entire wizard without filling in forms.

## 🚀 Access the Application

**URL:** http://localhost:5175/

## 📋 Pre-Populated Demo Data

### Step 1: Property Audit ✓ (Already Completed)

**Property Details:**
- Type: 3 Bedroom, 2 Bath
- Square Footage: 2,000 sq ft
- Stories: 2
- Year Built: 1995
- ZIP Code: 94102 (San Francisco, CA)
- Occupants: 3 people
- Climate Zone: 3 (Warm-Humid)

**Building Envelope:**
- Attic Insulation: R-30
- Wall Insulation: R-13
- Basement Insulation: R-11
- Windows: Double-pane, U-Factor 0.30, 15 windows
- Air Leakage: 7 ACH50 (average)

**Existing Equipment:**
- **Heating:** Gas furnace, 12 years old, 80% AFUE, $1,200/year
- **Cooling:** Central AC, 10 years old, 13 SEER, $600/year
- **Water Heating:** 50-gal electric tank, 9 years old, 0.90 EF, $650/year

**Utility Rates:**
- Electric: $0.28/kWh (California rates)
- Gas: $1.80/therm
- Fixed Monthly Charge: $20
- Solar Feed-in Rate: $0.04/kWh

### Step 2: Equipment Selection ✓ (Pre-Selected)

**Pre-Selected Upgrades:**

1. **Heat Pump (Heating System)** ✓
   - Model: Mitsubishi Hyper-Heat H2i
   - Capacity: 18,000 BTU heating/cooling
   - Efficiency: COP 3.2, 20 SEER, 12.0 HSPF
   - Cost: $9,500 installed
   - Rebates: $4,000 (Federal $2,000 + State $1,500 + Utility $500)
   - Annual Operating Cost: $560
   - **Savings: $640/year** vs gas furnace
   - Works to -15°F, perfect for cold climates

2. **Heat Pump Water Heater** ✓
   - Model: Rheem ProTerra XE65
   - Capacity: 65 gallons
   - Efficiency: 3.75 UEF
   - Cost: $3,500 installed
   - Rebates: $2,750 (Federal $2,000 + State $750)
   - Annual Operating Cost: $170
   - **Savings: $480/year** vs electric tank
   - ENERGY STAR certified

### Step 3: Solar Design (Optional)

**You can configure:**
- System size (recommended: 6-8 kW for this home)
- Roof area available
- Panel count

**Estimated Production (for 7 kW system):**
- Annual Production: ~9,800 kWh/year
- 30% Federal Tax Credit: $6,300 credit
- Annual Value: $2,744 (@$0.28/kWh)
- Simple Payback: ~6-7 years

### Step 4: Battery Storage (Optional)

**Three Options:**
1. **Essential Backup** - 10 kWh, 8 hours backup, $9,500
2. **Whole Home** - 13.5 kWh, 12 hours backup, $11,500 (Recommended)
3. **Extended Storage** - 27 kWh, 24 hours backup, $18,500

**Benefits with Solar:**
- Increases self-consumption from 30% to 80%
- Time-of-use optimization
- Backup power during outages

### Step 5: Results & Analysis

**You'll see:**
- Total annual savings
- 25-year cumulative savings
- Payback period
- Break-even year
- Net investment after rebates
- Environmental impact (CO₂ reduction, trees equivalent)
- Interactive charts and visualizations

## 🎯 Quick Walkthrough Steps

1. **Open http://localhost:5175/** in your browser

2. **Step 1 (Property Audit)** - Already filled!
   - Review the pre-populated data
   - Click "Next Step" to proceed

3. **Step 2 (Equipment Selection)** - Two upgrades pre-selected!
   - See the Mitsubishi heat pump already selected
   - See the Rheem water heater already selected
   - Browse other options if you want
   - Click "Next Step"

4. **Step 3 (Solar Design)** - Optional
   - Enter a system size (try 7 kW)
   - Or click "Skip Solar" to proceed without solar

5. **Step 4 (Battery Storage)** - Optional
   - Select a battery option or skip
   - Click "Skip Battery" or "Next Step"

6. **Step 5 (Results)** - See the analysis!
   - View savings calculations
   - Interactive payback chart
   - Environmental impact
   - Download or share results

## 💡 Key Features to Demo

### Real-Time Validation
- Try changing square footage to 100 - see warning
- Try changing year built to 1850 - see error
- All validation happens instantly

### Sidebar Preview
- Left sidebar shows live savings preview
- Updates as you select equipment
- Shows selected upgrades count
- Displays estimated annual savings

### Interactive Charts
- Hover over bars in savings chart for details
- Payback chart shows break-even point
- Environmental impact with visual equivalents

### Navigation
- Progress bar at top shows completion
- Can jump to any completed step
- Back button available on all steps
- Forward blocked if validation fails

## 🔧 Modifying Demo Data

To change the default values, edit these files:

**Property/Equipment Data:**
```
src/store/slices/auditSlice.ts
- Lines 23-84: initialState object
```

**Pre-Selected Upgrades:**
```
src/store/slices/upgradesSlice.ts
- Lines 16-38: initialState.selectedUpgrades array
```

## 🎨 What to Look For

### Design System
- Green (#059669) for savings/upgrades
- Red (#DC2626) for current costs
- Clean, professional typography
- Responsive layout (try resizing browser)
- Smooth transitions and hover states

### User Experience
- Clear visual hierarchy
- Helpful tooltips on complex fields
- Inline validation messages
- Loading states during calculations
- Collapsible sidebar for more space

### Technical Features
- TypeScript type safety
- Redux DevTools integration (if installed)
- Hot Module Reload (edit files, see changes instantly)
- localStorage persistence (refresh page, data persists)

## 📊 Expected Results (with pre-selected upgrades)

**Without Solar/Battery:**
- Annual Savings: ~$1,120/year
- Total Investment: $13,000
- After Rebates: ~$6,250
- Simple Payback: ~5.6 years
- 25-Year Savings: ~$28,000
- CO₂ Reduction: ~6,500 lbs/year

**With 7kW Solar:**
- Annual Savings: ~$3,864/year
- Simple Payback: ~7-8 years
- 25-Year Savings: ~$96,600

**With Solar + 13.5kWh Battery:**
- Annual Savings: ~$4,400/year
- Maximum self-consumption
- Backup power included

## 🐛 Troubleshooting

**If the page doesn't load:**
1. Check the console for errors: F12 > Console tab
2. Verify server is running: http://localhost:5175/
3. Clear browser cache and localStorage
4. Restart dev server: `Ctrl+C` then `npm run dev`

**If data doesn't persist:**
- Check browser localStorage: F12 > Application > Local Storage
- Key: `netenergy-calculator-state`

**If calculations seem wrong:**
- Check Redux DevTools (if installed)
- Review calculator logic in `src/services/`
- Open browser console for calculation logs

## 🚀 Next Steps After Demo

1. **Customize Product Database** - Add more equipment options
2. **Add Unit Tests** - Test calculator accuracy
3. **Connect Backend API** - For data persistence
4. **Add External APIs** - NREL, DSIRE, OpenEI
5. **Production Deployment** - Vercel, Netlify, AWS

---

**Enjoy exploring the NetEnergy Calculator!** 🌱⚡🏠
