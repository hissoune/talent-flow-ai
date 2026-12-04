import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { JobStatus } from './enums/index.js';
import { User } from './user.entity.js';
import { JobBriefVersion } from './job-brief-version.entity.js';
import { JobIntakeSession } from './job-intake-session.entity.js';
import { RecruitmentRun } from './recruitment-run.entity.js';

@Entity('jobs')
export class Job {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 180 })
  title!: string;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @Column({ type: 'varchar', length: 160, nullable: true })
  location!: string | null;

  @Column({ type: 'enum', enum: JobStatus, default: JobStatus.DRAFT })
  status!: JobStatus;

  @Column({ name: 'created_by_id', type: 'uuid' })
  createdById!: string;

  @ManyToOne(() => User, (user) => user.jobs, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'created_by_id' })
  createdBy!: Relation<User>;

  @OneToMany(() => JobBriefVersion, (brief) => brief.job)
  briefVersions!: Relation<JobBriefVersion[]>;

  @OneToMany(() => JobIntakeSession, (session) => session.job)
  intakeSessions!: Relation<JobIntakeSession[]>;

  @OneToMany(() => RecruitmentRun, (run) => run.job)
  recruitmentRuns!: Relation<RecruitmentRun[]>;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;
}
