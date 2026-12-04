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
import { ScreeningRecommendation } from './enums/index.js';
import { RunCandidate } from './run-candidate.entity.js';
import { ScreeningCriterionResult } from './screening-criterion-result.entity.js';
import { JudgeReview } from './judge-review.entity.js';
import { AgentExecutionLog } from './agent-execution-log.entity.js';

@Entity('screening_evaluations')
@Index('uq_run_candidate_screening_version', ['runCandidateId', 'version'], { unique: true })
export class ScreeningEvaluation {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'run_candidate_id', type: 'uuid' })
  runCandidateId!: string;

  @ManyToOne(() => RunCandidate, (runCandidate) => runCandidate.screeningEvaluations, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'run_candidate_id' })
  runCandidate!: Relation<RunCandidate>;

  @Column({ type: 'integer' })
  version!: number;

  @Column({ name: 'match_score', type: 'double precision' })
  matchScore!: number;

  @Column({ type: 'enum', enum: ScreeningRecommendation })
  recommendation!: ScreeningRecommendation;

  @Column({ type: 'text' })
  summary!: string;

  @Column({ type: 'jsonb', default: () => "'[]'::jsonb" })
  strengths!: string[];

  @Column({ type: 'jsonb', default: () => "'[]'::jsonb" })
  gaps!: string[];

  @Column({ name: 'follow_up_questions', type: 'jsonb', default: () => "'[]'::jsonb" })
  followUpQuestions!: string[];

  @OneToMany(() => ScreeningCriterionResult, (result) => result.screeningEvaluation)
  criterionResults!: Relation<ScreeningCriterionResult[]>;

  @OneToMany(() => JudgeReview, (review) => review.screeningEvaluation)
  judgeReviews!: Relation<JudgeReview[]>;

  @OneToMany(() => AgentExecutionLog, (log) => log.screeningEvaluation)
  agentExecutionLogs!: Relation<AgentExecutionLog[]>;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
