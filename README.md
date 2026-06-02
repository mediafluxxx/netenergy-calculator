# NetEnergy Calculator - Production React Application

A comprehensive, educational energy calculator designed to help homeowners understand regenerative systems and make confident decisions about residential energy upgrades.

## 🚀 Quick Start

```bash
npm install
npm run dev      # Start development server (http://localhost:5173)
npm run build    # Build for production
npm run preview  # Preview production build
```

## 📋 Project Overview

This production application implements all recommendations from `CLARIFICATION-QUESTIONS.md` except #15 (custom tooling). Built with:

- **React 19** + **TypeScript 6** for type-safe UI development
- **Redux Toolkit** for predictable state management with time-travel debugging
- **Vite 8** for fast development and optimized production builds
- **Recharts** for interactive data visualizations
- **Modular Calculator Engine** supporting HVAC, water heating, solar, and battery calculations

## 🎯 5-Step User Journey

1. **Property Audit** - Property details, building envelope, existing equipment
2. **Equipment Selection** - Compare heat pumps, water heaters with specs and rebates
3. **Solar Design** - Size solar PV system with production estimates
4. **Battery Storage** - Add backup power and load-shifting capabilities
5. **Results & Analysis** - Comprehensive financial, energy, and environmental analysis

## 📁 Architecture

```
src/
├── components/        # React UI components
│   ├── common/       # Button, Input, Card, Modal, etc.
│   ├── layout/       # Header, Sidebar, Footer, Navigation
│   ├── steps/        # 5 wizard steps
│   └── visualizations/ # Charts with Recharts
├── services/         # Business logic
│   ├── calculators/  # HVACCalculator, SolarCalculator, etc.
│   ├── CalculatorEngine.ts
│   └── ValidationService.ts
├── store/            # Redux Toolkit
│   ├── slices/       # audit, upgrades, results, ui
│   └── store.ts      # Configuration + localStorage
├── data/             # Product databases, utility rates, rebates
├── types/            # TypeScript interfaces
├── utils/            # Formatting, constants, helpers
└── hooks/            # Custom React hooks
```

## 🔧 Key Features

**Calculator Engine:**
- Modular architecture with specialized calculators
- Heating/cooling load calculations with climate zones
- Water heater efficiency comparisons
- Solar PV production with degradation modeling
- Battery storage with TOU arbitrage and self-consumption
- 25-year NPV and ROI analysis

**State Management:**
- Redux Toolkit with 4 slices (audit, upgrades, results, ui)
- Automatic localStorage persistence
- Time-travel debugging in dev mode

**Validation:**
- Real-time inline validation with errors/warnings
- Building envelope feasibility checks
- Solar system sizing against roof area
- Equipment age and efficiency warnings

**Visualization:**
- Before/After cost comparison bar charts
- 25-year payback timeline with break-even marker
- Environmental impact (CO₂, trees, miles equivalent)
- Real-time updates as selections change

## 📊 Data

**Product Database:**
- 4 heat pump models (Mitsubishi, Carrier, Daikin)
- 3 water heaters (Rheem, A.O. Smith)
- 4 solar panels (Trina, Canadian Solar, REC, SunPower)
- 3 batteries (Tesla Powerwall 3, LG Chem, Enphase)

**Utility Rates:** 20+ states with electric/gas rates and TOU pricing

**Rebates:** Federal IRA 2022 credits, HEEHRA programs, state examples

## 🚀 Next Steps

### Phase 1: Testing
```bash
# Add to package.json
"test": "vitest",
"test:coverage": "vitest --coverage"
```

### Phase 2: Backend Integration
- REST API for data persistence
- User authentication (Firebase/Auth0)
- CRM integration (HubSpot, Salesforce)

### Phase 3: External APIs
- ZIP code rebate lookup (DSIRE API)
- Real-time utility rates (OpenEI)
- Solar irradiance (NREL PVWatts)

### Phase 4: Production
- Error boundaries
- Offline support (Service Workers)
- Performance optimization (code splitting)
- WCAG 2.1 AA accessibility audit

## 📚 Technical Details

**TypeScript:** All types in `src/types/index.ts` with strict mode enabled

**State Access:**
```typescript
const property = useSelector(state => state.audit.property);
const dispatch = useDispatch();
dispatch(setProperty({ squareFootage: 2500 }));
```

**Calculator Usage:**
```typescript
const { calculate, currentResult } = useCalculator();
await calculate(); // Triggers full analysis
```

**Formatting:**
```typescript
import { formatCurrency, formatKwh } from './utils/formatting';
formatCurrency(15000); // "$15,000"
formatKwh(12500);      // "12,500 kWh"
```

## 🎨 Design

Clean, professional UI with responsive breakpoints:
- Primary: Green #059669 (savings/upgrades)
- Danger: Red #DC2626 (current costs)
- Info: Blue #2563EB (information)
- Solar: Yellow #CA8A04 (renewable energy)

Components: Button, Input, Select, Card, Modal, Alert, Tooltip, Spinner

## 📄 License

Prototype for demonstration. Review calculations with energy professionals before production deployment.

---

**Built with React + TypeScript + Redux + Recharts + Vite**
