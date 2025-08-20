import { Router } from 'express';
import { TodoController } from '../../controllers/todo.controller.js';

const router = Router();
const todoController = new TodoController();

router.post('/todos', (req, res, next) => todoController.convert(req, res, next));

export default router;
