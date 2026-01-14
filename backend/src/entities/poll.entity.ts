import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Poll {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  title: string;

  @Column({ name: 'option_a', length: 255 })
  optionA: string;

  @Column({ name: 'option_b', length: 255 })
  optionB: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}

