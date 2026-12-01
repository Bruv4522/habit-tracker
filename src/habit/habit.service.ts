import { Injectable } from '@nestjs/common';

export class Habit {
    id: number
    habit: string
}

@Injectable()
export class HabitService {
    getHabits(): Habit[] {
        return [
            {
                id: 1,
                habit: 'Coded for 10 minutes'
            }
        ];
    }
}
