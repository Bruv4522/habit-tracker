import { PrimaryGeneratedColumn, Column, CreateDateColumn, Entity, Unique, ManyToOne, type Relation } from "typeorm";
import { Habit } from "../../habit/entities/habit.entity.js";

@Entity('completions')
@Unique(['habit', 'completedOn'])
export class Completion {
    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column({ type: 'date' })
    completedOn!: string;

    @CreateDateColumn()
    createdAt!: Date;

    @ManyToOne(
        () => Habit,
        habit => habit.completions,
        {
            onDelete: 'CASCADE',
            nullable: false
        }
    )
    habit!: Relation<Habit>;
}