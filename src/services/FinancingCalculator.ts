/**
 * Financing Calculator Service
 * Calculate incentives, financing scenarios, and payment schedules
 */

import type {
  FinancingScenario,
  IncentiveStack,
  PaymentSchedule,
  EquipmentUpgrade,
} from '../types';
import {
  federalIncentives,
  stateIncentives,
  financingOptions,
  nationalAMI,
  getAvailableIncentives as getIncentivesFromDb,
  calculateMonthlyPayment,
  type IncentiveProgram,
  type FinancingOption,
} from '../data/financingPrograms';

export class FinancingCalculator {
  /**
   * Check if household qualifies for income-restricted programs
   */
  static checkIncomeQualification(
    householdIncome: number,
    householdSize: number,
    state: string
  ): {
    qualified: boolean;
    percentOfAMI: number;
    additionalPrograms: IncentiveProgram[];
  } {
    const ami = nationalAMI[householdSize] || nationalAMI[4];
    const percentOfAMI = (householdIncome / ami) * 100;

    // Check for income-qualified programs
    const additionalPrograms: IncentiveProgram[] = [];

    // Check federal income-qualified programs
    Object.values(federalIncentives).forEach((program) => {
      if (program.incomeQualified && percentOfAMI <= 150) {
        additionalPrograms.push(program);
      }
    });

    // Check state programs
    const statePrograms = stateIncentives[state] || [];
    statePrograms.forEach((program) => {
      if (program.incomeQualified && percentOfAMI <= 150) {
        additionalPrograms.push(program);
      }
    });

    return {
      qualified: percentOfAMI <= 150,
      percentOfAMI,
      additionalPrograms,
    };
  }

  /**
   * Calculate incentive stack for equipment
   */
  static calculateIncentiveStack(
    equipmentUpgrades: EquipmentUpgrade[],
    equipmentDatabase: Record<string, any>,
    state: string,
    householdIncome?: number,
    householdSize?: number
  ): IncentiveStack {
    const programs: IncentiveStack['programs'] = [];
    let totalAmount = 0;
    const applicationDeadlines: string[] = [];
    const notes: string[] = [];

    // Get total equipment cost
    const totalEquipmentCost = equipmentUpgrades.reduce((sum, upgrade) => {
      const equipment = equipmentDatabase[upgrade.equipmentId];
      return sum + (equipment?.installation?.totalCost || 0);
    }, 0);

    // Check income qualification
    const incomeQualified =
      householdIncome && householdSize
        ? this.checkIncomeQualification(householdIncome, householdSize, state)
        : null;

    // Collect all available programs
    const availablePrograms: IncentiveProgram[] = [];

    equipmentUpgrades.forEach((upgrade) => {
      const equipment = equipmentDatabase[upgrade.equipmentId];
      if (!equipment) return;

      const equipmentType = equipment.category;
      const programs = getIncentivesFromDb(
        state,
        equipmentType,
        householdIncome,
        householdSize
      );

      programs.forEach((program) => {
        // Avoid duplicates
        if (!availablePrograms.find((p) => p.id === program.id)) {
          availablePrograms.push(program);
        }
      });
    });

    // Calculate incentive amounts
    availablePrograms.forEach((program) => {
      let amount = 0;
      const equipmentCost = totalEquipmentCost;

      // Check if qualified for income-restricted programs
      const qualified = program.incomeQualified
        ? incomeQualified?.qualified || false
        : true;

      if (!qualified) return;

      // Calculate amount
      if (program.percentageBased) {
        amount = equipmentCost * (program.percentageBased / 100);
        if (program.maxAmount) {
          amount = Math.min(amount, program.maxAmount);
        }
      } else if (program.maxAmount) {
        amount = program.maxAmount;
      }

      if (amount > 0) {
        programs.push({
          id: program.id,
          name: program.name,
          type: program.type,
          amount,
          percentage: program.percentageBased,
          equipmentCost,
          isCombinable: program.combinable,
          requiresIncomeQualification: program.incomeQualified,
          qualified,
        });

        // Check for mutually exclusive programs (HEEHRA vs 25C)
        if (program.id === 'heehra-rebates') {
          notes.push(
            'HEEHRA rebates cannot be combined with IRA 25C for the same equipment'
          );
        }

        totalAmount += amount;

        if (program.expirationDate) {
          applicationDeadlines.push(
            `${program.name}: ${program.expirationDate}`
          );
        }
      }
    });

    // Calculate effective discount percentage
    const effectiveDiscount = (totalAmount / totalEquipmentCost) * 100;

    return {
      programs,
      totalAmount,
      effectiveDiscount,
      applicationDeadlines,
      notes,
    };
  }

  /**
   * Generate payment schedule for a loan
   */
  static generatePaymentSchedule(
    principal: number,
    annualRate: number,
    termMonths: number
  ): PaymentSchedule[] {
    const schedule: PaymentSchedule[] = [];
    const monthlyRate = annualRate / 100 / 12;
    const monthlyPayment = calculateMonthlyPayment(principal, annualRate, termMonths);

    let remainingBalance = principal;
    let cumulativeInterest = 0;
    let cumulativePayments = 0;

    for (let month = 1; month <= termMonths; month++) {
      const interest = remainingBalance * monthlyRate;
      const principalPayment = monthlyPayment - interest;

      remainingBalance -= principalPayment;
      cumulativeInterest += interest;
      cumulativePayments += monthlyPayment;

      // Prevent negative balance due to rounding
      if (remainingBalance < 0.01) {
        remainingBalance = 0;
      }

      schedule.push({
        month,
        principal: principalPayment,
        interest,
        totalPayment: monthlyPayment,
        remainingBalance,
        cumulativeInterest,
        cumulativePayments,
      });
    }

    return schedule;
  }

  /**
   * Calculate cash purchase scenario
   */
  static calculateCashScenario(
    totalCost: number,
    incentives: IncentiveStack,
    annualSavings: number
  ): FinancingScenario {
    const upfrontRebates = incentives.programs
      .filter((p) => p.type === 'rebate')
      .reduce((sum, p) => sum + p.amount, 0);

    const taxCredits = incentives.programs
      .filter((p) => p.type === 'tax-credit')
      .reduce((sum, p) => sum + p.amount, 0);

    const netUpfrontCost = totalCost - upfrontRebates;
    const effectiveCost = totalCost - incentives.totalAmount;

    // Break-even calculation: months until savings = effective cost
    const breakEvenMonth = Math.ceil((effectiveCost / annualSavings) * 12);

    // 25-year net savings
    const year25NetSavings = annualSavings * 25 - effectiveCost;

    return {
      id: 'cash',
      name: 'Cash Purchase',
      type: 'cash',
      description: 'Pay the full amount upfront and claim incentives',
      upfrontCost: totalCost,
      downPayment: totalCost,
      netUpfrontCost,
      totalInterestPaid: 0,
      totalPaid: totalCost,
      fees: { total: 0 },
      monthlySavings: annualSavings / 12,
      netMonthlyCost: -(annualSavings / 12), // Negative = saving money
      annualSavings,
      breakEvenMonth,
      year25NetSavings,
      incentives,
      pros: [
        'No interest payments',
        'Lowest total cost',
        'Immediate ownership',
        `${taxCredits > 0 ? `$${Math.round(taxCredits).toLocaleString()} in tax credits` : ''}`,
        `${upfrontRebates > 0 ? `$${Math.round(upfrontRebates).toLocaleString()} in instant rebates` : ''}`,
      ].filter(Boolean),
      cons: [
        `$${Math.round(netUpfrontCost).toLocaleString()} upfront payment required`,
        'Large initial cash outlay',
        'Tax credits require tax liability',
      ],
      eligible: true,
      eligibilityNotes: [],
      taxDeductible: false,
      transferableToNextOwner: true,
      prepaymentPenalty: false,
    };
  }

  /**
   * Calculate solar loan scenario
   */
  static calculateSolarLoanScenario(
    totalCost: number,
    incentives: IncentiveStack,
    annualSavings: number,
    state: string
  ): FinancingScenario | null {
    const loanOption = financingOptions.find((opt) => opt.id === 'solar-loan');
    if (!loanOption) return null;

    // Check if available in state
    if (
      !loanOption.states.includes(state) &&
      !loanOption.states.includes('All 50 states')
    ) {
      return null;
    }

    const upfrontRebates = incentives.programs
      .filter((p) => p.type === 'rebate')
      .reduce((sum, p) => sum + p.amount, 0);

    const loanAmount = totalCost - upfrontRebates;
    const monthlyPayment = calculateMonthlyPayment(
      loanAmount,
      loanOption.interestRate,
      loanOption.term
    );

    const totalInterestPaid = monthlyPayment * loanOption.term - loanAmount;
    const totalPaid = loanAmount + totalInterestPaid;
    const netMonthlyCost = monthlyPayment - annualSavings / 12;

    // Break-even: when cumulative savings = total costs
    const effectiveCost = totalPaid - incentives.totalAmount;
    const breakEvenMonth = Math.ceil((effectiveCost / annualSavings) * 12);

    const year25NetSavings = annualSavings * 25 - effectiveCost;

    return {
      id: 'solar-loan',
      name: 'Solar Loan (0% Down)',
      type: 'loan',
      description: '25-year term specifically designed for solar installations',
      upfrontCost: totalCost,
      downPayment: 0,
      netUpfrontCost: 0,
      loanAmount,
      interestRate: loanOption.interestRate,
      termMonths: loanOption.term,
      monthlyPayment,
      totalInterestPaid,
      totalPaid,
      fees: { total: 0 },
      monthlySavings: annualSavings / 12,
      netMonthlyCost,
      annualSavings,
      breakEvenMonth,
      year25NetSavings,
      incentives,
      paymentSchedule: this.generatePaymentSchedule(
        loanAmount,
        loanOption.interestRate,
        loanOption.term
      ),
      pros: [
        'No down payment required',
        'No origination fees',
        'Long 25-year term = lower monthly payment',
        'No prepayment penalty',
        'Matches solar panel warranty period',
        `Monthly payment: $${Math.round(monthlyPayment).toLocaleString()}`,
      ],
      cons: [
        `$${Math.round(totalInterestPaid).toLocaleString()} in total interest`,
        'Requires credit score 650+',
        `Net monthly cost: $${Math.round(netMonthlyCost).toLocaleString()}`,
        'Must maintain homeowner insurance',
      ],
      eligible: true,
      eligibilityNotes: [
        'Credit score 650 or higher required',
        'Must be homeowner',
        'Sufficient income verification needed',
      ],
      taxDeductible: false,
      transferableToNextOwner: false,
      prepaymentPenalty: false,
    };
  }

  /**
   * Calculate PACE financing scenario
   */
  static calculatePaceScenario(
    totalCost: number,
    incentives: IncentiveStack,
    annualSavings: number,
    state: string
  ): FinancingScenario | null {
    const paceOption = financingOptions.find((opt) => opt.id === 'pace-residential');
    if (!paceOption) return null;

    // Check if available in state
    if (!paceOption.states.includes(state)) {
      return {
        id: 'pace',
        name: 'PACE Financing',
        type: 'pace',
        description: 'Property Assessed Clean Energy - not available in your state',
        upfrontCost: totalCost,
        downPayment: 0,
        netUpfrontCost: 0,
        totalInterestPaid: 0,
        totalPaid: totalCost,
        fees: { total: 0 },
        monthlySavings: annualSavings / 12,
        netMonthlyCost: 0,
        annualSavings,
        breakEvenMonth: 0,
        year25NetSavings: 0,
        incentives,
        pros: [],
        cons: ['Not available in your state'],
        eligible: false,
        eligibilityNotes: ['PACE financing is not available in your state'],
        taxDeductible: false,
        transferableToNextOwner: false,
        prepaymentPenalty: false,
      };
    }

    const originationFee = totalCost * (paceOption.fees.origination || 0) / 100;
    const loanAmount = totalCost + originationFee;

    const monthlyPayment = calculateMonthlyPayment(
      loanAmount,
      paceOption.interestRate,
      paceOption.term
    );

    const totalInterestPaid = monthlyPayment * paceOption.term - loanAmount;
    const totalPaid = loanAmount + totalInterestPaid;
    const netMonthlyCost = monthlyPayment - annualSavings / 12;

    const effectiveCost = totalPaid - incentives.totalAmount;
    const breakEvenMonth = Math.ceil((effectiveCost / annualSavings) * 12);
    const year25NetSavings = annualSavings * 25 - effectiveCost;

    return {
      id: 'pace',
      name: 'PACE Financing',
      type: 'pace',
      description: 'Repaid through property tax bill over 20 years',
      upfrontCost: totalCost,
      downPayment: 0,
      netUpfrontCost: 0,
      loanAmount,
      interestRate: paceOption.interestRate,
      termMonths: paceOption.term,
      monthlyPayment,
      totalInterestPaid,
      totalPaid,
      fees: {
        origination: originationFee,
        total: originationFee,
      },
      monthlySavings: annualSavings / 12,
      netMonthlyCost,
      annualSavings,
      breakEvenMonth,
      year25NetSavings,
      incentives,
      paymentSchedule: this.generatePaymentSchedule(
        loanAmount,
        paceOption.interestRate,
        paceOption.term
      ),
      pros: [
        'No upfront cost',
        'Transferable to new property owner',
        '100% project financing',
        'Long 20-year term',
        'May be tax deductible (consult tax advisor)',
      ],
      cons: [
        `${paceOption.fees.origination}% origination fee ($${Math.round(originationFee).toLocaleString()})`,
        `$${Math.round(totalInterestPaid).toLocaleString()} in total interest`,
        'Creates property tax lien',
        'May affect home sale',
        'Requires significant equity',
      ],
      eligible: true,
      eligibilityNotes: [
        'Must be property owner',
        'Current on property taxes',
        'Sufficient home equity required',
        'Property must be owner-occupied',
      ],
      taxDeductible: true,
      transferableToNextOwner: true,
      prepaymentPenalty: false,
    };
  }

  /**
   * Calculate HELOC scenario
   */
  static calculateHelocScenario(
    totalCost: number,
    incentives: IncentiveStack,
    annualSavings: number,
    state: string
  ): FinancingScenario {
    const helocOption = financingOptions.find((opt) => opt.id === 'heloc');
    if (!helocOption) {
      throw new Error('HELOC option not found in database');
    }

    const upfrontRebates = incentives.programs
      .filter((p) => p.type === 'rebate')
      .reduce((sum, p) => sum + p.amount, 0);

    const loanAmount = totalCost - upfrontRebates;
    const closingCosts = helocOption.fees.closing || 0;

    const monthlyPayment = calculateMonthlyPayment(
      loanAmount,
      helocOption.interestRate,
      helocOption.term
    );

    const totalInterestPaid = monthlyPayment * helocOption.term - loanAmount;
    const totalPaid = loanAmount + totalInterestPaid + closingCosts;
    const netMonthlyCost = monthlyPayment - annualSavings / 12;

    const effectiveCost = totalPaid - incentives.totalAmount;
    const breakEvenMonth = Math.ceil((effectiveCost / annualSavings) * 12);
    const year25NetSavings = annualSavings * 25 - effectiveCost;

    const eligible = loanAmount >= helocOption.minAmount && loanAmount <= helocOption.maxAmount;

    return {
      id: 'heloc',
      name: 'Home Equity Line of Credit',
      type: 'heloc',
      description: 'Borrow against your home equity with flexible repayment',
      upfrontCost: totalCost,
      downPayment: 0,
      netUpfrontCost: closingCosts,
      loanAmount,
      interestRate: helocOption.interestRate,
      termMonths: helocOption.term,
      monthlyPayment,
      totalInterestPaid,
      totalPaid,
      fees: {
        closing: closingCosts,
        total: closingCosts,
      },
      monthlySavings: annualSavings / 12,
      netMonthlyCost,
      annualSavings,
      breakEvenMonth,
      year25NetSavings,
      incentives,
      paymentSchedule: this.generatePaymentSchedule(
        loanAmount,
        helocOption.interestRate,
        helocOption.term
      ),
      pros: [
        'Flexible borrowing - only pay interest on what you use',
        'May be tax-deductible for home improvements',
        'No specific equipment restrictions',
        'Revolving credit available',
      ],
      cons: [
        `$${closingCosts.toLocaleString()} closing costs`,
        'Requires significant home equity (up to 85% LTV)',
        'Variable interest rate risk',
        'Creates lien on property',
        'Requires credit score 680+',
      ],
      eligible,
      eligibilityNotes: eligible
        ? [
            'Requires home equity',
            'Credit score 680+',
            'Debt-to-income ratio below 43%',
          ]
        : [
            `Loan amount must be between $${helocOption.minAmount.toLocaleString()} and $${helocOption.maxAmount.toLocaleString()}`,
          ],
      taxDeductible: true,
      transferableToNextOwner: false,
      prepaymentPenalty: false,
    };
  }

  /**
   * Calculate FHA 203(k) scenario
   */
  static calculateFha203kScenario(
    totalCost: number,
    incentives: IncentiveStack,
    annualSavings: number,
    state: string
  ): FinancingScenario {
    const fhaOption = financingOptions.find((opt) => opt.id === 'fha-203k');
    if (!fhaOption) {
      throw new Error('FHA 203(k) option not found in database');
    }

    const downPaymentPercent = fhaOption.downPayment / 100;
    const downPayment = totalCost * downPaymentPercent;
    const originationFee = totalCost * ((fhaOption.fees.origination || 0) / 100);
    const loanAmount = totalCost - downPayment + originationFee;

    const monthlyPayment = calculateMonthlyPayment(
      loanAmount,
      fhaOption.interestRate,
      fhaOption.term
    );

    const totalInterestPaid = monthlyPayment * fhaOption.term - loanAmount;
    const totalPaid = downPayment + loanAmount + totalInterestPaid;
    const netMonthlyCost = monthlyPayment - annualSavings / 12;

    const effectiveCost = totalPaid - incentives.totalAmount;
    const breakEvenMonth = Math.ceil((effectiveCost / annualSavings) * 12);
    const year25NetSavings = annualSavings * 25 - effectiveCost;

    return {
      id: 'fha-203k',
      name: 'FHA 203(k) Rehab Loan',
      type: 'fha-203k',
      description: 'Government-backed loan for home purchase + improvements',
      upfrontCost: totalCost,
      downPayment,
      netUpfrontCost: downPayment + originationFee,
      loanAmount,
      interestRate: fhaOption.interestRate,
      termMonths: fhaOption.term,
      monthlyPayment,
      totalInterestPaid,
      totalPaid,
      fees: {
        origination: originationFee,
        total: originationFee,
      },
      monthlySavings: annualSavings / 12,
      netMonthlyCost,
      annualSavings,
      breakEvenMonth,
      year25NetSavings,
      incentives,
      paymentSchedule: this.generatePaymentSchedule(
        loanAmount,
        fhaOption.interestRate,
        fhaOption.term
      ),
      pros: [
        'Low 3.5% down payment',
        'Single loan for purchase + improvements',
        'Government-backed = competitive rates',
        'Long 30-year fixed term',
      ],
      cons: [
        'Only for home purchase (not refinance)',
        'Property must meet FHA standards',
        'Requires mortgage insurance (PMI)',
        'More paperwork and longer closing',
        'Minimum credit score 580 required',
      ],
      eligible: true,
      eligibilityNotes: [
        'For home purchases only',
        'Primary residence requirement',
        'Credit score 580+ (3.5% down) or 500+ (10% down)',
        'Property must meet FHA standards after improvements',
      ],
      taxDeductible: true,
      transferableToNextOwner: false,
      prepaymentPenalty: false,
    };
  }

  /**
   * Calculate all financing scenarios
   */
  static calculateAllScenarios(
    totalCost: number,
    annualSavings: number,
    state: string,
    equipmentUpgrades: EquipmentUpgrade[],
    equipmentDatabase: Record<string, any>,
    householdIncome?: number,
    householdSize?: number
  ): FinancingScenario[] {
    const incentives = this.calculateIncentiveStack(
      equipmentUpgrades,
      equipmentDatabase,
      state,
      householdIncome,
      householdSize
    );

    const scenarios: FinancingScenario[] = [];

    // Cash scenario (always available)
    scenarios.push(this.calculateCashScenario(totalCost, incentives, annualSavings));

    // Solar loan (always try to calculate)
    const solarLoan = this.calculateSolarLoanScenario(
      totalCost,
      incentives,
      annualSavings,
      state
    );
    if (solarLoan) {
      scenarios.push(solarLoan);
    }

    // PACE (check state availability)
    const pace = this.calculatePaceScenario(totalCost, incentives, annualSavings, state);
    if (pace) {
      scenarios.push(pace);
    }

    // HELOC (always available)
    scenarios.push(this.calculateHelocScenario(totalCost, incentives, annualSavings, state));

    // FHA 203(k) (always show as option for home purchases)
    scenarios.push(this.calculateFha203kScenario(totalCost, incentives, annualSavings, state));

    return scenarios;
  }
}
