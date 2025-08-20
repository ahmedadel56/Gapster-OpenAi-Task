import { AIFactory } from '../../factories/ai.factory.js';
import { AIProvider } from './providers/provider.interface.js';

export class AIService {
  private provider: AIProvider;

  constructor() {
    this.provider = AIFactory.createProvider();
  }

  async process(text: string): Promise<any> {
    return this.provider.process(text);
  }
}
