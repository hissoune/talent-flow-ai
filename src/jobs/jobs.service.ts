
import {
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
}
