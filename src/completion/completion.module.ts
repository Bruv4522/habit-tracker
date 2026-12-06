import { Module } from '@nestjs/common';
import { CompletionService } from './completion.service.js';
import { CompletionController } from './completion.controller.js';

@Module({
  providers: [CompletionService],
  controllers: [CompletionController]
})
export class CompletionModule {}
