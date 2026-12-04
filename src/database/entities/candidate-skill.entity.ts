import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Candidate } from './candidate.entity.js';

@Entity('candidate_skills')
@Index('uq_candidate_normalized_skill', ['candidateId', 'normalizedName'], { unique: true })
@Index('idx_candidate_skills_normalized_name', ['normalizedName'])
export class CandidateSkill {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'candidate_id', type: 'uuid' })
  candidateId!: string;

  @ManyToOne(() => Candidate, (candidate) => candidate.skills, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'candidate_id' })
  candidate!: Relation<Candidate>;

  @Column({ name: 'skill_name', type: 'varchar', length: 120 })
  skillName!: string;

  @Column({ name: 'normalized_name', type: 'varchar', length: 120 })
  normalizedName!: string;

  @Column({ name: 'years_experience', type: 'double precision', nullable: true })
  yearsExperience!: number | null;

  @Column({ type: 'varchar', length: 40, nullable: true })
  proficiency!: string | null;
}
