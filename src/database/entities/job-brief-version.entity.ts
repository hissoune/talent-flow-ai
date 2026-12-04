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
import { JobBriefStatus } from './enums/index.js';
import { Job } from './job.entity.js';
import { JobIntakeSession } from './job-intake-session.entity.js';
import { User } from './user.entity.js';
import { RecruitmentRun } from './recruitment-run.entity.js';

@Entity('job_brief_versions')
@Index('uq_job_brief_version_number', ['jobId', 'version'], { unique: true })
export class JobBriefVersion {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'job_id', type: 'uuid' })
  jobId!: string;

  @ManyToOne(() => Job, (job) => job.briefVersions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'job_id' })
  job!: Relation<Job>;

  @Column({ name: 'intake_session_id', type: 'uuid', nullable: true })
  intakeSessionId!: string | null;

  @ManyToOne(() => JobIntakeSession, (session) => session.briefVersions, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'intake_session_id' })
  intakeSession!: Relation<JobIntakeSession> | null;

  @Column({ type: 'integer' })
  version!: number;

  @Column({ type: 'varchar', length: 240, nullable: true })
  summary!: string | null;

  @Column({ type: 'jsonb' })
  criteria!: Record<string, unknown>;

  @Column({ type: 'enum', enum: JobBriefStatus, default: JobBriefStatus.PROPOSED })
  status!: JobBriefStatus;

  @Column({ name: 'approved_by_id', type: 'uuid', nullable: true })
  approvedById!: string | null;

  @ManyToOne(() => User, (user) => user.approvedBriefVersions, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'approved_by_id' })
  approvedBy!: Relation<User> | null;

  @Column({ name: 'approved_at', type: 'timestamptz', nullable: true })
  approvedAt!: Date | null;

  @OneToMany(() => RecruitmentRun, (run) => run.jobBriefVersion)
  recruitmentRuns!: Relation<RecruitmentRun>[];

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
