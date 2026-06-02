/**
 * Audit Slice - Manages property audit and existing equipment state
 */

import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type {
  PropertyDetails,
  BuildingEnvelope,
  ExistingEquipment,
  UtilityRates,
  StepStatus,
} from '../../types';

interface AuditState {
  property: Partial<PropertyDetails>;
  envelope: Partial<BuildingEnvelope>;
  existing: Partial<ExistingEquipment>;
  utilityRates: UtilityRates;
  stepStatus: StepStatus;
}

const initialState: AuditState = {
  property: {
    type: '3br',
    squareFootage: 2000,
    stories: 2,
    yearBuilt: 1995,
    zipCode: '94102', // San Francisco
    occupants: 3,
    climateZone: '3', // Warm climate
  },
  envelope: {
    insulationRValue: {
      attic: 30,
      walls: 13,
      basement: 11,
    },
    windows: {
      type: 'double-pane',
      uFactor: 0.30,
      solarHeatGainCoefficient: 0.30,
      count: 15,
    },
    airLeakage: {
      ach50: 7,
      estimatedLevel: 'average',
    },
  },
  existing: {
    heating: {
      type: 'gas-furnace',
      age: 12,
      efficiency: 80,
      annualCost: 1200,
    },
    cooling: {
      type: 'central-ac',
      age: 10,
      seer: 13,
      annualCost: 600,
    },
    waterHeating: {
      type: 'electric-tank',
      size: 50,
      age: 9,
      efficiency: 0.90,
      annualCost: 650,
    },
    appliances: [],
  },
  utilityRates: {
    electricRate: 0.28, // California rates
    gasRate: 1.80,
    fixedMonthlyCharge: 20,
    solarFeedInRate: 0.04,
  },
  stepStatus: {
    completed: true, // Mark as completed so user can proceed
    valid: true,
    errors: [],
    warnings: [],
  },
};

const auditSlice = createSlice({
  name: 'audit',
  initialState,
  reducers: {
    setProperty: (state, action: PayloadAction<Partial<PropertyDetails>>) => {
      state.property = { ...state.property, ...action.payload };
    },

    setEnvelope: (state, action: PayloadAction<Partial<BuildingEnvelope>>) => {
      state.envelope = { ...state.envelope, ...action.payload };
    },

    setExisting: (state, action: PayloadAction<Partial<ExistingEquipment>>) => {
      state.existing = { ...state.existing, ...action.payload };
    },

    setUtilityRates: (state, action: PayloadAction<Partial<UtilityRates>>) => {
      state.utilityRates = { ...state.utilityRates, ...action.payload };
    },

    setStepStatus: (state, action: PayloadAction<Partial<StepStatus>>) => {
      state.stepStatus = { ...state.stepStatus, ...action.payload };
    },

    resetAudit: () => {
      return initialState;
    },

    // Load audit from localStorage
    loadAudit: (_state, action: PayloadAction<AuditState>) => {
      return action.payload;
    },
  },
});

export const {
  setProperty,
  setEnvelope,
  setExisting,
  setUtilityRates,
  setStepStatus,
  resetAudit,
  loadAudit,
} = auditSlice.actions;

export default auditSlice.reducer;
