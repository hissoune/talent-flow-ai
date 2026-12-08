
import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
} from '@nestjs/common';

import { JobBriefService } from './job-brief.service.js';

import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import type { AuthenticatedUser } from '../auth/jwt.strategy.js';

@Controller('job-briefs/:jobId')
@UseGuards(JwtAuthGuard)
export class JobBriefController {
  constructor(
    private readonly jobBriefService: JobBriefService,
  ) {}

  @Get()
  findAll(
    @Param('jobId', new ParseUUIDPipe()) jobId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.jobBriefService.findAllForJob(
      jobId,
      user.id,
    );
  }

  @Get(':versionId')
  findOne(
    @Param('jobId', new ParseUUIDPipe()) jobId: string,
    @Param('versionId', new ParseUUIDPipe()) versionId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.jobBriefService.findOneForJob(
      jobId,
      versionId,
      user.id,
    );
  }

  @Post(':versionId/approve')
  @HttpCode(HttpStatus.OK)
  approve(
    @Param('jobId', new ParseUUIDPipe()) jobId: string,
    @Param('versionId', new ParseUUIDPipe()) versionId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.jobBriefService.approveForJob(
      jobId,
      versionId,
      user.id,
    );
  }

  @Post(':versionId/reject')
  @HttpCode(HttpStatus.OK)
  reject(
    @Param('jobId', new ParseUUIDPipe()) jobId: string,
    @Param('versionId', new ParseUUIDPipe()) versionId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.jobBriefService.rejectForJob(
      jobId,
      versionId,
      user.id,
    );
  }
}
