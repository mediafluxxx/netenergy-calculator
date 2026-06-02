/**
 * Upgrades Slice - Manages selected equipment upgrades
 */

import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { EquipmentUpgrade, Equipment } from '../../types';

interface UpgradesState {
  selectedUpgrades: EquipmentUpgrade[];
  selectedEquipment: Record<string, Equipment>; // equipmentId -> Equipment
  comparisonMode: boolean;
  compareItems: string[]; // Array of equipment IDs to compare
}

const initialState: UpgradesState = {
  selectedUpgrades: [
    {
      id: 'upgrade-heating-1',
      equipmentId: 'mitsubishi-hyper-heat-h2i',
      category: 'Heating',
      action: 'replace',
      priority: 1,
      notes: 'Replace aging gas furnace with efficient heat pump',
    },
    {
      id: 'upgrade-water-1',
      equipmentId: 'rheem-proterra-xe65',
      category: 'Water Heating',
      action: 'replace',
      priority: 2,
      notes: 'Upgrade to heat pump water heater for maximum efficiency',
    },
  ],
  selectedEquipment: {},
  comparisonMode: false,
  compareItems: [],
};

const upgradesSlice = createSlice({
  name: 'upgrades',
  initialState,
  reducers: {
    addUpgrade: (state, action: PayloadAction<EquipmentUpgrade>) => {
      // Remove any existing upgrade for the same category
      state.selectedUpgrades = state.selectedUpgrades.filter(
        u => u.category !== action.payload.category
      );
      state.selectedUpgrades.push(action.payload);
    },

    removeUpgrade: (state, action: PayloadAction<string>) => {
      state.selectedUpgrades = state.selectedUpgrades.filter(
        u => u.id !== action.payload
      );
    },

    updateUpgrade: (state, action: PayloadAction<EquipmentUpgrade>) => {
      const index = state.selectedUpgrades.findIndex(u => u.id === action.payload.id);
      if (index !== -1) {
        state.selectedUpgrades[index] = action.payload;
      }
    },

    setSelectedEquipment: (state, action: PayloadAction<{ id: string; equipment: Equipment }>) => {
      state.selectedEquipment[action.payload.id] = action.payload.equipment;
    },

    toggleComparisonMode: (state) => {
      state.comparisonMode = !state.comparisonMode;
      if (!state.comparisonMode) {
        state.compareItems = [];
      }
    },

    addToComparison: (state, action: PayloadAction<string>) => {
      if (!state.compareItems.includes(action.payload) && state.compareItems.length < 4) {
        state.compareItems.push(action.payload);
      }
    },

    removeFromComparison: (state, action: PayloadAction<string>) => {
      state.compareItems = state.compareItems.filter(id => id !== action.payload);
    },

    clearComparison: (state) => {
      state.compareItems = [];
    },

    resetUpgrades: () => initialState,
  },
});

export const {
  addUpgrade,
  removeUpgrade,
  updateUpgrade,
  setSelectedEquipment,
  toggleComparisonMode,
  addToComparison,
  removeFromComparison,
  clearComparison,
  resetUpgrades,
} = upgradesSlice.actions;

export default upgradesSlice.reducer;
