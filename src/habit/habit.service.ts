import { Injectable } from '@nestjs/common';
import { Repository } from "typeorm";
import { Habit } from "./entities/habit.entity.js";
import { InjectRepository } from '@nestjs/typeorm';
import { CreateHabitDto } from "./dto/create-habit.dto.js";
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class HabitService {
    constructor(
        @InjectRepository(Habit)
        private readonly repo : Repository<Habit>
    ) {}

    async findAll() {
        const habits = await this.repo.find();
        return habits;
    }

    async findById(id: string) {
        const habit = await this.repo.findOne({ where: { id } });

        if (!habit) {
            throw new NotFoundException("Habit not found");
        }

        return habit;
    }

    async findByName(name: string) {
        const habits = await this.repo.findBy({ name: name });
        return habits;
    }

    async create(habit: CreateHabitDto) {
        const saved_habit = this.repo.save(habit);
        return saved_habit;
    }

    async update(id: string, habit: CreateHabitDto) {
        const habit_that_exists = await this.repo.findOneBy({ id: id });

        if (!habit_that_exists) {
            throw new NotFoundException("Habit not found");
        }

        const updated = await this.repo.update(id, { name: habit.name, description: habit.description });
        return updated;
    }

    async remove(id: string) {
        const habit_that_exists = await this.repo.findOneBy({ id: id });

        if (!habit_that_exists) {
            throw new NotFoundException("Habit not found");
        }

        const removed = await this.repo.remove(habit_that_exists);
        return removed;
    }
}
