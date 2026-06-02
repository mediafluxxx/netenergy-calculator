/**
 * EnvironmentalImpact Component
 * Visual display of CO2 reduction and environmental benefits
 */

import React from 'react';
import { formatCO2, formatNumber } from '../../utils/formatting';
import type { EnvironmentalImpact as EnvironmentalImpactType } from '../../types';

interface EnvironmentalImpactProps {
  data: EnvironmentalImpactType;
}

export const EnvironmentalImpact: React.FC<EnvironmentalImpactProps> = ({ data }) => {
  const { carbonReduction, equivalentTrees, equivalentMiles, coalAvoided } = data;

  return (
    <div className="environmental-impact">
      <div className="environmental-impact__intro">
        <p>
          Your electrification upgrades will significantly reduce your carbon footprint.
          Here's what your annual emissions reduction is equivalent to:
        </p>
      </div>

      <div className="environmental-impact__metrics">
        <div className="environmental-impact__metric environmental-impact__metric--primary">
          <div className="environmental-impact__icon">CO₂</div>
          <div className="environmental-impact__value">{formatCO2(carbonReduction)}</div>
          <div className="environmental-impact__label">CO₂ Reduced Annually</div>
        </div>

        <div className="environmental-impact__equivalents">
          <div className="environmental-impact__equivalent">
            <div className="environmental-impact__equivalent-icon">🌳</div>
            <div className="environmental-impact__equivalent-value">
              {formatNumber(equivalentTrees)}
            </div>
            <div className="environmental-impact__equivalent-label">
              Trees Planted & Grown for 10 Years
            </div>
          </div>

          <div className="environmental-impact__equivalent">
            <div className="environmental-impact__equivalent-icon">🚗</div>
            <div className="environmental-impact__equivalent-value">
              {formatNumber(equivalentMiles)}
            </div>
            <div className="environmental-impact__equivalent-label">
              Miles NOT Driven
            </div>
          </div>

          <div className="environmental-impact__equivalent">
            <div className="environmental-impact__equivalent-icon">⚡</div>
            <div className="environmental-impact__equivalent-value">
              {formatNumber(coalAvoided)} lbs
            </div>
            <div className="environmental-impact__equivalent-label">
              Coal NOT Burned
            </div>
          </div>
        </div>
      </div>

      <div className="environmental-impact__lifetime">
        <h4>25-Year Lifetime Impact</h4>
        <div className="environmental-impact__lifetime-grid">
          <div className="environmental-impact__lifetime-item">
            <span className="environmental-impact__lifetime-label">CO₂ Reduction:</span>
            <span className="environmental-impact__lifetime-value">
              {formatCO2(carbonReduction * 25)}
            </span>
          </div>
          <div className="environmental-impact__lifetime-item">
            <span className="environmental-impact__lifetime-label">Trees Equivalent:</span>
            <span className="environmental-impact__lifetime-value">
              {formatNumber(equivalentTrees * 25)}
            </span>
          </div>
          <div className="environmental-impact__lifetime-item">
            <span className="environmental-impact__lifetime-label">Miles NOT Driven:</span>
            <span className="environmental-impact__lifetime-value">
              {formatNumber(equivalentMiles * 25)}
            </span>
          </div>
        </div>
      </div>

      <div className="environmental-impact__context">
        <p>
          <strong>Why this matters:</strong> By electrifying your home with high-efficiency
          equipment and clean energy, you're reducing fossil fuel consumption and helping
          combat climate change. As the electric grid becomes cleaner with more renewable
          energy, your carbon footprint will continue to decrease over time.
        </p>
      </div>
    </div>
  );
};
