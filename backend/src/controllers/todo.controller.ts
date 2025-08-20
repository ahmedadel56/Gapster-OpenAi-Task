import { Request, Response, NextFunction } from 'express';
import { TodoService } from '../services/todo.service.js';
import { ErrorFactory } from '../factories/error.factory.js';

export class TodoController {
  private todoService: TodoService;

  constructor() {
    this.todoService = new TodoService();
  }

  async convert(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { rawTodos } = req.body;
      if (!rawTodos) {
        throw ErrorFactory.badRequest('rawTodos is required');
      }

      const structuredTodos = await this.todoService.convertRawTodos(rawTodos);
      res.json(structuredTodos);
    } catch (error) {
      next(error);
    }
  }
}
