import { Body, Controller, Param, ParseUUIDPipe, Post, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/jwt-auth.guard.js";
import { RecruitmentRunsService } from "./recruitment-runs.service.js";
import { CurrentUser } from "../auth/decorators/current-user.decorator.js";
import { CreateRecruitmentRunDto } from "./dto/create-recruitment-run.dto.js";

@Controller('recruitment-runs')
@UseGuards(JwtAuthGuard)
export class RecruitmentRunsController {
  constructor(
    private readonly recruitmentRunsService: RecruitmentRunsService,
  ) {}

  @Post(':jobId')
  create(
    @Param('jobId', ParseUUIDPipe) jobId: string,
    @CurrentUser() user: { id: string },
    @Body() dto: CreateRecruitmentRunDto,
  ) {
    return this.recruitmentRunsService.create(jobId, user.id, dto);
  }
}