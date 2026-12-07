import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Completion } from "./entities/completion.entity.js";
import { Repository } from "typeorm";

@Injectable()
export class CompletionService {
    constructor(
        @InjectRepository(Completion)
        private readonly repo : Repository<Completion>
    ) {}

    async findAll() {
        const completions = await this.repo.find();
        return completions;
    }
}
