import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, type Relation } from 'typeorm';
import { Completion } from '../../completion/entities/completion.entity.js';

@Entity('habits')
export class Habit {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ length: 100 })
    name!: string;

    @Column({
        type: 'text',
        nullable: true,
    })
    description!: string | null;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @OneToMany(
        () => Completion,
        completion => completion.habit
    )
    completions!: Relation<Completion[]>;
}