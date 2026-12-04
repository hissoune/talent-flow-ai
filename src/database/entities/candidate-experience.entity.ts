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

@Entity('candidate_experiences')
@Index('idx_candidate_experiences_candidate', ['candidateId'])
export class CandidateExperience {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'candidate_id', type: 'uuid' })
  candidateId!: string;

  @ManyToOne(() => Candidate, (candidate) => candidate.experiences, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'candidate_id' })
  candidate!: Relation<Candidate>;

  @Column({ name: 'job_title', type: 'varchar', length: 180 })
  jobTitle!: string;

  @Column({ name: 'company_name', type: 'varchar', length: 180, nullable: true })
  companyName!: string | null;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @Column({ name: 'started_on', type: 'date', nullable: true })
  startedOn!: string | null;

  @Column({ name: 'ended_on', type: 'date', nullable: true })
  endedOn!: string | null;

  @Column({ name: 'is_current', type: 'boolean', default: false })
  isCurrent!: boolean;
}
