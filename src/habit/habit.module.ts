import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Habit } from "./entities/habit.entity.js"
import { Completion } from "./entities/completion.entity.js"
import { HabitController } from './habit.controller.js';
import { HabitService } from './habit.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Habit, Completion])],
  controllers: [HabitController],
  providers: [HabitService]
})
export class HabitModule {}
