
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { JobsController } from './jobs.controller.js';
import { JobsService } from './jobs.service.js';

import { Job } from '../database/entities/job.entity.js';
import { JobIntakeSession } from '../database/entities/job-intake-session.entity.js';

import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forFeature([
      Job,
      JobIntakeSession,
    ]),
  ],
  controllers: [JobsController],
  providers: [JobsService],
})
export class JobsModule {}
