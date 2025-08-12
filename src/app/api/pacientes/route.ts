// src/app/api/pacientes/route.ts
import { NextResponse } from 'next/server';
import { collection, getDocs, addDoc, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { initialNodes } from '@/data/fluxo-inicial';

// FUNÇÃO GET para listar todos os pacientes
export async function GET() {
  try {
    const pacientesRef = collection(db, "pacientes");
    const q = query(pacientesRef, orderBy("data_criacao", "desc"));
    const querySnapshot = await getDocs(q);
    
    const pacientes = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      data_criacao: doc.data().data_criacao.toDate(),
    }));
    
    return NextResponse.json(pacientes);
  } catch (error) {
    console.error("Erro ao listar pacientes: ", error);
    return NextResponse.json({ error: "Falha ao buscar dados" }, { status: 500 });
  }
}

// FUNÇÃO POST para criar um novo paciente
export async function POST(request: Request) {
  try {
    const { nome } = await request.json();

    const novoPaciente = await addDoc(collection(db, "pacientes"), {
      nome: nome || "Novo Paciente",
      data_criacao: new Date(),
      fluxograma_estado: {
        nodes: initialNodes,
      },
    });

    return NextResponse.json({ id: novoPaciente.id, message: "Paciente criado com sucesso" }, { status: 201 });
  } catch (error) {
    console.error("Erro ao criar paciente: ", error);
    return NextResponse.json({ error: "Falha ao criar paciente" }, { status: 500 });
  }
}