import React from 'react';

export default function ProgressBar({ currentStep, totalSteps, stepNames = [] }) {
  const progress = ((currentStep) / (totalSteps - 1)) * 100;

  return (
    <div className="py-5 px-6">
      {/* Mobile view */}
      <div className="md:hidden">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-primary">
            {stepNames[currentStep] || ''}
          </span>
          <span className="text-xs text-tertiary font-medium">
            {currentStep + 1}/{totalSteps}
          </span>
        </div>
        <div className="h-1.5 bg-surface-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-gradient rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Desktop view */}
      <div className="hidden md:flex items-center justify-between">
        {stepNames.map((name, i) => (
          <div key={i} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-all duration-300 ${
                  i < currentStep
                    ? 'bg-brand-600 border-brand-600 text-white shadow-glow scale-100'
                    : i === currentStep
                    ? 'bg-brand-gradient border-brand-500 text-white shadow-glow'
                    : 'bg-surface-0 border-surface-200 dark:border-surface-100 text-tertiary'
                }`}
              >
                {i < currentStep ? (
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <span
                className={`mt-1.5 text-[11px] whitespace-nowrap font-medium transition-colors duration-200 ${
                  i <= currentStep
                    ? 'text-brand-600 dark:text-brand-400'
                    : 'text-tertiary'
                }`}
              >
                {name}
              </span>
            </div>
            {i < stepNames.length - 1 && (
              <div className="relative h-0.5 w-8 lg:w-16 mx-1.5">
                <div className="absolute inset-0 bg-surface-200 dark:bg-surface-100 rounded-full" />
                <div
                  className={`absolute inset-y-0 left-0 bg-brand-gradient rounded-full transition-all duration-500 ${
                    i < currentStep ? 'w-full' : 'w-0'
                  }`}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
