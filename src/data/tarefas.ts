import type { Tarefa } from '../types/tarefa.js';

// Armazenamento em memória para a atividade. Os dados reiniciam ao reiniciar o servidor.
export let tarefas: Tarefa[] = [
  { id: 1, titulo: 'Estudar Express', concluida: false },
  { id: 2, titulo: 'Praticar TypeScript com Express', concluida: true },
];

let proximoId = 3;

export function criarTarefa(titulo: string): Tarefa {
  const tarefa: Tarefa = { id: proximoId++, titulo, concluida: false };
  tarefas.push(tarefa);
  return tarefa;
}

export function substituirTarefas(novasTarefas: Tarefa[]): void {
  tarefas = novasTarefas;
}