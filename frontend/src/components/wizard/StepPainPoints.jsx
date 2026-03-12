import React from 'react';
import useDiscoveryStore from '../../store/discoveryStore';
import Button from '../ui/Button';
import Card from '../ui/Card';

export default function StepPainPoints() {
    const globalPainPoints = useDiscoveryStore((s) => s.globalPainPoints);
    const addGlobalPainPoint = useDiscoveryStore((s) => s.addGlobalPainPoint);
    const updateGlobalPainPoint = useDiscoveryStore((s) => s.updateGlobalPainPoint);
    const removeGlobalPainPoint = useDiscoveryStore((s) => s.removeGlobalPainPoint);

    return (
        <div className="animate-fade-up">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-primary mb-1.5">Global Pain Points</h2>
                <p className="text-secondary text-sm">
                    Capture any pain points that span across departments or are not tied to a specific process.
                </p>
            </div>

            {globalPainPoints.length === 0 ? (
                <div className="text-center py-16 animate-fade-in">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-surface-100 flex items-center justify-center">
                        <svg className="w-7 h-7 text-tertiary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                        </svg>
                    </div>
                    <p className="text-sm font-medium text-secondary">No global pain points added yet.</p>
                </div>
            ) : (
                <div className="space-y-3 mb-4">
                    {globalPainPoints.map((gp) => (
                        <Card key={gp.id}>
                            <div className="flex items-start gap-4">
                                <div className="flex-1">
                                    <input
                                        type="text"
                                        value={gp.description}
                                        onChange={(e) => updateGlobalPainPoint(gp.id, { description: e.target.value })}
                                        placeholder="Describe the pain point"
                                        className="input-base mb-3"
                                    />
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-medium text-secondary">Severity:</span>
                                        {[1, 2, 3, 4, 5].map((level) => (
                                            <button
                                                key={level}
                                                type="button"
                                                onClick={() => updateGlobalPainPoint(gp.id, { severity: level })}
                                                className={`w-8 h-8 rounded-xl text-xs font-bold transition-all duration-200 ${
                                                    gp.severity === level
                                                        ? 'bg-brand-gradient text-white shadow-glow'
                                                        : 'bg-surface-100 text-secondary hover:bg-surface-200'
                                                }`}
                                            >
                                                {level}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => removeGlobalPainPoint(gp.id)}
                                    className="text-tertiary hover:text-red-500 transition-all duration-200 p-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                    </svg>
                                </button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            <Button variant="secondary" size="sm" onClick={addGlobalPainPoint}>
                <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Add Pain Point
            </Button>
        </div>
    );
}
