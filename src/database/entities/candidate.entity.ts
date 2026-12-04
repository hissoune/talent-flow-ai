import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
  Relation,
  UpdateDateColumn,
} from 'typeorm';
import { CandidateSource } from './enums/index.js';
import { CandidateSkill } from './candidate-skill.entity.js';
import { CandidateExperience } from './candidate-experience.entity.js';
import { CandidateLanguage } from './candidate-language.entity.js';
import { RunCandidate } from './run-candidate.entity.js';

@Entity('candidates')
@Index('idx_candidates_location', ['location'])
export class Candidate {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'full_name', type: 'varchar', length: 180 })
  fullName!: string;

  @Column({ type: 'varchar', length: 180, nullable: true })
  headline!: string | null;

  @Column({ type: 'varchar', length: 160, nullable: true })
  location!: string | null;

  @Column({ name: 'years_experience', type: 'double precision', nullable: true })
  yearsExperience!: number | null;

  @Column({ name: 'professional_summary', type: 'text', nullable: true })
  professionalSummary!: string | null;

  @Column({ type: 'enum', enum: CandidateSource, default: CandidateSource.DEMO_SEED })
  source!: CandidateSource;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive!: boolean;

  @OneToMany(() => CandidateSkill, (skill) => skill.candidate, { cascade: false })
  skills!: Relation<CandidateSkill>[];

  @OneToMany(() => CandidateExperience, (experience) => experience.candidate, { cascade: false })
  experiences!: Relation<CandidateExperience>[];

  @OneToMany(() => CandidateLanguage, (language) => language.candidate, { cascade: false })
  languages!: Relation<CandidateLanguage>[];

  @OneToMany(() => RunCandidate, (runCandidate) => runCandidate.candidate)
  recruitmentAppearances!: Relation<RunCandidate>[];

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;
}
