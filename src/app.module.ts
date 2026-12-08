import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TALENTFLOW_ENTITIES } from './database/entities/entity-list.js';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { JobsModule } from './jobs/jobs.module.js';
import { IntakeSessionModule } from './intake-session/intake-session.module.js';
import { JobBriefModule } from './job-brief/job-brief.module.js';
import { CandidatesModule } from './candidates/candidates.module.js';
import { RecruitmentRunsModule } from './recruitment-runs/recruitment-runs.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,  
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      entities: TALENTFLOW_ENTITIES,
      synchronize: true,
    }),
    AuthModule,
    UsersModule,
    JobsModule,
    IntakeSessionModule,
    JobBriefModule,
    CandidatesModule,
    RecruitmentRunsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
