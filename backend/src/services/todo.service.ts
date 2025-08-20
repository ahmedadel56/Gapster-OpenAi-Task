import { AIService } from './ai/ai.service.js';
import { Todo } from '../models/todo.model.js';

export class TodoService {
  private aiService: AIService;

  constructor() {
    this.aiService = new AIService();
  }

  async convertRawTodos(rawTodos: string): Promise<Todo[]> {
    const structuredTodos = await this.aiService.process(rawTodos);
    return structuredTodos;
  }
}
