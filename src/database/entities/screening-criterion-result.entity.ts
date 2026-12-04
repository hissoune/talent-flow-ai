import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { CriterionType, CriterionResultStatus } from './enums/index.js';
import { ScreeningEvaluation } from './screening-evaluation.entity.js';

@Entity('screening_criterion_results')
export class ScreeningCriterionResult {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'screening_evaluation_id', type: 'uuid' })
  screeningEvaluationId!: string;

  @ManyToOne(() => ScreeningEvaluation, (evaluation) => evaluation.criterionResults, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'screening_evaluation_id' })
  screeningEvaluation!: Relation<ScreeningEvaluation>;

  @Column({ name: 'criterion_key', type: 'varchar', length: 120 })
  criterionKey!: string;

  @Column({ name: 'criterion_label', type: 'varchar', length: 240 })
  criterionLabel!: string;

  @Column({ name: 'criterion_type', type: 'enum', enum: CriterionType })
  criterionType!: CriterionType;

  @Column({ type: 'enum', enum: CriterionResultStatus })
  status!: CriterionResultStatus;

  @Column({ type: 'double precision', nullable: true })
  score!: number | null;

  @Column({ type: 'text', nullable: true })
  evidence!: string | null;

  @Column({ type: 'text', nullable: true })
  explanation!: string | null;
}
