import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { HabitService } from "./habit.service.js";
import { CreateHabitDto } from "./dto/create-habit.dto.js";
import { UpdateHabitDto } from "./dto/update-habit.dto.js";
import { ParseUUIDPipe } from '@nestjs/common';

@Controller('habits')
export class HabitController {
    constructor(private readonly service: HabitService ) {}

    @Get()
    async findAll() {
        const habits = await this.service.findAll();
        return habits;
    }

    @Get("/id/:id")
    async findById(
        @Param('id', new ParseUUIDPipe({ version: 'all' })) id: string
    ) {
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

    @Put("/update")
    async update(@Body() habit: UpdateHabitDto) {
        let created_habit = new CreateHabitDto();

        created_habit.name = habit.name;
        created_habit.description = habit.description;

        const updated = await this.service.update(habit.id, created_habit);
        return updated;
    }

    @Delete("/delete/:id")
    async remove(
        @Param('id', new ParseUUIDPipe({ version: 'all' })) id: string
    ) {
        const removed = await this.service.remove(id);
        return removed;
    }
}
