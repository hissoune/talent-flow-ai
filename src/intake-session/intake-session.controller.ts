
import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
} from '@nestjs/common';

import { IntakeSessionService } from './intake-session.service.js';

import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import type { AuthenticatedUser } from '../auth/jwt.strategy.js';
import { SendMessageDto } from './dto/send-message.dto.js';

@Controller('intake-sessions')
@UseGuards(JwtAuthGuard)
export class IntakeSessionController {
  constructor(
    private readonly intakeSessionService: IntakeSessionService,
  ) {}

  @Get('by-job/:jobId')
  findByJob(
    @Param('jobId', new ParseUUIDPipe()) jobId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.intakeSessionService.findOpenSessionForRecruiter(
      jobId,
      user.id,
    );
  }


@Get(':sessionId/messages')
findMessages(
  @Param('sessionId', new ParseUUIDPipe()) sessionId: string,
  @CurrentUser() user: AuthenticatedUser,
) {
  return this.intakeSessionService.findMessagesForRecruiter(
    sessionId,
    user.id,
  );
}


@Post(':sessionId/messages')
sendMessage(
  @Param('sessionId', new ParseUUIDPipe()) sessionId: string,
  @Body() dto: SendMessageDto,
  @CurrentUser() user: AuthenticatedUser,
) {
  return this.intakeSessionService.sendRecruiterMessage(
    sessionId,
    user.id,
    dto,
  );
}

@Post(':sessionId/brief-versions/extract')
extractJobBrief(
  @Param('sessionId', new ParseUUIDPipe()) sessionId: string,
  @CurrentUser() user: AuthenticatedUser,
) {
  return this.intakeSessionService.extractJobBriefForRecruiter(
    sessionId,
    user.id,
  );
}

}
