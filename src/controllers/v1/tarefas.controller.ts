import type { Request, Response } from 'express';
import { criarTarefa, tarefas, substituirTarefas } from '../../data/tarefas.js';
import type { AtualizarTarefa, NovaTarefa, SubstituirTarefa, Tarefa } from '../../types/tarefa.js';

const NAO_ENCONTRADA = { erro: 'Tarefa não encontrada' };

type ReqId = Request<{ id: string }>;
type ReqFiltro = Request<{}, {}, {}, { concluida?: string }>;
type ReqCriar = Request<{}, {}, NovaTarefa>;
type ReqAtualizar = Request<{ id: string }, {}, AtualizarTarefa>;
type ReqSubstituir = Request<{ id: string }, {}, SubstituirTarefa>;

export function listar(req: ReqFiltro, res: Response): void {
  const { concluida } = req.query;
  if (concluida === undefined) {
    res.json(tarefas);
    return;
  }
  const filtro = concluida === 'true';
  res.json(tarefas.filter((tarefa) => tarefa.concluida === filtro));
}

export function buscarPorId(req: ReqId, res: Response): void {
  const tarefa = tarefas.find((item) => item.id === Number(req.params.id));
  if (!tarefa) {
    res.status(404).json(NAO_ENCONTRADA);
    return;
  }
  res.json(tarefa);
}

export function criar(req: ReqCriar, res: Response): void {
  const { titulo } = req.body ?? {};
  if (typeof titulo !== 'string' || titulo.trim() === '') {
    res.status(400).json({ erro: 'titulo é obrigatório e deve ser um texto' });
    return;
  }
  res.status(201).json(criarTarefa(titulo.trim()));
}

export function substituir(req: ReqSubstituir, res: Response): void {
  const id = Number(req.params.id);
  const { titulo, concluida } = req.body ?? {};
  if (typeof titulo !== 'string' || titulo.trim() === '' || typeof concluida !== 'boolean') {
    res.status(400).json({ erro: 'titulo (string) e concluida (boolean) são obrigatórios' });
    return;
  }
  const indice = tarefas.findIndex((tarefa) => tarefa.id === id);
  if (indice < 0) {
    res.status(404).json(NAO_ENCONTRADA);
    return;
  }
  const atualizada: Tarefa = { id, titulo: titulo.trim(), concluida };
  const novaLista = [...tarefas];
  novaLista[indice] = atualizada;
  substituirTarefas(novaLista);
  res.json(atualizada);
}

export function atualizar(req: ReqAtualizar, res: Response): void {
  const id = Number(req.params.id);
  const indice = tarefas.findIndex((tarefa) => tarefa.id === id);
  const atual = tarefas[indice];
  if (!atual) {
    res.status(404).json(NAO_ENCONTRADA);
    return;
  }
  const atualizada = { ...atual, ...req.body, id };
  const novaLista = [...tarefas];
  novaLista[indice] = atualizada;
  substituirTarefas(novaLista);
  res.json(atualizada);
}

export function remover(req: ReqId, res: Response): void {
  const id = Number(req.params.id);
  if (!tarefas.some((tarefa) => tarefa.id === id)) {
    res.status(404).json(NAO_ENCONTRADA);
    return;
  }
  substituirTarefas(tarefas.filter((tarefa) => tarefa.id !== id));
  res.sendStatus(204);
}

