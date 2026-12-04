import {
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  Column,
  UpdateDateColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { IntakeSessionStatus } from './enums/index.js';
import { Job } from './job.entity.js';
import { User } from './user.entity.js';
import { IntakeMessage } from './intake-message.entity.js';
import { JobBriefVersion } from './job-brief-version.entity.js';
import { AgentExecutionLog } from './agent-execution-log.entity.js';

@Entity('job_intake_sessions')
export class JobIntakeSession {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'job_id', type: 'uuid' })
  jobId!: string;

  @ManyToOne(() => Job, (job) => job.intakeSessions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'job_id' })
  job!: Relation<Job>;

  @Column({ name: 'recruiter_id', type: 'uuid' })
  recruiterId!: string;

  @ManyToOne(() => User, (user) => user.intakeSessions, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'recruiter_id' })
  recruiter!: Relation<User>;

  @Column({ type: 'enum', enum: IntakeSessionStatus, default: IntakeSessionStatus.OPEN })
  status!: IntakeSessionStatus;

  @OneToMany(() => IntakeMessage, (message) => message.session)
  messages!: Relation<IntakeMessage[]>;

  @OneToMany(() => JobBriefVersion, (brief) => brief.intakeSession)
  briefVersions!: Relation<JobBriefVersion[]>;

  @OneToMany(() => AgentExecutionLog, (log) => log.intakeSession)
  agentExecutionLogs!: Relation<AgentExecutionLog[]>;

  @Column({ name: 'started_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  startedAt!: Date;

  @Column({ name: 'completed_at', type: 'timestamptz', nullable: true })
  completedAt!: Date | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;
}
