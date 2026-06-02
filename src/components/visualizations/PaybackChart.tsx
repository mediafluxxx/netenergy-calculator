/**
 * PaybackChart Component
 * Line chart showing payback over time using Recharts
 */

import React from 'react';
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  Area,
  ComposedChart,
} from 'recharts';
import { COLORS } from '../../utils/constants';
import { formatCurrency } from '../../utils/formatting';

interface PaybackChartProps {
  netCost: number;
  annualSavings: number;
  breakEvenYear: number;
}

export const PaybackChart: React.FC<PaybackChartProps> = ({
  netCost,
  annualSavings,
  breakEvenYear,
}) => {
  // Generate data for 25 years
  const chartData = Array.from({ length: 26 }, (_, i) => {
    const year = i;
    const cumulativeSavings = year * annualSavings;
    const netValue = cumulativeSavings - netCost;

    return {
      year,
      cumulativeSavings,
      netCost: -netCost,
      netValue,
    };
  });

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="chart-tooltip">
          <p className="chart-tooltip__label">Year {data.year}</p>
          <p className="chart-tooltip__item">
            Cumulative Savings: {formatCurrency(data.cumulativeSavings)}
          </p>
          <p className="chart-tooltip__item">
            Net Cost: {formatCurrency(-data.netCost)}
          </p>
          <p
            className={`chart-tooltip__item ${
              data.netValue >= 0 ? 'chart-tooltip__item--positive' : 'chart-tooltip__item--negative'
            }`}
          >
            Net Value: {formatCurrency(data.netValue)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="payback-chart">
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="year"
            label={{
              value: 'Years',
              position: 'insideBottom',
              offset: -10,
            }}
            tick={{ fontSize: 12 }}
          />
          <YAxis
            label={{
              value: 'Cumulative Value ($)',
              angle: -90,
              position: 'insideLeft',
            }}
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ paddingTop: '20px' }} iconType="line" />

          {/* Break-even line */}
          <ReferenceLine y={0} stroke="#666" strokeDasharray="3 3" />

          {/* Break-even year marker */}
          <ReferenceLine
            x={Math.ceil(breakEvenYear)}
            stroke={COLORS.info}
            strokeDasharray="5 5"
            label={{
              value: `Break-even: Year ${Math.ceil(breakEvenYear)}`,
              position: 'top',
              fill: COLORS.info,
              fontSize: 12,
            }}
          />

          <Line
            type="monotone"
            dataKey="cumulativeSavings"
            name="Cumulative Savings"
            stroke={COLORS.primary}
            strokeWidth={2}
            dot={false}
          />

          <Area
            type="monotone"
            dataKey="netValue"
            name="Net Value"
            fill={COLORS.primary}
            fillOpacity={0.2}
            stroke="none"
          />
        </ComposedChart>
      </ResponsiveContainer>

      <div className="payback-chart__summary">
        <div className="payback-chart__summary-item">
          <span>Break-Even:</span>
          <span className="payback-chart__summary-value">
            Year {Math.ceil(breakEvenYear)}
          </span>
        </div>
        <div className="payback-chart__summary-item">
          <span>25-Year Net Savings:</span>
          <span className="payback-chart__summary-value">
            {formatCurrency(chartData[25].netValue)}
          </span>
        </div>
      </div>
    </div>
  );
};
