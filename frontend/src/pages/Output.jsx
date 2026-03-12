import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import useDiscoveryStore from '../store/discoveryStore';
import { generatePDF } from '../api/client';
import GenerationScreen from '../components/output/GenerationScreen';
import DownloadPanel from '../components/output/DownloadPanel';
import FlowchartViewer from '../components/flowchart/FlowchartViewer';
import Button from '../components/ui/Button';
import ThemeToggle from '../components/ui/ThemeToggle';

export default function Output() {
    const sessionId = useDiscoveryStore((s) => s.sessionId);
    const client = useDiscoveryStore((s) => s.client);
    const departments = useDiscoveryStore((s) => s.departments);
    const getFullState = useDiscoveryStore((s) => s.getFullState);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [pdfBlob, setPdfBlob] = useState(null);
    const [activeFlowTab, setActiveFlowTab] = useState(0);

    const allProcesses = useMemo(() => {
        const result = [];
        (departments || []).forEach((dept) => {
            (dept.processes || []).forEach((proc) => {
                result.push({
                    departmentName: dept.name,
                    process: proc,
                });
            });
        });
        return result;
    }, [departments]);

    const fetchAll = async () => {
        setLoading(true);
        setError(null);

        try {
            const sessionData = getFullState();
            const pdf = await generatePDF(sessionId, sessionData);
            setPdfBlob(pdf);
        } catch (err) {
            console.error('Generation failed:', err);
            setError(
                err?.response?.data?.detail ||
                err?.message ||
                'Failed to generate report. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAll();
    }, [sessionId]);

    return (
        <div className="min-h-screen bg-surface-50">
            {/* Header */}
            <header className="glass border-b px-6 py-4 flex items-center justify-between sticky top-0 z-40">
                <Link
                    to="/"
                    className="text-sm text-brand-600 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 font-semibold flex items-center gap-1.5 transition-colors"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Sessions
                </Link>
                <span className="text-lg font-bold brand-text tracking-tight">
                    ALAIDE
                </span>
                <ThemeToggle />
            </header>

            <div className="max-w-4xl mx-auto px-4 py-10">
                {loading && <GenerationScreen />}

                {error && !loading && (
                    <div className="text-center py-10 animate-fade-up">
                        <div className="inline-flex flex-col items-center gap-4 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-2xl px-10 py-8">
                            <svg className="w-10 h-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                            </svg>
                            <p className="text-sm font-medium text-red-700 dark:text-red-300">{error}</p>
                            <Button variant="danger" size="sm" onClick={fetchAll}>
                                Retry
                            </Button>
                        </div>
                    </div>
                )}

                {!loading && !error && (
                    <div className="space-y-10 animate-fade-up">
                        {/* Download Section */}
                        <DownloadPanel
                            pdfBlob={pdfBlob}
                            clientName={client.name}
                            sessionDate={client.sessionDate}
                        />

                        {/* Flowcharts Section */}
                        {allProcesses.length > 0 && (
                            <div>
                                <h3 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                                    </svg>
                                    Process Flowcharts
                                </h3>

                                {/* Tabs */}
                                <div className="flex gap-1 mb-4 overflow-x-auto pb-px">
                                    {allProcesses.map((item, idx) => (
                                        <button
                                            key={item.process.id}
                                            onClick={() => setActiveFlowTab(idx)}
                                            className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-all duration-200 border-b-2 ${
                                                idx === activeFlowTab
                                                    ? 'border-brand-500 text-brand-600 dark:text-brand-400'
                                                    : 'border-transparent text-tertiary hover:text-secondary'
                                            }`}
                                        >
                                            {item.departmentName || 'Dept'} &rarr;{' '}
                                            {item.process.name || 'Process'}
                                        </button>
                                    ))}
                                </div>

                                {/* Active flowchart */}
                                {allProcesses[activeFlowTab] && (
                                    <FlowchartViewer
                                        process={allProcesses[activeFlowTab].process}
                                    />
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
