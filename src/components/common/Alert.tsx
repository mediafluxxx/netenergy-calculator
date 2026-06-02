/**
 * Alert Component
 * Success/warning/error/info alerts
 */

import React from 'react';

interface AlertProps {
  type: 'success' | 'warning' | 'error' | 'info';
  title?: string;
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
}

export const Alert: React.FC<AlertProps> = ({
  type,
  title,
  children,
  onClose,
  className = '',
}) => {
  const alertClasses = ['alert', `alert--${type}`, className].filter(Boolean).join(' ');

  const icons = {
    success: '✓',
    warning: '⚠',
    error: '✕',
    info: 'ℹ',
  };

  return (
    <div className={alertClasses} role="alert">
      <div className="alert__icon">{icons[type]}</div>

      <div className="alert__content">
        {title && <div className="alert__title">{title}</div>}
        <div className="alert__message">{children}</div>
      </div>

      {onClose && (
        <button className="alert__close" onClick={onClose} aria-label="Close alert">
          &times;
        </button>
      )}
    </div>
  );
};
