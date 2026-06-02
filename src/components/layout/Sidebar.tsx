/**
 * Sidebar Component
 * Collapsible sidebar showing live savings preview
 */

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store/store';
import { toggleSidebar } from '../../store/slices/uiSlice';
import { formatCurrency, formatKwh, formatPayback } from '../../utils/formatting';
import { Card } from '../common/Card';

export const Sidebar: React.FC = () => {
  const dispatch = useDispatch();
  const isOpen = useSelector((state: RootState) => state.ui.sidebarOpen);
  const currentResult = useSelector((state: RootState) => state.results.currentResult);
  const selectedUpgrades = useSelector((state: RootState) => state.upgrades.selectedUpgrades);

  const handleToggle = () => {
    dispatch(toggleSidebar());
  };

  return (
    <>
      <button
        className="sidebar-toggle"
        onClick={handleToggle}
        aria-label={isOpen ? 'Close sidebar' : 'Open sidebar'}
      >
        {isOpen ? '←' : '→'}
      </button>

      <aside className={`sidebar ${isOpen ? 'sidebar--open' : 'sidebar--closed'}`}>
        <div className="sidebar__header">
          <h2 className="sidebar__title">Your Plan</h2>
        </div>

        <div className="sidebar__content">
          {selectedUpgrades.length === 0 ? (
            <Card variant="bordered">
              <p className="sidebar__empty">
                Select equipment upgrades to see your savings potential
              </p>
            </Card>
          ) : (
            <>
              <Card title="Selected Upgrades" variant="bordered">
                <ul className="sidebar__upgrades">
                  {selectedUpgrades.map((upgrade) => (
                    <li key={upgrade.id} className="sidebar__upgrade-item">
                      {upgrade.category}
                    </li>
                  ))}
                </ul>
              </Card>

              {currentResult && (
                <>
                  <Card title="Estimated Savings" variant="highlighted">
                    <div className="sidebar__savings">
                      <div className="sidebar__savings-item">
                        <span className="sidebar__savings-label">Annual</span>
                        <span className="sidebar__savings-value">
                          {formatCurrency(currentResult.totalSavings.annualCost)}
                        </span>
                      </div>
                      <div className="sidebar__savings-item">
                        <span className="sidebar__savings-label">25-Year</span>
                        <span className="sidebar__savings-value">
                          {formatCurrency(currentResult.totalSavings.lifetimeCost)}
                        </span>
                      </div>
                      <div className="sidebar__savings-item">
                        <span className="sidebar__savings-label">Energy</span>
                        <span className="sidebar__savings-value">
                          {formatKwh(currentResult.totalSavings.annualKwh)}/yr
                        </span>
                      </div>
                    </div>
                  </Card>

                  <Card title="Investment" variant="bordered">
                    <div className="sidebar__investment">
                      <div className="sidebar__investment-row">
                        <span>Total Cost:</span>
                        <span>{formatCurrency(currentResult.financial.totalUpgradeCost)}</span>
                      </div>
                      <div className="sidebar__investment-row">
                        <span>Rebates:</span>
                        <span className="sidebar__investment-rebate">
                          -{formatCurrency(currentResult.financial.totalRebates)}
                        </span>
                      </div>
                      <div className="sidebar__investment-row sidebar__investment-row--total">
                        <span>Net Cost:</span>
                        <span>{formatCurrency(currentResult.financial.netCost)}</span>
                      </div>
                      <div className="sidebar__investment-row">
                        <span>Payback:</span>
                        <span>{formatPayback(currentResult.financial.simplePayback)}</span>
                      </div>
                    </div>
                  </Card>
                </>
              )}
            </>
          )}
        </div>
      </aside>
    </>
  );
};
