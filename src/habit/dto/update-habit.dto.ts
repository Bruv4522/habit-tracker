import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateHabitDto {
    @IsString()
    @IsNotEmpty()
    id: string

    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    name: string;

    @IsOptional()
    @IsString()
    description?: string;
}