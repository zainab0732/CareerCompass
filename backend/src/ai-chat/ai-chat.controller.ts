//backend/src/ai-chat/ai-chat.controller.ts
import { Controller, Post, Body, HttpCode, HttpStatus, HttpException } from '@nestjs/common';
import { AiChatService } from './ai-chat.service';
import { ChatRequestDto } from './dto/chat-request.dto';

@Controller('ai-chat')
export class AiChatController {
  constructor(private readonly aiChatService: AiChatService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  async chat(@Body() dto: ChatRequestDto) {
    try {
      const reply = await this.aiChatService.chat(dto.messages, dto.careerTitle);
      return { reply };
    } catch (error: any) {
       console.error('AI Chat Error:', error?.message, error?.status, error?.statusText);
       if (error?.status === 429) {
         throw new HttpException(
          'AI service is busy. Please wait a moment and try again.',
          HttpStatus.TOO_MANY_REQUESTS,
        );
       }
  throw new HttpException(
    'Failed to get AI response. Please try again.',
    HttpStatus.INTERNAL_SERVER_ERROR,
  );
     }
  }
}