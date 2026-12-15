import type { Request, Response } from 'express';
import { tarefas } from '../../data/tarefas.js';
import type { RespostaPaginada, Tarefa } from '../../types/tarefa.js';

type ConsultaTarefas = {
  pagina?: string;
  limite?: string;
  busca?: string;
};

const CONSULTA_INVALIDA = {
  erro: 'pagina e limite devem ser números inteiros positivos',
};

export function listar(
  req: Request<{}, {}, {}, ConsultaTarefas>,
  res: Response<RespostaPaginada<Tarefa> | typeof CONSULTA_INVALIDA>,
): void {
  const pagina = Number(req.query.pagina ?? 1);
  const limite = Number(req.query.limite ?? 10);

  if (
    !Number.isInteger(pagina) || pagina < 1 ||
    !Number.isInteger(limite) || limite < 1
  ) {
    res.status(400).json(CONSULTA_INVALIDA);
    return;
  }

  const busca = req.query.busca?.trim().toLocaleLowerCase();
  const filtradas = busca
    ? tarefas.filter((tarefa) => tarefa.titulo.toLocaleLowerCase().includes(busca))
    : tarefas;
  const inicio = (pagina - 1) * limite;

  res.json({
    dados: filtradas.slice(inicio, inicio + limite),
    meta: {
      pagina,
      limite,
      total: filtradas.length,
    },
  });
}
