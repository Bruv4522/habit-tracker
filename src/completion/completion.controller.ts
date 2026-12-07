import { Controller, Get } from '@nestjs/common';
import { CompletionService } from "./completion.service.js";

@Controller('completions')
export class CompletionController {
    constructor(private readonly service: CompletionService) {}

    @Get()
    async findAll() {
        const completions = await this.service.findAll();
        return completions;
    }
}
