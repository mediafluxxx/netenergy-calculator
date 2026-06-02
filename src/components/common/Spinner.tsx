/**
 * Spinner Component
 * Loading spinner
 */

import React from 'react';

interface SpinnerProps {
  size?: 'small' | 'medium' | 'large';
  centered?: boolean;
  message?: string;
  className?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'medium',
  centered = false,
  message,
  className = '',
}) => {
  const spinnerClasses = [
    'spinner',
    `spinner--${size}`,
    centered ? 'spinner--centered' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={spinnerClasses}>
      <div className="spinner__circle" />
      {message && <p className="spinner__message">{message}</p>}
    </div>
  );
};
