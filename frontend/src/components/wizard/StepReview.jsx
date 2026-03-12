import React from 'react';
import { useNavigate } from 'react-router-dom';
import useDiscoveryStore from '../../store/discoveryStore';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { updateSession } from '../../api/client';

export default function StepReview() {
    const navigate = useNavigate();
    const store = useDiscoveryStore();
    const { client, departments, globalPainPoints, techStack, status, sessionId } = store;
    const setStep = useDiscoveryStore((s) => s.setStep);
    const setStatus = useDiscoveryStore((s) => s.setStatus);

    const handleGenerate = async () => {
        setStatus('complete');

        if (sessionId) {
            try {
                const dataToSave = {
                    currentStep: store.currentStep,
                    status: 'complete',
                    client: store.client,
                    departments: store.departments,
                    techStack: store.techStack,
                    globalPainPoints: store.globalPainPoints,
                };
                await updateSession(sessionId, dataToSave);
            } catch (err) {
                console.error('Failed to save before generating:', err);
            }
        }

        navigate('/output');
    };

    const totalProcesses = departments.reduce((sum, d) => sum + d.processes.length, 0);
    const totalSteps = departments.reduce(
        (sum, d) => sum + d.processes.reduce((s2, p) => s2 + p.steps.length, 0),
        0
    );

    const EditButton = ({ onClick }) => (
        <button
            onClick={onClick}
            className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 transition-colors px-2.5 py-1 rounded-lg hover:bg-brand-50 dark:hover:bg-brand-900/20"
        >
            Edit
        </button>
    );

    return (
        <div className="pb-20 animate-fade-up">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-primary mb-1.5">Review & Generate</h2>
                <p className="text-secondary text-sm">
                    Review all captured information before generating the report.
                </p>
            </div>

            {/* Summary stats */}
            <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                    { label: 'Departments', value: departments.length },
                    { label: 'Processes', value: totalProcesses },
                    { label: 'Steps', value: totalSteps },
                ].map((stat) => (
                    <div key={stat.label} className="bg-surface-50 rounded-2xl p-4 text-center border border-surface-200 dark:border-surface-100">
                        <div className="text-2xl font-bold brand-text">{stat.value}</div>
                        <div className="text-xs font-medium text-tertiary mt-0.5">{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Client Information */}
            <Card className="mb-4" hover={false}>
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-semibold text-primary">Client Information</h3>
                    <EditButton onClick={() => setStep(0)} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-8 text-sm">
                    {[
                        ['Company', client.name],
                        ['Industry', client.industry],
                        ['Size', client.size],
                        ['Contact', `${client.contactName || '—'}${client.contactEmail ? ` (${client.contactEmail})` : ''}`],
                        ['Session Date', client.sessionDate],
                    ].map(([label, value]) => (
                        <div key={label}>
                            <span className="text-tertiary text-xs font-medium uppercase tracking-wider">{label}</span>
                            <p className="text-primary font-medium mt-0.5">{value || '—'}</p>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Departments & Processes */}
            <Card className="mb-4" hover={false}>
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-semibold text-primary">Departments & Processes</h3>
                    <EditButton onClick={() => setStep(1)} />
                </div>

                {departments.map((dept) => (
                    <div key={dept.id} className="mb-5 last:mb-0">
                        <h4 className="font-semibold text-primary text-sm border-b border-brand-200 dark:border-brand-800 pb-1.5 mb-2.5">
                            {dept.name || 'Unnamed Department'}
                            {dept.headCount ? ` (${dept.headCount} staff)` : ''}
                        </h4>
                        {dept.description && (
                            <p className="text-xs text-secondary mb-2">{dept.description}</p>
                        )}

                        {dept.processes.length === 0 ? (
                            <p className="text-xs text-tertiary italic ml-3">No processes</p>
                        ) : (
                            dept.processes.map((proc) => (
                                <div key={proc.id} className="ml-3 mb-3 pl-3 border-l-2 border-surface-200 dark:border-surface-100">
                                    <p className="text-sm font-medium text-primary">{proc.name || 'Unnamed Process'}</p>
                                    <div className="text-xs text-secondary mt-1 space-y-0.5">
                                        {proc.owner && <p>Owner: {proc.owner}</p>}
                                        {proc.frequency && <p>Frequency: {proc.frequency}</p>}
                                        {proc.volumePerMonth && <p>Volume: {proc.volumePerMonth}/month</p>}
                                        {proc.automationScore > 0 && <p>Automation Score: {proc.automationScore}/5</p>}
                                        {proc.systems && proc.systems.length > 0 && <p>Systems: {proc.systems.join(', ')}</p>}
                                    </div>

                                    {proc.steps.length > 0 && (
                                        <div className="mt-2">
                                            <p className="text-xs font-semibold text-secondary mb-1">Steps ({proc.steps.length}):</p>
                                            <ol className="list-decimal list-inside text-xs text-secondary space-y-0.5">
                                                {proc.steps.map((step) => (
                                                    <li key={step.id}>
                                                        {step.label || 'Unnamed'}
                                                        {step.systemUsed ? ` — ${step.systemUsed}` : ''}{' '}
                                                        <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-semibold ${
                                                            step.isManual
                                                                ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                                                                : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                                                        }`}>
                                                            {step.isManual ? 'Manual' : 'Automated'}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ol>
                                        </div>
                                    )}

                                    {proc.painPoints.length > 0 && (
                                        <div className="mt-2">
                                            <p className="text-xs font-semibold text-secondary mb-1">Pain Points:</p>
                                            <ul className="list-disc list-inside text-xs text-red-500 dark:text-red-400 space-y-0.5">
                                                {proc.painPoints.map((pp) => (
                                                    <li key={pp.id}>{pp.description || '—'}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                ))}
            </Card>

            {/* Global Pain Points */}
            <Card className="mb-4" hover={false}>
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-semibold text-primary">Global Pain Points</h3>
                    <EditButton onClick={() => setStep(4)} />
                </div>
                {globalPainPoints.length === 0 ? (
                    <p className="text-sm text-tertiary italic">None captured</p>
                ) : (
                    <div className="space-y-2">
                        {globalPainPoints.map((gp) => (
                            <div key={gp.id} className="flex items-center justify-between text-sm">
                                <span className="text-primary">{gp.description || '—'}</span>
                                <span className="text-xs font-semibold text-tertiary bg-surface-100 px-2 py-0.5 rounded-md">
                                    {gp.severity}/5
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </Card>

            {/* Tech Stack */}
            <Card className="mb-8" hover={false}>
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-semibold text-primary">Tech Stack</h3>
                    <EditButton onClick={() => setStep(5)} />
                </div>
                {techStack.length === 0 ? (
                    <p className="text-sm text-tertiary italic">None captured</p>
                ) : (
                    <div className="flex flex-wrap gap-2">
                        {techStack.map((tool) => (
                            <div key={tool.id} className="inline-flex items-center gap-1.5 bg-surface-50 border border-surface-200 dark:border-surface-100 rounded-xl px-3 py-1.5">
                                <span className="text-sm font-medium text-primary">{tool.name || '—'}</span>
                                {tool.category && (
                                    <span className="text-[10px] font-semibold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/20 px-1.5 py-0.5 rounded-md">
                                        {tool.category}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </Card>

            {/* Generate Button */}
            {status === 'complete' ? (
                <div className="text-center py-4">
                    <p className="text-tertiary text-sm mb-3">Report Already Generated</p>
                    <Button variant="secondary" onClick={() => navigate('/output')}>
                        View Report
                    </Button>
                </div>
            ) : (
                <Button variant="primary" size="lg" className="w-full !py-4 !text-base" onClick={handleGenerate}>
                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                    Generate Report
                </Button>
            )}
        </div>
    );
}
