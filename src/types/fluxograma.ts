// src/types/fluxograma.ts
export enum Assignee {
  AnnaPaula = 'ANNA_PAULA', Jordan = 'JORDAN', Yasmin = 'YASMIN',
  Iago = 'IAGO', System = 'SYSTEM',
}
export enum NodeStatus {
  Pending = 'PENDING', Completed = 'COMPLETED', Skipped = 'SKIPPED',
}
export interface IFlowNodeData {
  label: string; assignee: Assignee; status: NodeStatus;
}