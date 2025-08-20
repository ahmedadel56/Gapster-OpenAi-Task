import { AIProvider } from '../services/ai/providers/provider.interface.js';
import { OpenAIProvider } from '../services/ai/providers/openai.provider.js';
import { ErrorFactory } from './error.factory.js';

export class AIFactory {
  static createProvider(): AIProvider {
    const providerName = process.env.AI_PROVIDER || 'openai';
    const apiKey = process.env.AI_API_KEY;
    const openaiModel = process.env.OPENAI_MODEL || 'gpt-5';

    if (!apiKey) {
      throw ErrorFactory.internal('AI_API_KEY is not configured in the environment variables.');
    }

    switch (providerName) {
      case 'openai':
        return new OpenAIProvider(apiKey, openaiModel);
      default:
        throw ErrorFactory.badRequest('Invalid AI provider');
    }
  }
}
