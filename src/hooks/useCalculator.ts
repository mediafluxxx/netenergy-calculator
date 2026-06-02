/**
 * Custom hook for calculator operations
 */

import { useDispatch, useSelector } from 'react-redux';
import { useMemo, useCallback } from 'react';
import { CalculatorEngine } from '../services/CalculatorEngine';
import { setCalculating, setResult, setError } from '../store/slices/resultsSlice';
import type { RootState } from '../store/store';
import type { CalculationInputs } from '../types';

export const useCalculator = () => {
  const dispatch = useDispatch();

  const audit = useSelector((state: RootState) => state.audit);
  const upgrades = useSelector((state: RootState) => state.upgrades);
  const results = useSelector((state: RootState) => state.results);

  // Create calculator engine instance
  const calculator = useMemo(
    () => new CalculatorEngine(audit.utilityRates),
    [audit.utilityRates]
  );

  // Prepare calculation inputs
  const prepareInputs = useCallback((): CalculationInputs => {
    return {
      property: audit.property as any, // Type assertion for partial -> full
      envelope: audit.envelope as any,
      existing: audit.existing as any,
      utilityRates: audit.utilityRates,
      upgrades: upgrades.selectedUpgrades,
    };
  }, [audit, upgrades]);

  // Run calculation
  const calculate = useCallback(async () => {
    dispatch(setCalculating(true));

    try {
      const inputs = prepareInputs();
      const result = calculator.calculate(inputs);
      dispatch(setResult(result));
      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Calculation failed';
      dispatch(setError(errorMessage));
      throw error;
    }
  }, [dispatch, prepareInputs, calculator]);

  // Calculate single system
  const calculateSystem = useCallback(
    async (system: 'hvac' | 'water' | 'solar' | 'battery', currentSystem: any, upgradeSystem?: any) => {
      try {
        const inputs = prepareInputs();
        return calculator.calculateSystem(system, currentSystem, upgradeSystem, { property: inputs.property });
      } catch (error) {
        console.error('System calculation failed:', error);
        throw error;
      }
    },
    [calculator, prepareInputs]
  );

  return {
    calculate,
    calculateSystem,
    isCalculating: results.isCalculating,
    currentResult: results.currentResult,
    error: results.error,
  };
};
