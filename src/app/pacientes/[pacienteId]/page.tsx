// src/app/pacientes/[pacienteId]/page.tsx
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase"; 
import { initialNodes, initialEdges } from "@/data/fluxo-inicial"; // Importamos também initialEdges
import Fluxograma from "@/components/Fluxograma";
import { IFlowNodeData } from "@/types/fluxograma";
import { Node, Edge } from "reactflow";

// ✅ MUDANÇA: A função agora retorna um objeto com nós e arestas
async function getFluxogramaData(pacienteId: string): Promise<{ nodes: Node<IFlowNodeData>[], edges: Edge[] }> {
  const pacienteRef = doc(db, "pacientes", pacienteId);
  const docSnap = await getDoc(pacienteRef);

  if (docSnap.exists()) {
    const data = docSnap.data();
    // Carrega os nós E as arestas salvos
    const nodes = data.fluxograma_estado?.nodes || initialNodes;
    const edges = data.fluxograma_estado?.edges || initialEdges;
    console.log(`Dados para ${pacienteId} carregados do Firestore!`);
    return { nodes, edges };
  }
  
  console.log(`Criando novo fluxograma para o paciente: ${pacienteId}`);
  await setDoc(docSnap.ref, {
    nome: `Paciente ${pacienteId}`, data_criacao: new Date(),
    fluxograma_estado: { nodes: initialNodes, edges: initialEdges }, // Salva também as arestas iniciais
  }, { merge: true }); 
  
  return { nodes: initialNodes, edges: initialEdges };
}

export default async function PaginaDoPaciente({ params }: { params: { pacienteId: string } }) {
  const { pacienteId } = params;
  // ✅ MUDANÇA: Recebemos o objeto com nós e arestas
  const { nodes, edges } = await getFluxogramaData(pacienteId);

  return (
    <main className="w-screen h-screen">
      <h1 className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-md font-bold text-gray-800">
        Fluxograma do Paciente: {pacienteId}
      </h1>
      {/* ✅ MUDANÇA: Passamos ambos como props para o componente */}
      <Fluxograma initialNodesData={nodes} initialEdgesData={edges} pacienteId={pacienteId} />
    </main>
  );
}