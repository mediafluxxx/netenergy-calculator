/**
 * Financing Comparison Visualizations
 * Charts comparing financing options: monthly payments, cumulative costs, incentive breakdown
 */

import React from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import type { FinancingScenario } from '../../types';
import { formatCurrency } from '../../utils/formatting';
import { COLORS } from '../../utils/constants';

interface FinancingComparisonProps {
  scenarios: FinancingScenario[];
}

export const MonthlyPaymentComparison: React.FC<FinancingComparisonProps> = ({
  scenarios,
}) => {
  // Prepare data for monthly payment comparison
  const data = scenarios
    .filter((s) => s.eligible)
    .map((scenario) => ({
      name: scenario.name,
      payment: scenario.monthlyPayment || 0,
      savings: scenario.monthlySavings,
      net: Math.abs(scenario.netMonthlyCost),
      isPositive: scenario.netMonthlyCost < 0,
    }));

  const barColors = [COLORS.primary, COLORS.info, COLORS.warning, COLORS.solar, COLORS.battery];

  return (
    <div className="financing-chart">
      <h3 className="financing-chart__title">Monthly Payment Comparison</h3>
      <p className="financing-chart__subtitle">
        Comparing monthly payments vs. energy savings
      </p>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" angle={-15} textAnchor="end" height={80} />
          <YAxis
            label={{ value: 'Monthly ($)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip
            formatter={(value: number) => formatCurrency(value)}
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc' }}
          />
          <Legend />
          <Bar dataKey="payment" name="Monthly Payment" stackId="a">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} />
            ))}
          </Bar>
          <Bar dataKey="savings" name="Energy Savings" fill="#10b981" stackId="b" />
        </BarChart>
      </ResponsiveContainer>

      <div className="financing-chart__legend">
        <p>
          <strong>Green bars</strong> show monthly energy savings. The goal is for savings
          to exceed or match the payment amount.
        </p>
      </div>
    </div>
  );
};

export const CumulativeCostComparison: React.FC<FinancingComparisonProps> = ({
  scenarios,
}) => {
  // Generate cumulative cost data over 25 years
  const eligibleScenarios = scenarios.filter((s) => s.eligible);

  // Create data points for each year (0-25)
  const years = Array.from({ length: 26 }, (_, i) => i);

  const data = years.map((year) => {
    const point: Record<string, number> = { year };

    eligibleScenarios.forEach((scenario) => {
      const monthsElapsed = year * 12;

      // Calculate cumulative cost
      let cumulativeCost = scenario.downPayment;

      if (scenario.monthlyPayment && scenario.termMonths) {
        // Add loan payments
        const paymentMonths = Math.min(monthsElapsed, scenario.termMonths);
        cumulativeCost += scenario.monthlyPayment * paymentMonths;
      }

      // Subtract cumulative savings
      const cumulativeSavings = scenario.annualSavings * year;
      const netCost = cumulativeCost - cumulativeSavings;

      point[scenario.name] = Math.max(0, netCost); // Don't show negative
    });

    return point;
  });

  const lineColors = [
    COLORS.primary,
    COLORS.info,
    COLORS.warning,
    COLORS.solar,
    COLORS.battery,
  ];

  return (
    <div className="financing-chart">
      <h3 className="financing-chart__title">Cumulative Cost Over Time</h3>
      <p className="financing-chart__subtitle">
        Net cost after accounting for energy savings (lower is better)
      </p>

      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="year"
            label={{ value: 'Years', position: 'insideBottom', offset: -5 }}
          />
          <YAxis
            label={{ value: 'Net Cost ($)', angle: -90, position: 'insideLeft' }}
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip
            formatter={(value: number) => formatCurrency(value)}
            labelFormatter={(label) => `Year ${label}`}
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc' }}
          />
          <Legend />
          {eligibleScenarios.map((scenario, index) => (
            <Line
              key={scenario.id}
              type="monotone"
              dataKey={scenario.name}
              stroke={lineColors[index % lineColors.length]}
              strokeWidth={2}
              dot={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>

      <div className="financing-chart__legend">
        <p>
          This chart shows the net cost after subtracting energy savings. The line reaching
          $0 indicates break-even point.
        </p>
      </div>
    </div>
  );
};

export const IncentiveBreakdown: React.FC<{
  incentiveStack: FinancingScenario['incentives'];
}> = ({ incentiveStack }) => {
  const data = incentiveStack.programs.map((program) => ({
    name: program.name,
    amount: program.amount,
    type: program.type,
  }));

  // Color by type
  const getColorByType = (type: string) => {
    switch (type) {
      case 'tax-credit':
        return COLORS.info;
      case 'rebate':
        return COLORS.primary;
      case 'grant':
        return COLORS.solar;
      case 'performance-payment':
        return COLORS.warning;
      default:
        return COLORS.neutral;
    }
  };

  return (
    <div className="financing-chart">
      <h3 className="financing-chart__title">Available Incentives Breakdown</h3>
      <p className="financing-chart__subtitle">
        Total: {formatCurrency(incentiveStack.totalAmount)} (
        {incentiveStack.effectiveDiscount.toFixed(1)}% of project cost)
      </p>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 20, right: 30, left: 150, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            type="number"
            tickFormatter={(value) => formatCurrency(value)}
          />
          <YAxis type="category" dataKey="name" width={140} />
          <Tooltip
            formatter={(value: number) => formatCurrency(value)}
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc' }}
          />
          <Bar dataKey="amount" name="Incentive Amount">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getColorByType(entry.type)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="financing-chart__legend">
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: COLORS.info }} />
          <span>Tax Credits (claimed on tax return)</span>
        </div>
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: COLORS.primary }} />
          <span>Rebates (instant discount at purchase)</span>
        </div>
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: COLORS.solar }} />
          <span>Grants (direct payment)</span>
        </div>
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: COLORS.warning }} />
          <span>Performance Payments (paid over time)</span>
        </div>
      </div>
    </div>
  );
};

export const BreakEvenComparison: React.FC<FinancingComparisonProps> = ({
  scenarios,
}) => {
  const data = scenarios
    .filter((s) => s.eligible)
    .map((scenario) => ({
      name: scenario.name,
      breakEven: (scenario.breakEvenMonth / 12).toFixed(1),
      breakEvenMonths: scenario.breakEvenMonth,
    }))
    .sort((a, b) => a.breakEvenMonths - b.breakEvenMonths);

  const barColors = [COLORS.primary, COLORS.info, COLORS.warning, COLORS.solar, COLORS.battery];

  return (
    <div className="financing-chart">
      <h3 className="financing-chart__title">Break-Even Timeline</h3>
      <p className="financing-chart__subtitle">
        Years until savings equal total costs (sooner is better)
      </p>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 20, right: 30, left: 150, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" label={{ value: 'Years', position: 'insideBottom' }} />
          <YAxis type="category" dataKey="name" width={140} />
          <Tooltip
            formatter={(value: number) => `${value} years`}
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc' }}
          />
          <Bar dataKey="breakEven" name="Years to Break-Even">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="financing-chart__legend">
        <p>
          Break-even point is when your cumulative energy savings equal your total investment
          (including interest).
        </p>
      </div>
    </div>
  );
};
