// src/data/fluxo-inicial.ts

import { Node, Edge } from 'reactflow';
import { Assignee, NodeStatus, IFlowNodeData } from '@/types/fluxograma';

export const initialNodes: Node<IFlowNodeData>[] = [
  // --- Linha de Entrada ---
  {
    id: 'lead-novo',
    type: 'custom',
    position: { x: 0, y: 350 },
    data: { label: 'LEAD NOVO', assignee: Assignee.System, status: NodeStatus.Pending },
  },
  {
    id: 'agendor',
    type: 'custom',
    position: { x: 0, y: 450 },
    data: { label: 'AGENDOR', assignee: Assignee.System, status: NodeStatus.Pending },
  },

  // --- Coluna Acolhimento ---
  {
    id: 'acolhimento',
    type: 'custom',
    position: { x: 250, y: 350 },
    data: { label: 'ACOLHIMENTO', assignee: Assignee.System, status: NodeStatus.Pending },
  },
  {
    id: 'anna-profissional',
    type: 'custom',
    position: { x: 250, y: 250 },
    data: { label: 'ANNA + PROFISSIONAL DA ÁREA', assignee: Assignee.AnnaPaula, status: NodeStatus.Pending },
  },
  {
    id: 'indicacao-clinica',
    type: 'custom',
    position: { x: 250, y: 125 },
    data: { label: 'INDICAÇÃO CLÍNICA COM HRS PARA ORÇAMENTO, Q.H E PROFISSIONAL DE PREEF', assignee: Assignee.AnnaPaula, status: NodeStatus.Pending },
  },
  {
    id: 'dados-comercial',
    type: 'custom',
    position: { x: 250, y: 0 },
    data: { label: 'DADOS PARA O COMERCIAL', assignee: Assignee.AnnaPaula, status: NodeStatus.Pending },
  },

  // --- Coluna Grupo e Avaliação ---
  {
    id: 'grupo-acolhimento',
    type: 'custom',
    position: { x: 500, y: 125 },
    data: { label: 'GRUPO DO ACOLHIMENTO', assignee: Assignee.AnnaPaula, status: NodeStatus.Pending },
  },
  {
    id: 'se-tera-avaliacao',
    type: 'custom',
    position: { x: 500, y: 0 },
    data: { label: 'SE TERÁ AVALIAÇÃO', assignee: Assignee.AnnaPaula, status: NodeStatus.Pending },
  },

  // --- Coluna Prévia e Orçamento ---
  {
    id: 'avisar-profissional',
    type: 'custom',
    position: { x: 750, y: 200 },
    data: { label: 'AVISAR PROFISSIONAL', assignee: Assignee.System, status: NodeStatus.Pending },
  },
  {
    id: 'previa-horario',
    type: 'custom',
    position: { x: 750, y: 350 },
    data: { label: 'PRÉVIA DO HORÁRIO', assignee: Assignee.System, status: NodeStatus.Pending },
  },
  {
    id: 'orcamento-ate-2h',
    type: 'custom',
    position: { x: 750, y: 450 },
    data: { label: 'ORÇAMENTO EM ATÉ 2H', assignee: Assignee.System, status: NodeStatus.Pending },
  },
  {
    id: 'convencional-pacote',
    type: 'custom',
    position: { x: 750, y: 550 },
    data: { label: 'CONVENCIONAL > PACOTE > ÚLTIMO CASO: JULIA', assignee: Assignee.Yasmin, status: NodeStatus.Pending },
  },
  
  // --- Coluna Fechamento ---
  {
    id: 'fechamento',
    type: 'custom',
    position: { x: 1000, y: 350 },
    data: { label: 'FECHAMENTO', assignee: Assignee.System, status: NodeStatus.Pending },
  },

  // --- Coluna Pós-Fechamento ---
  {
    id: 'apurar-feedback',
    type: 'custom',
    position: { x: 1000, y: 200 },
    data: { label: 'APURAR FEEDBACK', assignee: Assignee.System, status: NodeStatus.Pending },
  },
  {
    id: 'solicitar-preenchimento',
    type: 'custom',
    position: { x: 1250, y: 200 },
    data: { label: 'SOLICITAR PREENCHIMENTO NOVAMENTE', assignee: Assignee.System, status: NodeStatus.Pending },
  },
  {
    id: 'anamnese',
    type: 'custom',
    position: { x: 1250, y: 350 },
    data: { label: 'ANAMNESE (48H PARA RESPOSTA)', assignee: Assignee.System, status: NodeStatus.Pending },
  },
  {
    id: 'salvar-pasta',
    type: 'custom',
    position: { x: 1250, y: 500 },
    data: { label: 'SALVAR NA PASTA DO ACOLHIMENTO', assignee: Assignee.Iago, status: NodeStatus.Pending },
  },
  
  // --- Coluna Contrato e Final ---
  {
    id: 'enviar-profissional',
    type: 'custom',
    position: { x: 1500, y: 350 },
    data: { label: 'Anamnese + QH + Data Início + Avaliação? -> Enviar p/ profissional', assignee: Assignee.System, status: NodeStatus.Pending },
  },
  {
    id: 'montar-contrato',
    type: 'custom',
    position: { x: 1500, y: 550 },
    data: { label: 'MONTAR CONTRATO (24H ANTES DO INÍCIO)', assignee: Assignee.Yasmin, status: NodeStatus.Pending },
  },

  // --- Linha de Onboarding (embaixo) ---
  {
    id: 'inicio',
    type: 'custom',
    position: { x: 250, y: 800 },
    data: { label: 'INÍCIO', assignee: Assignee.System, status: NodeStatus.Pending },
  },
  {
    id: 'entregar-brinde',
    type: 'custom',
    position: { x: 250, y: 900 },
    data: { label: 'ENTREGAR BRINDE + ENVELOPE COM CONTRATO', assignee: Assignee.System, status: NodeStatus.Pending },
  },
  {
    id: 'criacao-grupo-wpp',
    type: 'custom',
    position: { x: 500, y: 800 },
    data: { label: 'CRIAÇÃO DO GRUPO DO WPP', assignee: Assignee.Iago, status: NodeStatus.Pending },
  },
  {
    id: 'pasta-do-drive',
    type: 'custom',
    position: { x: 500, y: 900 },
    data: { label: 'PASTA DO DRIVE', assignee: Assignee.Iago, status: NodeStatus.Pending },
  },
  {
    id: 'applimed-qh-drive',
    type: 'custom',
    position: { x: 500, y: 1000 },
    data: { label: 'APPLIMED+ QH DRIVE', assignee: Assignee.System, status: NodeStatus.Pending },
  },
  {
    id: 'mandar-termo',
    type: 'custom',
    position: { x: 750, y: 800 },
    data: { label: 'MANDAR TERMO, FIXAR REGULAMENTO E QH', assignee: Assignee.Jordan, status: NodeStatus.Pending },
  },
];


// Array com todas as ARESTAS (as setas) que conectam os nós
export const initialEdges: Edge[] = [
  { id: 'e1', source: 'lead-novo', target: 'acolhimento', type: 'smoothstep' },
  { id: 'e2', source: 'acolhimento', target: 'anna-profissional', type: 'smoothstep' },
  { id: 'e3', source: 'anna-profissional', target: 'indicacao-clinica', type: 'smoothstep' },
  { id: 'e4', source: 'indicacao-clinica', target: 'dados-comercial', type: 'smoothstep' },
  { id: 'e5', source: 'dados-comercial', target: 'se-tera-avaliacao', type: 'smoothstep' },
  { id: 'e6', source: 'se-tera-avaliacao', target: 'grupo-acolhimento', type: 'smoothstep' },
  { id: 'e7', source: 'grupo-acolhimento', target: 'avisar-profissional', type: 'smoothstep' },
  { id: 'e8', source: 'acolhimento', target: 'previa-horario', type: 'smoothstep' },
  { id: 'e9', source: 'previa-horario', target: 'avisar-profissional', type: 'smoothstep' },
  { id: 'e10', source: 'previa-horario', target: 'orcamento-ate-2h', type: 'smoothstep' },
  { id: 'e11', source: 'orcamento-ate-2h', target: 'convencional-pacote', type: 'smoothstep' },
  { id: 'e12', source: 'previa-horario', target: 'fechamento', type: 'smoothstep' },
  { id: 'e13', source: 'fechamento', target: 'apurar-feedback', label: 'NÃO', type: 'smoothstep' },
  { id: 'e14', source: 'apurar-feedback', target: 'solicitar-preenchimento', type: 'smoothstep' },
  { id: 'e15', source: 'fechamento', target: 'anamnese', label: 'SIM', type: 'smoothstep' },
  { id: 'e16', source: 'fechamento', target: 'salvar-pasta', type: 'smoothstep' },
  { id: 'e17', source: 'anamnese', target: 'solicitar-preenchimento', type: 'smoothstep' },
  { id: 'e18', source: 'anamnese', target: 'enviar-profissional', type: 'smoothstep' },
  { id: 'e19', source: 'salvar-pasta', target: 'montar-contrato', type: 'smoothstep' },
  { id: 'e20', source: 'montar-contrato', target: 'inicio', type: 'smoothstep' },
  { id: 'e21', source: 'inicio', target: 'entregar-brinde', type: 'smoothstep' },
  { id: 'e22', source: 'inicio', target: 'criacao-grupo-wpp', type: 'smoothstep', style: { strokeWidth: 5 } },
  { id: 'e23', source: 'criacao-grupo-wpp', target: 'pasta-do-drive', type: 'smoothstep' },
  { id: 'e24', source: 'pasta-do-drive', target: 'applimed-qh-drive', type: 'smoothstep' },
  { id: 'e25', source: 'criacao-grupo-wpp', target: 'mandar-termo', type: 'smoothstep' },
  { id: 'e26', source: 'salvar-pasta', target: 'inicio', type: 'smoothstep', animated: true },
];