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
import { CandidateDecisionType } from './enums/index.js';
import { RunCandidate } from './run-candidate.entity.js';
import { User } from './user.entity.js';

@Entity('candidate_decisions')
@Index('idx_candidate_decisions_run_candidate_created', ['runCandidateId', 'createdAt'])
export class CandidateDecision {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'run_candidate_id', type: 'uuid' })
  runCandidateId!: string;

  @ManyToOne(() => RunCandidate, (runCandidate) => runCandidate.decisions, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'run_candidate_id' })
  runCandidate!: Relation<RunCandidate>;

  @Column({ name: 'recruiter_id', type: 'uuid' })
  recruiterId!: string;

  @ManyToOne(() => User, (user) => user.candidateDecisions, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'recruiter_id' })
  recruiter!: Relation<User>;

  @Column({ type: 'enum', enum: CandidateDecisionType })
  decision!: CandidateDecisionType;

  @Column({ type: 'text', nullable: true })
  comment!: string | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
