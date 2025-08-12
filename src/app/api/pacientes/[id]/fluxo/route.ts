// src/app/api/pacientes/[id]/fluxo/route.ts
import { NextResponse } from 'next/server';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../../../../../lib/firebase';

export async function PATCH(request: Request, context: { params: { id: string } }) {
  try {
    const pacienteId = context.params.id;
    // Agora esperamos receber 'nodes' e também 'edges'
    const { nodes, edges } = await request.json(); 

    if (!pacienteId || !nodes || !edges) {
      return NextResponse.json(
        { message: 'ID do paciente, dados dos nós e das arestas são obrigatórios' },
        { status: 400 }
      );
    }

    const pacienteRef = doc(db, 'pacientes', pacienteId);
    
    // ✅ MUDANÇA: Atualizamos ambos os campos no Firestore
    await updateDoc(pacienteRef, {
      'fluxograma_estado.nodes': nodes,
      'fluxograma_estado.edges': edges, // Adicionamos a atualização das arestas
    });

    return NextResponse.json({ message: 'Fluxograma atualizado com sucesso!' });
    
  } catch (error) {
    console.error('ERRO NA API PATCH:', error);
    return NextResponse.json({ message: 'Erro interno ao salvar' }, { status: 500 });
  }
}