import React, { useState } from 'react';
import useDiscoveryStore from '../../store/discoveryStore';
import Card from '../ui/Card';
import Button from '../ui/Button';

export default function StepProcesses() {
    const departments = useDiscoveryStore((s) => s.departments);
    const addProcess = useDiscoveryStore((s) => s.addProcess);
    const updateProcess = useDiscoveryStore((s) => s.updateProcess);
    const removeProcess = useDiscoveryStore((s) => s.removeProcess);
    const setStep = useDiscoveryStore((s) => s.setStep);

    const [activeTab, setActiveTab] = useState(0);

    if (departments.length === 0) {
        return (
            <div className="text-center py-16 text-tertiary">
                <p className="text-sm">No departments available. Go back and add departments first.</p>
            </div>
        );
    }

    const currentDept = departments[activeTab] || departments[0];

    return (
        <div className="animate-fade-up">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-primary mb-1.5">Processes</h2>
                <p className="text-secondary text-sm">
                    Define the business processes within each department.
                </p>
            </div>

            {/* Tab bar */}
            <div className="flex gap-1 mb-6 overflow-x-auto pb-px">
                {departments.map((dept, idx) => (
                    <button
                        key={dept.id}
                        onClick={() => setActiveTab(idx)}
                        className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-all duration-200 border-b-2 ${
                            idx === activeTab
                                ? 'border-brand-500 text-brand-600 dark:text-brand-400'
                                : 'border-transparent text-tertiary hover:text-secondary'
                        }`}
                    >
                        {dept.name || `Department ${idx + 1}`}
                    </button>
                ))}
            </div>

            {/* Process list */}
            <div className="space-y-3 mb-4">
                {currentDept.processes.length === 0 ? (
                    <div className="text-center py-14 text-tertiary animate-fade-in">
                        <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-surface-100 flex items-center justify-center">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                            </svg>
                        </div>
                        <p className="text-sm font-medium">No processes added for this department yet.</p>
                    </div>
                ) : (
                    currentDept.processes.map((proc) => (
                        <Card key={proc.id}>
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex-1">
                                    <input
                                        type="text"
                                        value={proc.name}
                                        onChange={(e) => updateProcess(currentDept.id, proc.id, { name: e.target.value })}
                                        placeholder="Process name *"
                                        className={`w-full text-base font-semibold bg-transparent border-b-2 ${
                                            proc.name.trim() === '' ? 'border-red-300 dark:border-red-500/50' : 'border-surface-200 dark:border-surface-100'
                                        } focus:border-brand-500 focus:outline-none pb-1.5 transition-colors text-primary`}
                                    />
                                    {proc.name.trim() === '' && (
                                        <p className="text-xs text-red-500 dark:text-red-400 mt-1 animate-fade-in">Process name is required</p>
                                    )}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="secondary" size="sm" onClick={() => setStep(3)}>
                                        Configure
                                        <svg className="w-3.5 h-3.5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </Button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (window.confirm('Delete this process?')) {
                                                removeProcess(currentDept.id, proc.id);
                                            }
                                        }}
                                        className="text-tertiary hover:text-red-500 transition-all duration-200 p-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </Card>
                    ))
                )}
            </div>

            <Button variant="secondary" size="sm" onClick={() => addProcess(currentDept.id)}>
                <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Add Process
            </Button>
        </div>
    );
}
