import { Controller, Get } from '@nestjs/common';
import { HabitService } from "./habit.service.js";

@Controller('habits')
export class HabitController {
    constructor(private readonly service: HabitService ) {}

    @Get()
    async findAll() {
        const habits = await this.service.findAll();
        return habits;
    }
}
