import React from 'react';
import useDiscoveryStore from '../../store/discoveryStore';
import Button from '../ui/Button';

const categoryOptions = [
    { value: 'CRM', label: 'CRM' },
    { value: 'ERP', label: 'ERP' },
    { value: 'Communication', label: 'Communication' },
    { value: 'Finance', label: 'Finance' },
    { value: 'HR', label: 'HR' },
    { value: 'Project Management', label: 'Project Management' },
    { value: 'Custom Built', label: 'Custom Built' },
    { value: 'Other', label: 'Other' },
];

export default function StepTechStack() {
    const techStack = useDiscoveryStore((s) => s.techStack);
    const addTechStack = useDiscoveryStore((s) => s.addTechStack);
    const updateTechStack = useDiscoveryStore((s) => s.updateTechStack);
    const removeTechStack = useDiscoveryStore((s) => s.removeTechStack);

    return (
        <div className="animate-fade-up">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-primary mb-1.5">Tech Stack</h2>
                <p className="text-secondary text-sm">
                    Document the tools and systems the client currently uses.
                </p>
            </div>

            {techStack.length === 0 ? (
                <div className="text-center py-16 animate-fade-in">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-surface-100 flex items-center justify-center">
                        <svg className="w-7 h-7 text-tertiary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <p className="text-sm font-medium text-secondary">No tools added yet.</p>
                </div>
            ) : (
                <div className="overflow-x-auto mb-4 rounded-2xl border border-surface-200 dark:border-surface-100">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left text-xs font-semibold text-secondary bg-surface-50 border-b border-surface-200 dark:border-surface-100">
                                <th className="px-4 py-3">Name</th>
                                <th className="px-4 py-3">Category</th>
                                <th className="px-4 py-3">Notes</th>
                                <th className="px-4 py-3 w-10"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {techStack.map((tool, index) => (
                                <tr key={tool.id} className={`border-b border-surface-200 dark:border-surface-100 last:border-0 transition-colors hover:bg-surface-50/50 ${index % 2 === 0 ? 'bg-surface-0' : 'bg-surface-50/30'}`}>
                                    <td className="px-4 py-2.5">
                                        <input
                                            type="text"
                                            value={tool.name}
                                            onChange={(e) => updateTechStack(tool.id, { name: e.target.value })}
                                            placeholder="Tool name"
                                            className="input-base !py-2 !rounded-lg"
                                        />
                                    </td>
                                    <td className="px-4 py-2.5">
                                        <select
                                            value={tool.category}
                                            onChange={(e) => updateTechStack(tool.id, { category: e.target.value })}
                                            className="input-base !py-2 !rounded-lg"
                                        >
                                            <option value="">Select...</option>
                                            {categoryOptions.map((opt) => (
                                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                                            ))}
                                        </select>
                                    </td>
                                    <td className="px-4 py-2.5">
                                        <input
                                            type="text"
                                            value={tool.notes}
                                            onChange={(e) => updateTechStack(tool.id, { notes: e.target.value })}
                                            placeholder="Notes"
                                            className="input-base !py-2 !rounded-lg"
                                        />
                                    </td>
                                    <td className="px-4 py-2.5">
                                        <button
                                            type="button"
                                            onClick={() => removeTechStack(tool.id)}
                                            className="text-tertiary hover:text-red-500 transition-all duration-200 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                            </svg>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <Button variant="secondary" size="sm" onClick={addTechStack}>
                <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Add Tool
            </Button>
        </div>
    );
}
