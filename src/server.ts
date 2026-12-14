import express from 'express';
import type { Request } from 'express';
import type {
  Tarefa, NovaTarefa, AtualizarTarefa, SubstituirTarefa,
} from './types/tarefa.js';

const app = express();
const PORT = 3000;

app.use(express.json()); // sem isso, req.body chega undefined no Express 5

let tarefas: Tarefa[] = [{ id: 1, titulo: 'Estudar Express', concluida: false }];
let proximoId = 2;
const NAO_ENC = { erro: 'Tarefa não encontrada' };

type ReqId = Request<{ id: string }>;
type ReqFiltro = Request<{}, {}, {}, { concluida?: string }>;
type ReqCriar = Request<{}, {}, NovaTarefa>;
type ReqAtualizar = Request<{ id: string }, {}, AtualizarTarefa>;
type ReqSubstituir = Request<{ id: string }, {}, SubstituirTarefa>;

// GET /tarefas?concluida=true
app.get('/tarefas', (req: ReqFiltro, res) => {
  const { concluida } = req.query;
  if (concluida === undefined) return res.json(tarefas);
  const filtro = concluida === 'true';
  res.json(tarefas.filter((t) => t.concluida === filtro));
});

// GET /tarefas/:id
app.get('/tarefas/:id', (req: ReqId, res) => {
  const id = Number(req.params.id);
  const tarefa = tarefas.find((t) => t.id === id);
  if (!tarefa) return res.status(404).json(NAO_ENC);
  res.json(tarefa);
});

// POST /tarefas
app.post('/tarefas', (req: ReqCriar, res) => {
  const { titulo } = req.body ?? {};
  if (!titulo) {
    return res.status(400).json({ erro: 'titulo é obrigatório' });
  }
  const nova: Tarefa = { id: proximoId++, titulo, concluida: false };
  tarefas.push(nova);
  res.status(201).json(nova);
});

// PUT /tarefas/:id  (DESAFIO)
app.put('/tarefas/:id', (req: ReqSubstituir, res) => {
  const id = Number(req.params.id);
  const { titulo, concluida } = req.body ?? {};

  if (typeof titulo !== 'string' || titulo.trim() === ''
      || typeof concluida !== 'boolean') {
    return res.status(400).json({
      erro: 'titulo (string) e concluida (boolean) são obrigatórios',
    });
  }

  const i = tarefas.findIndex((t) => t.id === id);
  if (i === -1) return res.status(404).json(NAO_ENC);

  const substituida: Tarefa = { id, titulo, concluida };
  tarefas[i] = substituida;
  res.status(200).json(substituida);
});

// PATCH /tarefas/:id
app.patch('/tarefas/:id', (req: ReqAtualizar, res) => {
  const id = Number(req.params.id);
  const i = tarefas.findIndex((t) => t.id === id);
  const atual = tarefas[i];
  if (!atual) return res.status(404).json(NAO_ENC);
  tarefas[i] = { ...atual, ...req.body, id };
  res.json(tarefas[i]);
});

// DELETE /tarefas/:id
app.delete('/tarefas/:id', (req: ReqId, res) => {
  const id = Number(req.params.id);
  if (!tarefas.some((t) => t.id === id)) {
    return res.status(404).json(NAO_ENC);
  }
  tarefas = tarefas.filter((t) => t.id !== id);
  res.sendStatus(204);
});

app.listen(PORT, () => console.log(`API na porta ${PORT}`));