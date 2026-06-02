/**
 * SavingsChart Component
 * Bar chart showing before/after costs using Recharts
 */

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { COLORS } from '../../utils/constants';
import { formatCurrency } from '../../utils/formatting';
import type { EnergyCalculation } from '../../types';

interface SavingsChartProps {
  data: EnergyCalculation[];
}

export const SavingsChart: React.FC<SavingsChartProps> = ({ data }) => {
  // Transform data for Recharts
  const chartData = data.map((calc) => ({
    category: calc.category,
    current: calc.currentUsage.annualCost,
    upgrade: calc.upgradeUsage.annualCost,
    savings: calc.savings.annualCost,
  }));

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="chart-tooltip">
          <p className="chart-tooltip__label">{payload[0].payload.category}</p>
          <p className="chart-tooltip__item chart-tooltip__item--current">
            Current: {formatCurrency(payload[0].value)}
          </p>
          <p className="chart-tooltip__item chart-tooltip__item--upgrade">
            Upgrade: {formatCurrency(payload[1].value)}
          </p>
          <p className="chart-tooltip__item chart-tooltip__item--savings">
            Savings: {formatCurrency(payload[0].payload.savings)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="savings-chart">
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="category"
            angle={-45}
            textAnchor="end"
            height={80}
            tick={{ fontSize: 12 }}
          />
          <YAxis
            label={{
              value: 'Annual Cost ($)',
              angle: -90,
              position: 'insideLeft',
            }}
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => `$${value}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="rect"
          />
          <Bar
            dataKey="current"
            name="Current Cost"
            fill={COLORS.danger}
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="upgrade"
            name="After Upgrade"
            fill={COLORS.primary}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
