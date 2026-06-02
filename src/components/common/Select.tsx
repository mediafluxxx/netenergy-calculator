/**
 * Select Component
 * Dropdown select with validation
 */

import React from 'react';

interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

interface SelectProps {
  label?: string;
  name: string;
  value: string | number;
  onChange: (value: string | number) => void;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
  warning?: string;
  required?: boolean;
  disabled?: boolean;
  helpText?: string;
  className?: string;
}

export const Select: React.FC<SelectProps> = ({
  label,
  name,
  value,
  onChange,
  options,
  placeholder,
  error,
  warning,
  required = false,
  disabled = false,
  helpText,
  className = '',
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value);
  };

  const selectClasses = [
    'select__field',
    error ? 'select__field--error' : '',
    warning ? 'select__field--warning' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={`select ${className}`}>
      {label && (
        <label htmlFor={name} className="select__label">
          {label}
          {required && <span className="select__required">*</span>}
        </label>
      )}

      <select
        id={name}
        name={name}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        required={required}
        className={selectClasses}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>

      {helpText && !error && !warning && (
        <span className="select__help">{helpText}</span>
      )}

      {warning && !error && (
        <span className="select__warning">{warning}</span>
      )}

      {error && (
        <span className="select__error">{error}</span>
      )}
    </div>
  );
};
