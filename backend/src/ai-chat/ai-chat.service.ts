//backend/src/ai-chat/ai-chat.service.ts
import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class AiChatService {
  private groq: OpenAI;

  constructor() {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      throw new Error('GROQ_API_KEY is missing in .env');
    }

    this.groq = new OpenAI({
      apiKey,
      baseURL: 'https://api.groq.com/openai/v1',
    });
  }

  async chat(
    messages: { role: 'user' | 'assistant'; content: string }[],
    careerTitle: string,
  ): Promise<string> {
    const completion = await this.groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: `You are CareerCompassAI for ${careerTitle}. Be helpful and concise.`,
        },
        ...messages,
      ],
    });

    return completion.choices[0].message.content || '';
  }
}