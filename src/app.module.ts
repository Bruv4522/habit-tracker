import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { HavitModule } from './havit/havit.module.js';
import { HabitModule } from './habit/habit.module.js';

@Module({
  controllers: [AppController],
  providers: [AppService],
  imports: [HabitModule],
})
export class AppModule {}
