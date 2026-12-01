import { Controller, Get } from '@nestjs/common';
import { HabitService, Habit } from "./habit.service.js"

@Controller('habits')
export class HabitController {
    constructor(private readonly habitService: HabitService ) {}

    @Get()
    getHabits(): Habit[] {
        return this.habitService.getHabits();
    }
}
