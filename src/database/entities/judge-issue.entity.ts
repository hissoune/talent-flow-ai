import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { JudgeIssueSeverity, JudgeIssueType } from './enums/index.js';
import { JudgeReview } from './judge-review.entity.js';

@Entity('judge_issues')
export class JudgeIssue {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'judge_review_id', type: 'uuid' })
  judgeReviewId!: string;

  @ManyToOne(() => JudgeReview, (review) => review.issues, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'judge_review_id' })
  judgeReview!: Relation<JudgeReview>;

  @Column({ type: 'enum', enum: JudgeIssueType })
  type!: JudgeIssueType;

  @Column({ type: 'enum', enum: JudgeIssueSeverity })
  severity!: JudgeIssueSeverity;

  @Column({ type: 'text' })
  description!: string;

  @Column({ type: 'text', nullable: true })
  evidence!: string | null;

  @Column({ name: 'is_resolved', type: 'boolean', default: false })
  isResolved!: boolean;
}
