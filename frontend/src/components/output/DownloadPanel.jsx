import React from 'react';
import Button from '../ui/Button';

export default function DownloadPanel({ pdfBlob, clientName, sessionDate }) {
    const handleDownload = () => {
        if (!pdfBlob) return;
        const safeName = (clientName || 'Client').replace(/\s+/g, '_');
        const safeDate = sessionDate || 'undated';
        const filename = `ALAIDE_Discovery_${safeName}_${safeDate}.pdf`;
        const url = URL.createObjectURL(pdfBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="flex flex-col items-center text-center py-6 animate-fade-up">
            <div className="w-20 h-20 mb-5 rounded-2xl bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800 flex items-center justify-center">
                <svg
                    className="w-9 h-9 text-green-600 dark:text-green-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
            <h2 className="text-2xl font-bold text-primary mb-2">Report Ready</h2>
            <p className="text-sm text-secondary mb-8 max-w-sm">
                Your discovery report has been generated successfully. Download the PDF below.
            </p>
            <Button variant="primary" size="lg" onClick={handleDownload} className="!px-8">
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                Download PDF Report
            </Button>
        </div>
    );
}
