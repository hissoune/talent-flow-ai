import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { UserRole } from './enums/index.js';
import { Job } from './job.entity.js';
import { JobIntakeSession } from './job-intake-session.entity.js';
import { JobBriefVersion } from './job-brief-version.entity.js';
import { RecruitmentRun } from './recruitment-run.entity.js';
import { CandidateDecision } from './candidate-decision.entity.js';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'first_name', type: 'varchar', length: 100 })
  firstName!: string;

  @Column({ name: 'last_name', type: 'varchar', length: 100 })
  lastName!: string;

  @Column({ type: 'varchar', length: 180, unique: true })
  email!: string;

  @Column({ name: 'password_hash', type: 'varchar', length: 255, select: false })
  passwordHash!: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.RECRUITER })
  role!: UserRole;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive!: boolean;

  @OneToMany(() => Job, (job) => job.createdBy)
  jobs!: Relation<Job[]>;

  @OneToMany(() => JobIntakeSession, (session) => session.recruiter)
  intakeSessions!: Relation<JobIntakeSession[]>;

  @OneToMany(() => JobBriefVersion, (brief) => brief.approvedBy)
  approvedBriefVersions!: Relation<JobBriefVersion[]>;

  @OneToMany(() => RecruitmentRun, (run) => run.createdBy)
  recruitmentRuns!: Relation<RecruitmentRun[]>;

  @OneToMany(() => CandidateDecision, (decision) => decision.recruiter)
  candidateDecisions!: Relation<CandidateDecision[]>;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;
}
