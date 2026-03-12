import React from 'react';

export default function GenerationScreen() {
    return (
        <div className="flex flex-col items-center justify-center py-24 animate-fade-up">
            <div className="relative w-20 h-20 mb-8">
                <div className="absolute inset-0 rounded-full border-4 border-brand-100 dark:border-brand-900/30" />
                <div className="absolute inset-0 rounded-full border-4 border-brand-500 border-t-transparent animate-spin" />
                <div className="absolute inset-3 rounded-full bg-brand-gradient opacity-10 animate-pulse" />
            </div>
            <h2 className="text-xl font-bold text-primary mb-2">
                Generating your report...
            </h2>
            <p className="text-sm text-tertiary">
                This may take a few moments. Please wait.
            </p>
            <div className="flex gap-1 mt-6">
                {[0, 1, 2].map((i) => (
                    <div
                        key={i}
                        className="w-2 h-2 rounded-full bg-brand-400 animate-shimmer"
                        style={{ animationDelay: `${i * 300}ms` }}
                    />
                ))}
            </div>
        </div>
    );
}
