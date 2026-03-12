import React from 'react';
import WizardShell from '../components/wizard/WizardShell';
import useAutoSave from '../hooks/useAutoSave';
import useSessionLoader from '../hooks/useSessionLoader';

export default function Discovery() {
  const { isSaving, savedAt } = useAutoSave();
  const { showResumeBanner, sessionData, onResume, onDiscard } =
    useSessionLoader();

  return (
    <div>
      {showResumeBanner && sessionData && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-brand-gradient text-white px-6 py-3 flex items-center justify-between shadow-elevated animate-slide-down">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-sm font-medium">
              Unfinished session for{' '}
              <strong>{sessionData.client?.name || 'a client'}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onDiscard}
              className="px-3.5 py-1.5 rounded-lg text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all"
            >
              Start Fresh
            </button>
            <button
              type="button"
              onClick={onResume}
              className="bg-white text-brand-700 px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-white/90 transition-all shadow-md"
            >
              Resume
            </button>
          </div>
        </div>
      )}
      <WizardShell isSaving={isSaving} savedAt={savedAt} />
    </div>
  );
}
