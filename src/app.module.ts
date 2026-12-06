import "dotenv/config"

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { HabitModule } from './habit/habit.module.js';
import { CompletionModule } from './completion/completion.module.js';

@Module({
  controllers: [AppController],
  providers: [AppService],
  imports: [
    HabitModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      autoLoadEntities: true,
      synchronize: true,
    }),
    CompletionModule,
  ],
})
export class AppModule {}