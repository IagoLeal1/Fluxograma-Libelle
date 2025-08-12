import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { IFlowNodeData, Assignee, NodeStatus } from '../types/fluxograma';

// Voltando para as cores padrão e seguras do Tailwind
const assigneeColors: Record<Assignee, string> = {
  [Assignee.AnnaPaula]: 'bg-yellow-200 border-2 border-yellow-400',
  [Assignee.Jordan]:   'bg-orange-200 border-2 border-orange-400',
  [Assignee.Yasmin]:    'bg-red-200 border-2 border-red-400',
  [Assignee.Iago]:      'bg-green-200 border-2 border-green-400',
  [Assignee.System]:    'bg-blue-200 border-2 border-blue-400', // Azul padrão para Sistema
};

const handleBaseStyle = "w-2.5 h-2.5 bg-white border-2 rounded-full transition-all";

const CustomNode = ({ data, isConnectable }: NodeProps<IFlowNodeData>) => {
  const isCompleted = data.status === NodeStatus.Completed;
  const sourceHandleStyle = isConnectable ? `${handleBaseStyle} border-blue-400 hover:bg-blue-500` : `${handleBaseStyle} border-slate-200`;
  const targetHandleStyle = isConnectable ? `${handleBaseStyle} border-green-400 hover:bg-green-500` : `${handleBaseStyle} border-slate-200`;

  return (
    <div className={`p-3 shadow-md rounded-md relative ${assigneeColors[data.assignee]} ${isCompleted ? 'opacity-40' : 'opacity-100'} transition-all duration-300`} style={{ width: 200, minHeight: 80 }}>
      <Handle type="target" position={Position.Top} className={targetHandleStyle} isConnectable={isConnectable} style={{ left: '35%' }} />
      <Handle type="source" position={Position.Top} className={sourceHandleStyle} isConnectable={isConnectable} style={{ left: '65%' }} />
      <Handle type="target" position={Position.Right} className={targetHandleStyle} isConnectable={isConnectable} style={{ top: '35%' }} />
      <Handle type="source" position={Position.Right} className={sourceHandleStyle} isConnectable={isConnectable} style={{ top: '65%' }} />
      <Handle type="target" position={Position.Bottom} className={targetHandleStyle} isConnectable={isConnectable} style={{ left: '35%' }} />
      <Handle type="source" position={Position.Bottom} className={sourceHandleStyle} isConnectable={isConnectable} style={{ left: '65%' }} />
      <Handle type="target" position={Position.Left} className={targetHandleStyle} isConnectable={isConnectable} style={{ top: '35%' }} />
      <Handle type="source" position={Position.Left} className={sourceHandleStyle} isConnectable={isConnectable} style={{ top: '65%' }} />
      <div className="flex items-center justify-center h-full text-center">
        <p className="text-sm font-semibold text-gray-800">{data.label}</p>
      </div>
      {isCompleted && (<div className="absolute top-1 right-1 bg-green-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">✓</div>)}
    </div>
  );
};
export default memo(CustomNode);