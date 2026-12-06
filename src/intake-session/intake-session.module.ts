
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { IntakeSessionService } from './intake-session.service.js';
import { IntakeSessionController } from './intake-session.controller.js';

import { Job } from '../database/entities/job.entity.js';
import { JobIntakeSession } from '../database/entities/job-intake-session.entity.js';

import { AuthModule } from '../auth/auth.module.js';
import { IntakeMessage } from '../database/entities/intake-message.entity.js';
import { HttpModule } from '@nestjs/axios';
import { JobBriefVersion } from '../database/entities/job-brief-version.entity.js';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forFeature([Job, JobIntakeSession,IntakeMessage,JobBriefVersion]),
      HttpModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        baseURL: configService.getOrThrow<string>('MASTRA_OPEN_URL'),
        timeout: 60000,
      }),
    }),
  ],
  controllers: [IntakeSessionController],
  providers: [IntakeSessionService],
})
export class IntakeSessionModule {}
