// src/app/page.tsx
"use client"; // ESSENCIAL: Transforma esta página em um Componente de Cliente

import { useState, useEffect } from 'react';
import Link from "next/link";
import { useRouter } from 'next/navigation';

// Interface para tipar os dados do paciente
interface Paciente {
  id: string;
  nome: string;
  data_criacao: string;
}

export default function PaginaPrincipal() {
  const [listaDePacientes, setListaDePacientes] = useState<Paciente[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Paciente | null>(null);
  const [novoNome, setNovoNome] = useState("");
  
  const router = useRouter();

  // Função para buscar os dados da nossa nova API
  const fetchPacientes = async () => {
    setIsLoading(true);
    const response = await fetch('/api/pacientes');
    const data = await response.json();
    const pacientesFormatados = data.map((p: any) => ({
      ...p,
      data_criacao: new Date(p.data_criacao).toLocaleDateString('pt-BR')
    }));
    setListaDePacientes(pacientesFormatados);
    setIsLoading(false);
  };

  // useEffect para buscar os dados quando a página carrega
  useEffect(() => {
    fetchPacientes();
  }, []);

  // Função para lidar com a criação de um novo paciente
  const handleCreateNewPatient = async () => {
    const nome = prompt("Digite o nome do novo paciente:", "Novo Paciente");
    if (nome) {
      await fetch('/api/pacientes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome }),
      });
      fetchPacientes(); // Re-busca a lista para mostrar o novo paciente
    }
  };
  
  // Funções para o modal de edição
  const handleEditClick = (paciente: Paciente) => {
    setEditingPatient(paciente);
    setNovoNome(paciente.nome);
    setIsModalOpen(true);
  };

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPatient) return;

    await fetch(`/api/pacientes/${editingPatient.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome: novoNome }),
    });

    setIsModalOpen(false);
    setEditingPatient(null);
    fetchPacientes(); // Re-busca a lista para mostrar o nome atualizado
  };

  return (
    <>
      {/* O Modal de Edição (só aparece quando isModalOpen é true) */}
      {isModalOpen && editingPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center">
          <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">Editar Nome do Paciente</h2>
            <form onSubmit={handleSaveName}>
              <label htmlFor="nomePaciente" className="block text-sm font-medium text-gray-700">
                Nome
              </label>
              <input
                type="text"
                id="nomePaciente"
                value={novoNome}
                onChange={(e) => setNovoNome(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
              <div className="mt-6 flex justify-end space-x-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300">
                  Cancelar
                </button>
                <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Página Principal */}
      <main className="bg-slate-100 min-h-screen w-full flex flex-col items-center p-4 sm:p-8">
        <div className="w-full max-w-4xl mx-auto text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-800">Painel de Pacientes</h1>
          <p className="text-slate-500 mt-2">Casa Libelle - Terapias Integradas</p>
        </div>

        <div className="w-full max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6 sm:p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-slate-700">Lista de Pacientes</h2>
            {/* Botão de Criar Novo Paciente */}
            <button
              onClick={handleCreateNewPatient}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
              <span>Novo Paciente</span>
            </button>
          </div>
          
          <ul className="space-y-4">
            {isLoading ? <p>Carregando pacientes...</p> : listaDePacientes.map((paciente) => (
              <li key={paciente.id} className="bg-white border border-slate-200 rounded-lg p-1 group">
                <div className="flex items-center justify-between">
                  <Link href={`/pacientes/${paciente.id}`} className="flex-grow p-4">
                    <p className="font-semibold text-lg text-indigo-700">{paciente.nome}</p>
                    <p className="text-sm text-slate-500 mt-1">Criado em: {paciente.data_criacao}</p>
                  </Link>
                  {/* Botão de Editar */}
                  <button onClick={() => handleEditClick(paciente)} className="p-2 mr-3 rounded-md hover:bg-slate-200 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500" viewBox="0 0 20 20" fill="currentColor"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" /></svg>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}