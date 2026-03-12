import React, { useMemo, useCallback, useRef } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { toPng } from 'html-to-image';
import { buildFlowchartElements } from './flowchartUtils';
import Button from '../ui/Button';

function ProcessStepNode({ data }) {
  const isManual = data.isManual !== false;
  return (
    <div
      className={`w-[240px] rounded-2xl border-2 p-4 shadow-card transition-shadow hover:shadow-card-hover ${
        isManual
          ? 'bg-amber-50 dark:bg-amber-900/10 border-amber-300 dark:border-amber-600/50'
          : 'bg-green-50 dark:bg-green-900/10 border-green-300 dark:border-green-600/50'
      }`}
    >
      <div className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">
        {data.label}
      </div>
      {data.systemUsed && (
        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 flex items-center gap-1">
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          {data.systemUsed}
        </div>
      )}
      <div className="flex justify-end mt-2">
        <span
          className={`text-[10px] px-2.5 py-0.5 rounded-lg font-bold uppercase tracking-wider ${
            isManual
              ? 'bg-amber-200 dark:bg-amber-800/40 text-amber-800 dark:text-amber-300'
              : 'bg-green-200 dark:bg-green-800/40 text-green-800 dark:text-green-300'
          }`}
        >
          {isManual ? 'Manual' : 'Automated'}
        </span>
      </div>
    </div>
  );
}

const nodeTypes = { processStep: ProcessStepNode };

export default function FlowchartViewer({ process }) {
  const flowRef = useRef(null);

  const { nodes: initialNodes, edges: initialEdges } = useMemo(
    () => buildFlowchartElements(process?.steps || []),
    [process?.steps]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  React.useEffect(() => {
    const { nodes: n, edges: e } = buildFlowchartElements(process?.steps || []);
    setNodes(n);
    setEdges(e);
  }, [process?.steps, setNodes, setEdges]);

  const handleExport = useCallback(async () => {
    if (!flowRef.current) return;
    try {
      const dataUrl = await toPng(flowRef.current, {
        backgroundColor: '#ffffff',
        quality: 1,
      });
      const link = document.createElement('a');
      link.download = `flowchart_${process?.name || 'process'}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Export failed:', err);
    }
  }, [process?.name]);

  if (!process?.steps?.length) {
    return (
      <div className="text-center py-10 text-tertiary">
        <p className="text-sm">No steps defined for this process.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div ref={flowRef} className="h-[500px] rounded-2xl border border-surface-200 dark:border-surface-100 bg-surface-0 overflow-hidden">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          proOptions={{ hideAttribution: true }}
        >
          <MiniMap
            nodeStrokeColor="#a855f7"
            nodeColor={(n) =>
              n.data?.isManual !== false ? '#FEF3C7' : '#D1FAE5'
            }
            className="rounded-xl"
          />
          <Controls className="rounded-xl" />
          <Background color="#e2e8f0" gap={16} />
        </ReactFlow>
      </div>
      <Button variant="secondary" size="sm" onClick={handleExport}>
        <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
        </svg>
        Export as PNG
      </Button>
    </div>
  );
}
