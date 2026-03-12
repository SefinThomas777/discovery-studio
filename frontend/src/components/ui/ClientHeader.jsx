import React from 'react';
import { Link } from 'react-router-dom';
import useDiscoveryStore from '../../store/discoveryStore';
import ThemeToggle from './ThemeToggle';

export default function ClientHeader({ isSaving, savedAt }) {
  const clientName = useDiscoveryStore((s) => s.client.name);
  const sessionDate = useDiscoveryStore((s) => s.client.sessionDate);

  const formatSavedAt = (iso) => {
    if (!iso) return null;
    try {
      const d = new Date(iso);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return null;
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-16 glass border-b flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-lg font-bold brand-text tracking-tight">ALAIDE</span>
        </Link>
        <div className="hidden sm:block h-5 w-px bg-surface-200 dark:bg-surface-100" />
        <span className="hidden sm:block text-xs font-medium text-tertiary">Discovery Studio</span>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-50">
          <div className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
          <span className="text-sm font-medium text-primary truncate max-w-[180px]">
            {clientName || 'New Session'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-xs">
          {sessionDate && (
            <span className="text-tertiary hidden sm:inline">{sessionDate}</span>
          )}
          {isSaving ? (
            <span className="flex items-center gap-1.5 text-brand-500 font-medium">
              <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Saving
            </span>
          ) : savedAt ? (
            <span className="flex items-center gap-1.5 text-green-600 dark:text-green-400 font-medium">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Saved {formatSavedAt(savedAt)}
            </span>
          ) : null}
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
