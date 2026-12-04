import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { WorkflowStep, WorkflowStepStatus } from './enums/index.js';
import { RecruitmentRun } from './recruitment-run.entity.js';
import { AgentExecutionLog } from './agent-execution-log.entity.js';

@Entity('workflow_step_executions')
@Index('uq_run_step_attempt', ['runId', 'step', 'attempt'], { unique: true })
export class WorkflowStepExecution {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'run_id', type: 'uuid' })
  runId!: string;

  @ManyToOne(() => RecruitmentRun, (run) => run.workflowSteps, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'run_id' })
  run!: Relation<RecruitmentRun>;

  @Column({ type: 'enum', enum: WorkflowStep })
  step!: WorkflowStep;

  @Column({ type: 'enum', enum: WorkflowStepStatus, default: WorkflowStepStatus.PENDING })
  status!: WorkflowStepStatus;

  @Column({ type: 'integer', default: 1 })
  attempt!: number;

  @Column({ name: 'input_summary', type: 'jsonb', nullable: true })
  inputSummary!: Record<string, unknown> | null;

  @Column({ name: 'output_summary', type: 'jsonb', nullable: true })
  outputSummary!: Record<string, unknown> | null;

  @Column({ name: 'error_code', type: 'varchar', length: 100, nullable: true })
  errorCode!: string | null;

  @Column({ name: 'error_message', type: 'text', nullable: true })
  errorMessage!: string | null;

  @Column({ name: 'started_at', type: 'timestamptz', nullable: true })
  startedAt!: Date | null;

  @Column({ name: 'completed_at', type: 'timestamptz', nullable: true })
  completedAt!: Date | null;

  @OneToMany(() => AgentExecutionLog, (log) => log.workflowStepExecution)
  agentExecutionLogs!: Relation<AgentExecutionLog[]>;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
