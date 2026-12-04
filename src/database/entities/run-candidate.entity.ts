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
import { RunCandidateStatus } from './enums/index.js';
import { RecruitmentRun } from './recruitment-run.entity.js';
import { Candidate } from './candidate.entity.js';
import { ScreeningEvaluation } from './screening-evaluation.entity.js';
import { CandidateDecision } from './candidate-decision.entity.js';
import { AgentExecutionLog } from './agent-execution-log.entity.js';

@Entity('run_candidates')
@Index('uq_run_candidate', ['runId', 'candidateId'], { unique: true })
@Index('idx_run_candidates_status', ['runId', 'status'])
export class RunCandidate {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'run_id', type: 'uuid' })
  runId!: string;

  @ManyToOne(() => RecruitmentRun, (run) => run.runCandidates, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'run_id' })
  run!: Relation<RecruitmentRun>;

  @Column({ name: 'candidate_id', type: 'uuid' })
  candidateId!: string;

  @ManyToOne(() => Candidate, (candidate) => candidate.recruitmentAppearances, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'candidate_id' })
  candidate!: Relation<Candidate>;

  @Column({ type: 'enum', enum: RunCandidateStatus, default: RunCandidateStatus.SOURCED })
  status!: RunCandidateStatus;

  @Column({ name: 'source_rank', type: 'integer', nullable: true })
  sourceRank!: number | null;

  @Column({ name: 'source_reasons', type: 'jsonb', nullable: true })
  sourceReasons!: string[] | null;

  @Column({ name: 'sourced_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  sourcedAt!: Date;

  @OneToMany(() => ScreeningEvaluation, (evaluation) => evaluation.runCandidate)
  screeningEvaluations!:  Relation<ScreeningEvaluation[]>;

  @OneToMany(() => CandidateDecision, (decision) => decision.runCandidate)
  decisions!: Relation<CandidateDecision[]>;

  @OneToMany(() => AgentExecutionLog, (log) => log.runCandidate)
  agentExecutionLogs!: Relation<AgentExecutionLog[]>;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
