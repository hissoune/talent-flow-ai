import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { RecruitmentRunStatus } from './enums/index.js';
import { Job } from './job.entity.js';
import { JobBriefVersion } from './job-brief-version.entity.js';
import { User } from './user.entity.js';
import { RunCandidate } from './run-candidate.entity.js';
import { WorkflowStepExecution } from './workflow-step-execution.entity.js';
import { AgentExecutionLog } from './agent-execution-log.entity.js';

@Entity('recruitment_runs')
@Index('idx_recruitment_runs_job_created', ['jobId', 'createdAt'])
export class RecruitmentRun {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'job_id', type: 'uuid' })
  jobId!: string;

  @ManyToOne(() => Job, (job) => job.recruitmentRuns, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'job_id' })
  job!: Relation<Job>;

  @Column({ name: 'job_brief_version_id', type: 'uuid' })
  jobBriefVersionId!: string;

  @ManyToOne(() => JobBriefVersion, (brief) => brief.recruitmentRuns, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'job_brief_version_id' })
  jobBriefVersion!: Relation<JobBriefVersion>;

  @Column({ name: 'created_by_id', type: 'uuid' })
  createdById!: string;

  @ManyToOne(() => User, (user) => user.recruitmentRuns, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'created_by_id' })
  createdBy!: Relation<User>;

  @Column({ type: 'enum', enum: RecruitmentRunStatus, default: RecruitmentRunStatus.QUEUED })
  status!: RecruitmentRunStatus;

  @Column({ type: 'jsonb', nullable: true })
  configuration!: Record<string, unknown> | null;

  @Column({ name: 'started_at', type: 'timestamptz', nullable: true })
  startedAt!: Date | null;

  @Column({ name: 'completed_at', type: 'timestamptz', nullable: true })
  completedAt!: Date | null;

  @Column({ name: 'failed_at', type: 'timestamptz', nullable: true })
  failedAt!: Date | null;

  @Column({ name: 'failure_reason', type: 'text', nullable: true })
  failureReason!: string | null;

  @OneToMany(() => RunCandidate, (runCandidate) => runCandidate.run)
  runCandidates!: Relation<RunCandidate[]>;

  @OneToMany(() => WorkflowStepExecution, (step) => step.run)
  workflowSteps!: Relation<WorkflowStepExecution[]>;

  @OneToMany(() => AgentExecutionLog, (log) => log.run)
  agentExecutionLogs!: Relation<AgentExecutionLog[]>;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;
}
