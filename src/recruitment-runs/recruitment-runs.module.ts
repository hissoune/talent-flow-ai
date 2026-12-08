import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Job } from '../database/entities/job.entity.js';
import { JobBriefVersion } from '../database/entities/job-brief-version.entity.js';
import { RecruitmentRun } from '../database/entities/recruitment-run.entity.js';
import { WorkflowStepExecution } from '../database/entities/workflow-step-execution.entity.js';

import { RecruitmentRunsController } from './recruitment-runs.controller.js';
import { RecruitmentRunsService } from './recruitment-runs.service.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Job,
      JobBriefVersion,
      RecruitmentRun,
      WorkflowStepExecution,
    ]),
  ],
  controllers: [RecruitmentRunsController],
  providers: [RecruitmentRunsService],
  exports: [RecruitmentRunsService],
})
export class RecruitmentRunsModule {}