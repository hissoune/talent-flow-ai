
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

import { Job } from '../database/entities/job.entity.js';
import { JobIntakeSession } from '../database/entities/job-intake-session.entity.js';

import {
  IntakeSessionStatus,
  JobStatus,
} from '../database/entities/enums/index.js';

import { CreateJobDto } from './dto/create-job.dto.js';
import { UpdateJobDto } from './dto/update-job.dto.js';

@Injectable()
export class JobsService {
  constructor(
    @InjectRepository(Job)
    private readonly jobRepository: Repository<Job>,

    private readonly dataSource: DataSource,
  ) {}

  async create(
    dto: CreateJobDto,
    recruiterId: string,
  ) {
    return this.dataSource.transaction(
      async (manager) => {
        const jobRepository = manager.getRepository(Job);
        const sessionRepository =
          manager.getRepository(JobIntakeSession);

        const job = jobRepository.create({
          title: dto.title,
          description: dto.description ?? null,
          location: dto.location ?? null,
          status: JobStatus.INTAKE,
          createdById: recruiterId,
        });

        const savedJob = await jobRepository.save(job);

        const intakeSession = sessionRepository.create({
          jobId: savedJob.id,
          recruiterId,
          status: IntakeSessionStatus.OPEN,
        });

        const savedSession =
          await sessionRepository.save(intakeSession);

        return {
          job: savedJob,
          intakeSession: savedSession,
        };
      },
    );
  }

  async findAllForRecruiter(recruiterId: string) {
    return this.jobRepository.find({
      where: {
        createdById: recruiterId,
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findOneForRecruiter(
    jobId: string,
    recruiterId: string,
  ) {
    const job = await this.jobRepository.findOne({
      where: {
        id: jobId,
        createdById: recruiterId,
      },
    });

    if (!job) {
      throw new NotFoundException('Job not found.');
    }

    return job;
  }

  async updateForRecruiter(
  jobId: string,
  recruiterId: string,
  dto: UpdateJobDto,
) {
  const job = await this.findOneForRecruiter(
    jobId,
    recruiterId,
  );

  if (
    ![JobStatus.DRAFT, JobStatus.INTAKE].includes(job.status)
  ) {
    throw new ConflictException(
      'This job can no longer be edited directly. Update its recruitment criteria through a new brief version.',
    );
  }

  this.jobRepository.merge(job, dto);

  return this.jobRepository.save(job);
}

async archiveForRecruiter(
  jobId: string,
  recruiterId: string,
) {
  const job = await this.findOneForRecruiter(
    jobId,
    recruiterId,
  );

  if (job.status === JobStatus.ARCHIVED) {
    return job;
  }

  job.status = JobStatus.ARCHIVED;

  return this.jobRepository.save(job);
}
}
