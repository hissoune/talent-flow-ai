import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { LanguageProficiency } from './enums/index.js';
import { Candidate } from './candidate.entity.js';

@Entity('candidate_languages')
@Index('uq_candidate_language', ['candidateId', 'language'], { unique: true })
export class CandidateLanguage {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'candidate_id', type: 'uuid' })
  candidateId!: string;

  @ManyToOne(() => Candidate, (candidate) => candidate.languages, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'candidate_id' })
  candidate!: Relation<Candidate>;

  @Column({ type: 'varchar', length: 80 })
  language!: string;

  @Column({ type: 'enum', enum: LanguageProficiency, default: LanguageProficiency.UNKNOWN })
  proficiency!: LanguageProficiency;
}
