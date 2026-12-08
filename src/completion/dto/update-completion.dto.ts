import { IsDateString, IsNotEmpty, IsOptional, IsUUID } from 'class-validator';

export class UpdateCompletionDto {
    @IsUUID()
    @IsNotEmpty()
    id: string

    @IsOptional()
    @IsUUID()
    habitId?: string;

    @IsOptional()
    @IsDateString()
    completedOn?: string;
}
