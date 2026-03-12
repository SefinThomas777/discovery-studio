import React from 'react';

export default function Card({ children, className = '', hover = true }) {
  return (
    <div
      className={`bg-surface-0 rounded-2xl border border-surface-200 dark:border-surface-100 shadow-card dark:shadow-none p-5 transition-all duration-200 ${
        hover ? 'hover:shadow-card-hover dark:hover:bg-surface-50/50' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
