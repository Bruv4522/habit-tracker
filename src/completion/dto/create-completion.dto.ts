import { IsDateString, IsNotEmpty, IsUUID } from 'class-validator';

export class CreateCompletionDto {
    @IsUUID()
    @IsNotEmpty()
    habitId: string;

    @IsDateString()
    @IsNotEmpty()
    completedOn: string;
}
