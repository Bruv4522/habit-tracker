import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Completion } from "./entities/completion.entity.js";
import { Habit } from "../habit/entities/habit.entity.js";
import { Repository } from "typeorm";
import { CreateCompletionDto } from "./dto/create-completion.dto.js";
import { UpdateCompletionDto } from "./dto/update-completion.dto.js";
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class CompletionService {
    constructor(
        @InjectRepository(Completion)
        private readonly repo : Repository<Completion>,
        @InjectRepository(Habit)
        private readonly habit_repo : Repository<Habit>
    ) {}

    async findAll() {
        const completions = await this.repo.find();
        return completions;
    }

    async findById(id: string) {
        const completion = await this.repo.findOne({ where: { id } });

        if (!completion) {
            throw new NotFoundException("Completion not found");
        }

        return completion;
    }

    async findByHabit(habitId: string) {
        const habit = await this.habit_repo.findOne({ where: { id: habitId } });

        if (!habit) {
            throw new NotFoundException("Habit not found");
        }

        const completions = await this.repo.findBy({ habit: { id: habitId } });
        return completions;
    }

    async create(completion: CreateCompletionDto) {
        const habit = await this.habit_repo.findOne({ where: { id: completion.habitId } });

        if (!habit) {
            throw new NotFoundException("Habit not found");
        }

        const saved_completion = await this.repo.save({
            completedOn: completion.completedOn,
            habit: habit
        });

        return saved_completion;
    }

    async update(id: string, completion: UpdateCompletionDto) {
        const completion_that_exists = await this.repo.findOneBy({ id: id });

        if (!completion_that_exists) {
            throw new NotFoundException("Completion not found");
        }

        if (completion.completedOn) {
            completion_that_exists.completedOn = completion.completedOn;
        }

        if (completion.habitId) {
            const habit = await this.habit_repo.findOne({ where: { id: completion.habitId } });

            if (!habit) {
                throw new NotFoundException("Habit not found");
            }

            completion_that_exists.habit = habit;
        }

        const updated = await this.repo.save(completion_that_exists);
        return updated;
    }

    async remove(id: string) {
        const completion_that_exists = await this.repo.findOneBy({ id: id });

        if (!completion_that_exists) {
            throw new NotFoundException("Completion not found");
        }

        const removed = await this.repo.remove(completion_that_exists);
        return removed;
    }
}
