import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module.js';
import { Job } from '../database/entities/job.entity.js';
import { JobBriefVersion } from '../database/entities/job-brief-version.entity.js';
import { JobBriefController } from './job-brief.controller.js';
import { JobBriefService } from './job-brief.service.js';



@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forFeature([Job, JobBriefVersion]),
  ],
  controllers: [JobBriefController],
  providers: [JobBriefService],
})
export class JobBriefModule {}