// src/components/Fluxograma.tsx

"use client";
import { useState, useCallback } from 'react';
import ReactFlow, { 
    Controls, 
    Background, 
    applyNodeChanges, 
    applyEdgeChanges, 
    Node, 
    Edge, 
    OnNodesChange, 
    OnEdgesChange, 
    NodeTypes, 
    Connection, 
    addEdge, 
    MarkerType 
} from 'reactflow';
import 'reactflow/dist/style.css';
import CustomNode from '@/components/CustomNode';
import { IFlowNodeData, NodeStatus } from '@/types/fluxograma';

const nodeTypes: NodeTypes = { custom: CustomNode };

// Estilo padrão para as linhas (arestas)
const defaultEdgeOptions = {
  style: {
    strokeWidth: 3,           // Deixa a linha mais grossa
    stroke: '#2D3748',        // Cor azul-acinzentado escuro, como na imagem
  },
  markerEnd: {
    type: MarkerType.ArrowClosed, // Seta fechada e preenchida
    color: '#2D3748',             // Cor da seta igual à da linha
  },
};

interface FluxogramaProps { 
    initialNodesData: Node<IFlowNodeData>[]; 
    initialEdgesData: Edge[]; 
    pacienteId: string; 
}

const Fluxograma = ({ initialNodesData, initialEdgesData, pacienteId }: FluxogramaProps) => {
  const [nodes, setNodes] = useState<Node<IFlowNodeData>[]>(initialNodesData);
  const [edges, setEdges] = useState<Edge[]>(initialEdgesData);

  const saveFluxogramaState = useCallback(async (currentNodes: Node[], currentEdges: Edge[]) => {
    try {
      await fetch(`/api/pacientes/${pacienteId}/fluxo`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes: currentNodes, edges: currentEdges }),
      });
      console.log('Estado do fluxograma salvo com sucesso!');
    } catch (error) {
      console.error('Falha ao salvar o estado do fluxograma:', error);
    }
  }, [pacienteId]);

  const onNodesChange: OnNodesChange = useCallback((changes) => {
    setNodes((currentNodes) => {
      const newNodes = applyNodeChanges(changes, currentNodes);
      if (changes.some(c => c.type === 'remove')) {
        saveFluxogramaState(newNodes, edges);
      }
      return newNodes;
    });
  }, [edges, saveFluxogramaState]);

  const onEdgesChange: OnEdgesChange = useCallback((changes) => {
    setEdges((currentEdges) => {
      const newEdges = applyEdgeChanges(changes, currentEdges);
      if (changes.some(c => c.type === 'remove')) {
        saveFluxogramaState(nodes, newEdges);
      }
      return newEdges;
    });
  }, [nodes, saveFluxogramaState]);

  const onNodeClick = useCallback(async (_event: React.MouseEvent, node: Node<IFlowNodeData>) => {
    const newNodes = nodes.map((n) => {
      if (n.id === node.id) {
        const newStatus = n.data.status === NodeStatus.Completed ? NodeStatus.Pending : NodeStatus.Completed;
        return { ...n, data: { ...n.data, status: newStatus } };
      }
      return n;
    });
    setNodes(newNodes);
    saveFluxogramaState(newNodes, edges);
  }, [nodes, edges, saveFluxogramaState]);

  const onNodeDragStop = useCallback((_event: React.MouseEvent, _node: Node) => {
    setNodes(currentNodes => {
      saveFluxogramaState(currentNodes, edges);
      return currentNodes;
    });
  }, [edges, saveFluxogramaState]);

  const onConnect = useCallback((connection: Connection) => {
    setEdges((currentEdges) => {
      // Adicionamos o tipo 'smoothstep' a todas as novas conexões criadas pelo usuário
      const newEdge = { ...connection, type: 'smoothstep' };
      const newEdges = addEdge(newEdge, currentEdges);
      saveFluxogramaState(nodes, newEdges);
      return newEdges;
    });
  }, [nodes, saveFluxogramaState]);

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      onNodeClick={onNodeClick}
      onNodeDragStop={onNodeDragStop}
      nodeTypes={nodeTypes}
      deleteKeyCode={['Backspace', 'Delete']}
      fitView
      className="bg-slate-50"
      defaultEdgeOptions={defaultEdgeOptions}
    >
      <Controls />
      <Background />
    </ReactFlow>
  );
};

export default Fluxograma;