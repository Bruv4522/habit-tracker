import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { CompletionService } from "./completion.service.js";
import { CreateCompletionDto } from "./dto/create-completion.dto.js";
import { UpdateCompletionDto } from "./dto/update-completion.dto.js";
import { ParseUUIDPipe } from '@nestjs/common';

@Controller('completions')
export class CompletionController {
    constructor(private readonly service: CompletionService ) {}

    @Get()
    async findAll() {
        const completions = await this.service.findAll();
        return completions;
    }

    @Get("/id/:id")
    async findById(
        @Param('id', new ParseUUIDPipe({ version: 'all' })) id: string
    ) {
        const completion = await this.service.findById(id);
        return completion;
    }

    @Get("/habit/:habitId")
    async findByHabit(
        @Param('habitId', new ParseUUIDPipe({ version: 'all' })) habitId: string
    ) {
        const completions = await this.service.findByHabit(habitId);
        return completions;
    }

    @Post("/create")
    async create(@Body() completion: CreateCompletionDto) {
        const saved_completion = await this.service.create(completion);
        return saved_completion;
    }

    @Put("/update")
    async update(@Body() completion: UpdateCompletionDto) {
        const updated = await this.service.update(completion.id, completion);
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
