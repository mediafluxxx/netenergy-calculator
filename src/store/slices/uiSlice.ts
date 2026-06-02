/**
 * UI Slice - Manages UI state and navigation
 */

import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

type Step = 1 | 2 | 3 | 4 | 5;

interface UIState {
  currentStep: Step;
  completedSteps: Step[];
  sidebarOpen: boolean;
  modalOpen: string | null; // null or modal identifier
  isDirty: boolean;
  lastSaved: string | null;
}

const initialState: UIState = {
  currentStep: 1,
  completedSteps: [],
  sidebarOpen: true,
  modalOpen: null,
  isDirty: false,
  lastSaved: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setCurrentStep: (state, action: PayloadAction<Step>) => {
      state.currentStep = action.payload;
    },

    nextStep: (state) => {
      if (state.currentStep < 5) {
        if (!state.completedSteps.includes(state.currentStep)) {
          state.completedSteps.push(state.currentStep);
        }
        state.currentStep = (state.currentStep + 1) as Step;
      }
    },

    previousStep: (state) => {
      if (state.currentStep > 1) {
        state.currentStep = (state.currentStep - 1) as Step;
      }
    },

    completeStep: (state, action: PayloadAction<Step>) => {
      if (!state.completedSteps.includes(action.payload)) {
        state.completedSteps.push(action.payload);
      }
    },

    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },

    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },

    openModal: (state, action: PayloadAction<string>) => {
      state.modalOpen = action.payload;
    },

    closeModal: (state) => {
      state.modalOpen = null;
    },

    setDirty: (state, action: PayloadAction<boolean>) => {
      state.isDirty = action.payload;
      if (action.payload === false) {
        state.lastSaved = new Date().toISOString();
      }
    },

    resetUI: () => initialState,
  },
});

export const {
  setCurrentStep,
  nextStep,
  previousStep,
  completeStep,
  toggleSidebar,
  setSidebarOpen,
  openModal,
  closeModal,
  setDirty,
  resetUI,
} = uiSlice.actions;

export default uiSlice.reducer;
