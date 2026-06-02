/**
 * Results Slice - Manages calculation results and analysis
 */

import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { CalculationResult } from '../../types';

interface ResultsState {
  currentResult: CalculationResult | null;
  savedResults: CalculationResult[];
  isCalculating: boolean;
  error: string | null;
}

const initialState: ResultsState = {
  currentResult: null,
  savedResults: [],
  isCalculating: false,
  error: null,
};

const resultsSlice = createSlice({
  name: 'results',
  initialState,
  reducers: {
    setCalculating: (state, action: PayloadAction<boolean>) => {
      state.isCalculating = action.payload;
      if (action.payload) {
        state.error = null;
      }
    },

    setResult: (state, action: PayloadAction<CalculationResult>) => {
      state.currentResult = action.payload;
      state.isCalculating = false;
      state.error = null;
    },

    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.isCalculating = false;
    },

    saveResult: (state) => {
      if (state.currentResult) {
        // Keep only last 10 results
        state.savedResults = [state.currentResult, ...state.savedResults].slice(0, 10);
      }
    },

    loadSavedResult: (state, action: PayloadAction<number>) => {
      const result = state.savedResults[action.payload];
      if (result) {
        state.currentResult = result;
      }
    },

    deleteSavedResult: (state, action: PayloadAction<number>) => {
      state.savedResults.splice(action.payload, 1);
    },

    clearResults: (state) => {
      state.currentResult = null;
      state.error = null;
    },

    resetResults: () => initialState,
  },
});

export const {
  setCalculating,
  setResult,
  setError,
  saveResult,
  loadSavedResult,
  deleteSavedResult,
  clearResults,
  resetResults,
} = resultsSlice.actions;

export default resultsSlice.reducer;
