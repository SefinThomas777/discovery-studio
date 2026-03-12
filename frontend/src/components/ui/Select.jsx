import React from 'react';

export default function Select({ label, error, options = [], helpText, ...rest }) {
  return (
    <div className="space-y-1.5 mb-4">
      {label && (
        <label className="block text-sm font-medium text-primary">
          {label}
        </label>
      )}
      <select
        {...rest}
        className={`input-base appearance-none bg-[length:16px] bg-[right_12px_center] bg-no-repeat ${
          error ? '!border-red-400 dark:!border-red-500 focus:!ring-red-500/20' : ''
        } ${rest.className || ''}`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%2394a3b8' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E")`,
        }}
      >
        <option value="">Select...</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {helpText && !error && (
        <p className="text-xs text-tertiary">{helpText}</p>
      )}
      {error && <p className="text-xs text-red-500 dark:text-red-400 animate-fade-in">{error}</p>}
    </div>
  );
}
