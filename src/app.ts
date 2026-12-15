import express from 'express';
import tarefasV1Routes from './routes/v1/tarefas.routes.js';
import tarefasV2Routes from './routes/v2/tarefas.routes.js';

const app = express();

app.use(express.json());
app.use('/api/v1/tarefas', tarefasV1Routes);
app.use('/api/v2/tarefas', tarefasV2Routes);

app.use((_req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});

export default app;
