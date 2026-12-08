import { Module } from '@nestjs/common';
import { CompletionService } from './completion.service.js';
import { CompletionController } from './completion.controller.js';
import { Completion } from "./entities/completion.entity.js";
import { Habit } from "../habit/entities/habit.entity.js";
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Completion, Habit])],
  providers: [CompletionService],
  controllers: [CompletionController]
})
export class CompletionModule {}
