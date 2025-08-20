import OpenAI from 'openai';
import { AIProvider } from './provider.interface.js';
import { ErrorFactory } from '../../../factories/error.factory.js';

// Polyfills for fetch and Headers APIs in Node.js
import fetch, { Headers } from 'node-fetch';

// Set global fetch and Headers for OpenAI client
globalThis.fetch = fetch as any;
globalThis.Headers = Headers as any;

export class OpenAIProvider implements AIProvider {
  private openai: OpenAI;
  private model: string;

  constructor(apiKey: string, model: string = 'gpt-5') {
    this.openai = new OpenAI({
      apiKey,
    });
    this.model = model;
  }

  async process(text: string): Promise<any> {
    try {
      const completion = await this.openai.chat.completions.create({
        model: this.model,
        messages: [
          {
            role: 'system',
            content: `You are a helpful assistant that converts raw text into a structured JSON format. The output should be an array of objects, where each object has the following shape:
            {
              "title": "string",
              "description": "string",
              "priority": "high|medium|low",
              "tags": ["string"],
              "due_date": "YYYY-MM-DD|null",
              "estimate_minutes": "number|null",
              "blocked_by": ["string"],
              "resources": ["string"]
            }
            Today's date is ${new Date().toISOString().split('T')[0]}.`,
          },
          {
            role: 'user',
            content: text,
          },
        ],
      });

      const content = completion.choices[0].message.content;
      if (!content) {
        throw ErrorFactory.internal('No content in AI response');
      }

      return JSON.parse(content);
    } catch (error: any) {
      console.error('Error in OpenAI provider:', error);

      // Handle OpenAI specific errors
      if (error instanceof OpenAI.APIError) {
        switch (error.status) {
          case 429:
            throw ErrorFactory.tooManyRequests('Rate limit exceeded. Please try again later.');
          case 500:
            throw ErrorFactory.internal(
              'OpenAI service is temporarily unavailable. Please try again later.',
            );
          case 503:
            throw ErrorFactory.serviceUnavailable(
              'OpenAI service is temporarily unavailable. Please try again later.',
            );
          default:
            throw ErrorFactory.internal(`OpenAI error: ${error.message}`);
        }
      }

      // Handle JSON parsing errors
      if (error instanceof SyntaxError) {
        throw ErrorFactory.badRequest('Invalid JSON response from AI');
      }

      // Handle all other errors
      throw ErrorFactory.internal('Failed to process request with AI service');
    }
  }
}
