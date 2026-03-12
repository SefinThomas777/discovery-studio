import React from 'react';

export default function Input({ label, error, helpText, ...rest }) {
  return (
    <div className="space-y-1.5 mb-4">
      {label && (
        <label className="block text-sm font-medium text-primary">
          {label}
        </label>
      )}
      <input
        {...rest}
        className={`input-base ${
          error ? '!border-red-400 dark:!border-red-500 !shadow-none focus:!ring-red-500/20' : ''
        } ${rest.className || ''}`}
      />
      {helpText && !error && (
        <p className="text-xs text-tertiary">{helpText}</p>
      )}
      {error && <p className="text-xs text-red-500 dark:text-red-400 animate-fade-in">{error}</p>}
    </div>
  );
}
