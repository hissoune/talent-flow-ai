import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

import { Job } from '../database/entities/job.entity.js';
import { JobBriefVersion } from '../database/entities/job-brief-version.entity.js';
import { RecruitmentRun } from '../database/entities/recruitment-run.entity.js';
import { WorkflowStepExecution } from '../database/entities/workflow-step-execution.entity.js';

import {
  JobStatus,
  JobBriefStatus,
  RecruitmentRunStatus,
  WorkflowStep,
  WorkflowStepStatus,
} from '../database/entities/enums/index.js';

import { CreateRecruitmentRunDto } from './dto/create-recruitment-run.dto.js';

@Injectable()
export class RecruitmentRunsService {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async create(jobId: string, recruiterId: string, dto: CreateRecruitmentRunDto) {
    return this.dataSource.transaction(async (manager) => {
      const job = await manager.findOne(Job, {
        where: { id: jobId },
      });

      if (!job) {
        throw new NotFoundException('Job not found');
      }

      if (job.createdById !== recruiterId) {
        throw new ForbiddenException('You cannot create a run for this job');
      }

      if (job.status !== JobStatus.READY) {
        throw new BadRequestException(
          'The job must be READY before creating a recruitment run',
        );
      }

      const briefVersion = await manager.findOne(JobBriefVersion, {
        where: {
          id: dto.jobBriefVersionId,
          jobId,
        },
      });

      if (!briefVersion) {
        throw new NotFoundException('Job brief version not found');
      }

      if (briefVersion.status !== JobBriefStatus.APPROVED) {
        throw new BadRequestException(
          'The job brief version must be APPROVED',
        );
      }

      const run = await manager.save(
        RecruitmentRun,
        manager.create(RecruitmentRun, {
          jobId,
          jobBriefVersionId: briefVersion.id,
          createdById: recruiterId,
          status: RecruitmentRunStatus.QUEUED,
        }),
      );

      const steps = [
        WorkflowStep.SOURCING,
        WorkflowStep.SCREENING,
        WorkflowStep.JUDGING,
      ].map((step) =>
        manager.create(WorkflowStepExecution, {
          runId: run.id,
          step,
          status: WorkflowStepStatus.PENDING,
          attempt: 1,
        }),
      );

      await manager.save(WorkflowStepExecution, steps);

      return {
        ...run,
        workflowSteps: steps,
      };
    });
  }
}