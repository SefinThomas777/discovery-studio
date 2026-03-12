import React, { useState, useMemo } from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    useSortable,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import useDiscoveryStore from '../../store/discoveryStore';
import Input from '../ui/Input';
import Select from '../ui/Select';
import TagInput from '../ui/TagInput';
import StarRating from '../ui/StarRating';
import Button from '../ui/Button';
import Card from '../ui/Card';

function SortableStep({ step, departmentId, processId }) {
    const updateStep = useDiscoveryStore((s) => s.updateStep);
    const removeStep = useDiscoveryStore((s) => s.removeStep);

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: step.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="bg-surface-50 rounded-xl p-4 border border-surface-200 dark:border-surface-100 transition-shadow hover:shadow-card"
        >
            <div className="flex items-start gap-3">
                <button
                    type="button"
                    {...attributes}
                    {...listeners}
                    className="mt-1 text-tertiary hover:text-secondary cursor-grab active:cursor-grabbing transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                    </svg>
                </button>

                <div className="flex-1 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input
                            type="text"
                            value={step.label}
                            onChange={(e) => updateStep(departmentId, processId, step.id, { label: e.target.value })}
                            placeholder="Step label *"
                            className={`input-base ${step.label.trim() === '' ? '!border-red-400 dark:!border-red-500/50' : ''}`}
                        />
                        <input
                            type="text"
                            value={step.systemUsed}
                            onChange={(e) => updateStep(departmentId, processId, step.id, { systemUsed: e.target.value })}
                            placeholder="System used"
                            className="input-base"
                        />
                    </div>
                    <textarea
                        value={step.description}
                        onChange={(e) => updateStep(departmentId, processId, step.id, { description: e.target.value })}
                        placeholder="Step description"
                        rows={2}
                        className="input-base resize-none"
                    />
                    <div className="flex items-center gap-3">
                        <label className="text-xs font-medium text-secondary">Type:</label>
                        <button
                            type="button"
                            onClick={() => updateStep(departmentId, processId, step.id, { isManual: !step.isManual })}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                                step.isManual ? 'bg-amber-400 dark:bg-amber-500' : 'bg-green-500 dark:bg-green-600'
                            }`}
                        >
                            <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
                                    step.isManual ? 'translate-x-1' : 'translate-x-6'
                                }`}
                            />
                        </button>
                        <span className={`text-xs font-semibold ${
                            step.isManual ? 'text-amber-600 dark:text-amber-400' : 'text-green-600 dark:text-green-400'
                        }`}>
                            {step.isManual ? 'Manual' : 'Automated'}
                        </span>
                    </div>
                    {step.label.trim() === '' && (
                        <p className="text-xs text-red-500 dark:text-red-400 animate-fade-in">Step label is required</p>
                    )}
                </div>

                <button
                    type="button"
                    onClick={() => {
                        if (window.confirm('Delete this step?')) {
                            removeStep(departmentId, processId, step.id);
                        }
                    }}
                    className="text-tertiary hover:text-red-500 transition-all duration-200 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                </button>
            </div>
        </div>
    );
}

export default function StepProcessDetail() {
    const departments = useDiscoveryStore((s) => s.departments);
    const updateProcess = useDiscoveryStore((s) => s.updateProcess);
    const addStep = useDiscoveryStore((s) => s.addStep);
    const reorderSteps = useDiscoveryStore((s) => s.reorderSteps);
    const addProcessPainPoint = useDiscoveryStore((s) => s.addProcessPainPoint);
    const removeProcessPainPoint = useDiscoveryStore((s) => s.removeProcessPainPoint);
    const updateProcessPainPoint = useDiscoveryStore((s) => s.updateProcessPainPoint);

    const allProcesses = useMemo(() => {
        const result = [];
        departments.forEach((dept) => {
            dept.processes.forEach((proc) => {
                result.push({ departmentId: dept.id, departmentName: dept.name, process: proc });
            });
        });
        return result;
    }, [departments]);

    const [selectedIndex, setSelectedIndex] = useState(0);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    if (allProcesses.length === 0) {
        return (
            <div className="text-center py-16 text-tertiary">
                <p className="text-sm">No processes available. Go back and add processes first.</p>
            </div>
        );
    }

    const current = allProcesses[selectedIndex] || allProcesses[0];
    const { departmentId, process } = current;

    const frequencyOptions = [
        { value: 'Daily', label: 'Daily' },
        { value: 'Weekly', label: 'Weekly' },
        { value: 'Monthly', label: 'Monthly' },
        { value: 'Ad-hoc', label: 'Ad-hoc' },
    ];

    const handleDragEnd = (event) => {
        const { active, over } = event;
        if (active.id !== over?.id) {
            const oldIndex = process.steps.findIndex((s) => s.id === active.id);
            const newIndex = process.steps.findIndex((s) => s.id === over.id);
            const newSteps = arrayMove(process.steps, oldIndex, newIndex);
            reorderSteps(departmentId, process.id, newSteps);
        }
    };

    return (
        <div className="animate-fade-up">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-primary mb-1.5">Process Detail</h2>
                <p className="text-secondary text-sm">Configure details for each process.</p>
            </div>

            {/* Process selector pills */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {allProcesses.map((item, idx) => (
                    <button
                        key={item.process.id}
                        onClick={() => setSelectedIndex(idx)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                            idx === selectedIndex
                                ? 'bg-brand-gradient text-white shadow-glow'
                                : 'bg-surface-100 text-secondary hover:bg-surface-200'
                        }`}
                    >
                        {item.departmentName || 'Dept'} &rarr; {item.process.name || 'Process'}
                    </button>
                ))}
            </div>

            <div className="space-y-6">
                {/* Process meta */}
                <Card hover={false}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-primary mb-1.5">
                                Process Description
                            </label>
                            <textarea
                                value={process.description}
                                onChange={(e) => updateProcess(departmentId, process.id, { description: e.target.value })}
                                placeholder="Describe the process"
                                rows={3}
                                className="input-base resize-none"
                            />
                        </div>

                        <Input
                            label="Process Owner"
                            value={process.owner}
                            onChange={(e) => updateProcess(departmentId, process.id, { owner: e.target.value })}
                            placeholder="Who owns this process?"
                        />

                        <Select
                            label="Frequency"
                            value={process.frequency}
                            onChange={(e) => updateProcess(departmentId, process.id, { frequency: e.target.value })}
                            options={frequencyOptions}
                        />

                        <Input
                            label="Volume Per Month"
                            type="number"
                            value={process.volumePerMonth}
                            onChange={(e) => updateProcess(departmentId, process.id, { volumePerMonth: e.target.value })}
                            placeholder="e.g. 500"
                            min="0"
                        />
                    </div>

                    <div className="mt-2">
                        <label className="block text-sm font-medium text-primary mb-1.5">
                            Systems Used
                        </label>
                        <TagInput
                            value={process.systems || []}
                            onChange={(newSystems) => updateProcess(departmentId, process.id, { systems: newSystems })}
                            placeholder="Type system name and press Enter"
                        />
                    </div>

                    <StarRating
                        label="Automation Potential"
                        value={process.automationScore}
                        onChange={(val) => updateProcess(departmentId, process.id, { automationScore: val })}
                    />
                </Card>

                {/* Process Steps */}
                <Card hover={false}>
                    <h3 className="text-lg font-semibold text-primary mb-4">
                        Process Steps
                    </h3>

                    {process.steps.length === 0 ? (
                        <p className="text-sm text-tertiary mb-4">
                            No steps added yet. Add steps to define the process flow.
                        </p>
                    ) : (
                        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                            <SortableContext items={process.steps.map((s) => s.id)} strategy={verticalListSortingStrategy}>
                                <div className="space-y-3 mb-4">
                                    {process.steps.map((step) => (
                                        <SortableStep
                                            key={step.id}
                                            step={step}
                                            departmentId={departmentId}
                                            processId={process.id}
                                        />
                                    ))}
                                </div>
                            </SortableContext>
                        </DndContext>
                    )}

                    <Button variant="secondary" size="sm" onClick={() => addStep(departmentId, process.id)}>
                        <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                        Add Step
                    </Button>
                </Card>

                {/* Process Pain Points */}
                <Card hover={false}>
                    <h3 className="text-lg font-semibold text-primary mb-4">
                        Process Pain Points
                    </h3>

                    {process.painPoints.length === 0 ? (
                        <p className="text-sm text-tertiary mb-4">
                            No pain points captured for this process.
                        </p>
                    ) : (
                        <div className="space-y-2.5 mb-4">
                            {process.painPoints.map((pp) => (
                                <div key={pp.id} className="flex items-center gap-2">
                                    <input
                                        type="text"
                                        value={pp.description}
                                        onChange={(e) => updateProcessPainPoint(departmentId, process.id, pp.id, e.target.value)}
                                        placeholder="Describe the pain point"
                                        className="input-base flex-1"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeProcessPainPoint(departmentId, process.id, pp.id)}
                                        className="text-tertiary hover:text-red-500 transition-all duration-200 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    <Button variant="secondary" size="sm" onClick={() => addProcessPainPoint(departmentId, process.id)}>
                        <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                        Add Pain Point
                    </Button>
                </Card>
            </div>
        </div>
    );
}
