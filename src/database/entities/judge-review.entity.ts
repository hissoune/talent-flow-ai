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
import { JudgeVerdict } from './enums/index.js';
import { ScreeningEvaluation } from './screening-evaluation.entity.js';
import { JudgeIssue } from './judge-issue.entity.js';

@Entity('judge_reviews')
@Index('uq_screening_judge_review_version', ['screeningEvaluationId', 'version'], { unique: true })
export class JudgeReview {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'screening_evaluation_id', type: 'uuid' })
  screeningEvaluationId!: string;

  @ManyToOne(() => ScreeningEvaluation, (evaluation) => evaluation.judgeReviews, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'screening_evaluation_id' })
  screeningEvaluation!: Relation<ScreeningEvaluation>;

  @Column({ type: 'integer' })
  version!: number;

  @Column({ type: 'enum', enum: JudgeVerdict })
  verdict!: JudgeVerdict;

  @Column({ name: 'evaluation_quality_score', type: 'double precision', nullable: true })
  evaluationQualityScore!: number | null;

  @Column({ type: 'text' })
  explanation!: string;

  @OneToMany(() => JudgeIssue, (issue) => issue.judgeReview, { cascade: false })
  issues!: Relation<JudgeIssue[]>;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
