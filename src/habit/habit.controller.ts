import { Controller, Get } from '@nestjs/common';
import { CreateHabitDto } from "./CreateHabit.dto.js";
import { HabitService } from "./habit.service.js";

@Controller('habits')
export class HabitController {
    constructor(private readonly habitService: HabitService ) {}
}
