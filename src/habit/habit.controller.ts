import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { HabitService } from "./habit.service.js";
import { CreateHabitDto } from "./dto/create-habit.dto.js";

@Controller('habits')
export class HabitController {
    constructor(private readonly service: HabitService ) {}

    @Get()
    async findAll() {
        const habits = await this.service.findAll();
        return habits;
    }

    @Get("/id/:id")
    async findById(@Param('id') id: string) {
        const habit = await this.service.findById(id);
        return habit;
    }

    @Get("/name/:name")
    async findByName(@Param('name') name: string) {
        const habit = await this.service.findByName(name);
        return habit;
    }

    @Post("/create")
    async create(@Body() habit: CreateHabitDto) {
        const saved_habit = this.service.create(habit);
        return saved_habit;
    }
}
