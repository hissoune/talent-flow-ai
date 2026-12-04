import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { IntakeMessageRole } from './enums/index.js';
import { JobIntakeSession } from './job-intake-session.entity.js';

@Entity('intake_messages')
@Index('idx_intake_messages_session_created', ['sessionId', 'createdAt'])
export class IntakeMessage {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'session_id', type: 'uuid' })
  sessionId!: string;

  @ManyToOne(() => JobIntakeSession, (session) => session.messages, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'session_id' })
  session!: Relation<JobIntakeSession>;

  @Column({ type: 'enum', enum: IntakeMessageRole })
  role!: IntakeMessageRole;

  @Column({ type: 'text' })
  content!: string;

  @Column({ type: 'jsonb', nullable: true })
  metadata!: Record<string, unknown> | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
