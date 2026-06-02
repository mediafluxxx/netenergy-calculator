/**
 * Financing Slice - Manages financing and incentive state
 */

import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { FinancingScenario, IncentiveStack } from '../../types';
import type { IncentiveProgram } from '../../data/financingPrograms';

interface FinancingState {
  // Household information
  householdSize: number | null;
  householdIncome: number | null;
  incomeQualified: boolean;
  percentOfAMI: number | null;

  // Selected financing option
  selectedFinancingType: FinancingScenario['type'] | null;

  // Available programs and scenarios
  availableIncentives: IncentiveProgram[];
  qualifiedAdditionalPrograms: IncentiveProgram[];
  incentiveStack: IncentiveStack | null;
  financingScenarios: FinancingScenario[];

  // Comparison results
  comparisonData: {
    totalProjectCost: number;
    annualSavings: number;
    state: string;
  } | null;

  // UI state
  showIncomeQualification: boolean;
  expandedScenario: string | null; // ID of expanded scenario card
}

// Pre-populated demo data
const initialState: FinancingState = {
  householdSize: 3,
  householdIncome: 85000,
  incomeQualified: false,
  percentOfAMI: null,

  selectedFinancingType: 'solar-loan',

  availableIncentives: [],
  qualifiedAdditionalPrograms: [],
  incentiveStack: null,
  financingScenarios: [],

  comparisonData: null,

  showIncomeQualification: false,
  expandedScenario: null,
};

const financingSlice = createSlice({
  name: 'financing',
  initialState,
  reducers: {
    setHouseholdSize: (state, action: PayloadAction<number>) => {
      state.householdSize = action.payload;
    },

    setHouseholdIncome: (state, action: PayloadAction<number>) => {
      state.householdIncome = action.payload;
    },

    setIncomeQualification: (
      state,
      action: PayloadAction<{
        qualified: boolean;
        percentOfAMI: number;
        additionalPrograms: IncentiveProgram[];
      }>
    ) => {
      state.incomeQualified = action.payload.qualified;
      state.percentOfAMI = action.payload.percentOfAMI;
      state.qualifiedAdditionalPrograms = action.payload.additionalPrograms;
    },

    setSelectedFinancingType: (
      state,
      action: PayloadAction<FinancingScenario['type']>
    ) => {
      state.selectedFinancingType = action.payload;
    },

    setAvailableIncentives: (state, action: PayloadAction<IncentiveProgram[]>) => {
      state.availableIncentives = action.payload;
    },

    setIncentiveStack: (state, action: PayloadAction<IncentiveStack>) => {
      state.incentiveStack = action.payload;
    },

    setFinancingScenarios: (state, action: PayloadAction<FinancingScenario[]>) => {
      state.financingScenarios = action.payload;
    },

    setComparisonData: (
      state,
      action: PayloadAction<{
        totalProjectCost: number;
        annualSavings: number;
        state: string;
      }>
    ) => {
      state.comparisonData = action.payload;
    },

    toggleShowIncomeQualification: (state) => {
      state.showIncomeQualification = !state.showIncomeQualification;
    },

    setShowIncomeQualification: (state, action: PayloadAction<boolean>) => {
      state.showIncomeQualification = action.payload;
    },

    setExpandedScenario: (state, action: PayloadAction<string | null>) => {
      state.expandedScenario = action.payload;
    },

    toggleScenario: (state, action: PayloadAction<string>) => {
      if (state.expandedScenario === action.payload) {
        state.expandedScenario = null;
      } else {
        state.expandedScenario = action.payload;
      }
    },

    resetFinancing: () => initialState,
  },
});

export const {
  setHouseholdSize,
  setHouseholdIncome,
  setIncomeQualification,
  setSelectedFinancingType,
  setAvailableIncentives,
  setIncentiveStack,
  setFinancingScenarios,
  setComparisonData,
  toggleShowIncomeQualification,
  setShowIncomeQualification,
  setExpandedScenario,
  toggleScenario,
  resetFinancing,
} = financingSlice.actions;

export default financingSlice.reducer;
