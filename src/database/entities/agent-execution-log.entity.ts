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
import { AgentExecutionStatus, AgentType } from './enums/index.js';
import { RecruitmentRun } from './recruitment-run.entity.js';
import { JobIntakeSession } from './job-intake-session.entity.js';
import { RunCandidate } from './run-candidate.entity.js';
import { WorkflowStepExecution } from './workflow-step-execution.entity.js';
import { ScreeningEvaluation } from './screening-evaluation.entity.js';

@Entity('agent_execution_logs')
@Index('idx_agent_logs_run_created', ['runId', 'createdAt'])
export class AgentExecutionLog {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'agent_type', type: 'enum', enum: AgentType })
  agentType!: AgentType;

  @Column({ type: 'enum', enum: AgentExecutionStatus, default: AgentExecutionStatus.RUNNING })
  status!: AgentExecutionStatus;

  @Column({ name: 'intake_session_id', type: 'uuid', nullable: true })
  intakeSessionId!: string | null;

  @ManyToOne(() => JobIntakeSession, (session) => session.agentExecutionLogs, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'intake_session_id' })
  intakeSession!: Relation<JobIntakeSession> | null;

  @Column({ name: 'run_id', type: 'uuid', nullable: true })
  runId!: string | null;

  @ManyToOne(() => RecruitmentRun, (run) => run.agentExecutionLogs, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'run_id' })
  run!: Relation<RecruitmentRun> | null;

  @Column({ name: 'run_candidate_id', type: 'uuid', nullable: true })
  runCandidateId!: string | null;

  @ManyToOne(() => RunCandidate, (runCandidate) => runCandidate.agentExecutionLogs, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'run_candidate_id' })
  runCandidate!: Relation<RunCandidate> | null;

  @Column({ name: 'workflow_step_execution_id', type: 'uuid', nullable: true })
  workflowStepExecutionId!: string | null;

  @ManyToOne(() => WorkflowStepExecution, (step) => step.agentExecutionLogs, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'workflow_step_execution_id' })
  workflowStepExecution!: Relation<WorkflowStepExecution> | null;

  @Column({ name: 'screening_evaluation_id', type: 'uuid', nullable: true })
  screeningEvaluationId!: string | null;

  @ManyToOne(() => ScreeningEvaluation, (evaluation) => evaluation.agentExecutionLogs, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'screening_evaluation_id' })
  screeningEvaluation!: ScreeningEvaluation | null;

  @Column({ name: 'provider', type: 'varchar', length: 80, nullable: true })
  provider!: string | null;

  @Column({ name: 'model_name', type: 'varchar', length: 120, nullable: true })
  modelName!: string | null;

  @Column({ name: 'prompt_version', type: 'varchar', length: 80, nullable: true })
  promptVersion!: string | null;

  @Column({ name: 'input_metadata', type: 'jsonb', nullable: true })
  inputMetadata!: Record<string, unknown> | null;

  @Column({ name: 'output_metadata', type: 'jsonb', nullable: true })
  outputMetadata!: Record<string, unknown> | null;

  @Column({ name: 'input_tokens', type: 'integer', nullable: true })
  inputTokens!: number | null;

  @Column({ name: 'output_tokens', type: 'integer', nullable: true })
  outputTokens!: number | null;

  @Column({ name: 'error_message', type: 'text', nullable: true })
  errorMessage!: string | null;

  @Column({ name: 'started_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  startedAt!: Date;

  @Column({ name: 'completed_at', type: 'timestamptz', nullable: true })
  completedAt!: Date | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
