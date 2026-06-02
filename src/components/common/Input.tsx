/**
 * Input Component
 * Form input with validation support
 */

import React from 'react';

interface InputProps {
  label?: string | React.ReactNode;
  name: string;
  value: string | number;
  onChange: (value: string | number) => void;
  type?: 'text' | 'number' | 'email' | 'tel';
  placeholder?: string;
  error?: string;
  warning?: string;
  required?: boolean;
  disabled?: boolean;
  min?: number;
  max?: number;
  step?: number;
  helpText?: string;
  suffix?: string | React.ReactNode;
  prefix?: string | React.ReactNode;
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  name,
  value,
  onChange,
  type = 'text',
  placeholder,
  error,
  warning,
  required = false,
  disabled = false,
  min,
  max,
  step,
  helpText,
  suffix,
  prefix,
  className = '',
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value;
    onChange(newValue);
  };

  const inputClasses = [
    'input__field',
    error ? 'input__field--error' : '',
    warning ? 'input__field--warning' : '',
    prefix ? 'input__field--with-prefix' : '',
    suffix ? 'input__field--with-suffix' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={`input ${className}`}>
      {label && (
        <label htmlFor={name} className="input__label">
          {label}
          {required && <span className="input__required">*</span>}
        </label>
      )}

      <div className="input__wrapper">
        {prefix && <span className="input__prefix">{prefix}</span>}

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          min={min}
          max={max}
          step={step}
          className={inputClasses}
        />

        {suffix && <span className="input__suffix">{suffix}</span>}
      </div>

      {helpText && !error && !warning && (
        <span className="input__help">{helpText}</span>
      )}

      {warning && !error && (
        <span className="input__warning">{warning}</span>
      )}

      {error && (
        <span className="input__error">{error}</span>
      )}
    </div>
  );
};
