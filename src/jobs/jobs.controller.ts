
import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';

import { JobsService } from './jobs.service.js';
import { CreateJobDto } from './dto/create-job.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import type { AuthenticatedUser } from '../auth/jwt.strategy.js';
import { UpdateJobDto } from './dto/update-job.dto.js';

@Controller('jobs')
@UseGuards(JwtAuthGuard)
export class JobsController {
  constructor(
    private readonly jobsService: JobsService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(
    @Body() dto: CreateJobDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.jobsService.create(dto, user.id);
  }

  @Get()
  findAll(
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.jobsService.findAllForRecruiter(user.id);
  }

  @Get(':id')
  findOne(
    @Param('id', new ParseUUIDPipe()) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.jobsService.findOneForRecruiter(
      id,
      user.id,
    );
  }

  @Patch(':id')
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateJobDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
  return this.jobsService.updateForRecruiter(
    id,
    user.id,
    dto,
  );
}

@Patch(':id/archive')
archive(
  @Param('id', new ParseUUIDPipe()) id: string,
  @CurrentUser() user: AuthenticatedUser,
) {
  return this.jobsService.archiveForRecruiter(
    id,
    user.id,
  );
}


}
