import { Router } from 'express';
import * as ctrl from '../../controllers/v1/tarefas.controller.js';

const router = Router();

router.get('/', ctrl.listar);
router.get('/:id', ctrl.buscarPorId);
router.post('/', ctrl.criar);
router.put('/:id', ctrl.substituir);
router.patch('/:id', ctrl.atualizar);
router.delete('/:id', ctrl.remover);

export default router;