/**
 * Redux Store Configuration
 */

import { configureStore } from '@reduxjs/toolkit';
import auditReducer from './slices/auditSlice';
import upgradesReducer from './slices/upgradesSlice';
import financingReducer from './slices/financingSlice';
import resultsReducer from './slices/resultsSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    audit: auditReducer,
    upgrades: upgradesReducer,
    financing: financingReducer,
    results: resultsReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these paths in the state for serialization checks
        ignoredPaths: ['results.currentResult.timestamp'],
        ignoredActions: ['results/setResult'],
      },
    }),
});

// Infer types from the store
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// LocalStorage persistence
export const saveToLocalStorage = (state: RootState) => {
  try {
    const serializedState = JSON.stringify({
      audit: state.audit,
      upgrades: state.upgrades,
      financing: state.financing,
      results: {
        currentResult: state.results.currentResult,
        savedResults: state.results.savedResults,
      },
    });
    localStorage.setItem('netenergy-calculator-state', serializedState);
  } catch (err) {
    console.error('Failed to save state to localStorage:', err);
  }
};

export const loadFromLocalStorage = (): Partial<RootState> | undefined => {
  try {
    const serializedState = localStorage.getItem('netenergy-calculator-state');
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.error('Failed to load state from localStorage:', err);
    return undefined;
  }
};

// Subscribe to store changes and save to localStorage
store.subscribe(() => {
  saveToLocalStorage(store.getState());
});
