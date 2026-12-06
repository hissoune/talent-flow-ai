
import { BadGatewayException, BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Job } from '../database/entities/job.entity.js';
import { JobIntakeSession } from '../database/entities/job-intake-session.entity.js';
import { IntakeMessageRole, IntakeSessionStatus, JobBriefStatus } from '../database/entities/enums/index.js';
import { IntakeMessage } from '../database/entities/intake-message.entity.js';
import { SendMessageDto } from './dto/send-message.dto.js';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { JobBriefVersion } from '../database/entities/job-brief-version.entity.js';

@Injectable()
export class IntakeSessionService {
  constructor(
    @InjectRepository(Job)
    private readonly jobRepository: Repository<Job>,

    @InjectRepository(JobIntakeSession)
    private readonly sessionRepository: Repository<JobIntakeSession>,

    @InjectRepository(IntakeMessage)
    private readonly messageRepository: Repository<IntakeMessage>,

    @InjectRepository(JobBriefVersion)
    private readonly jobBriefVersionRepository: Repository<JobBriefVersion>,

    private readonly httpService: HttpService,
  ) {}

  async findOpenSessionForRecruiter(
    jobId: string,
    recruiterId: string,
  ) {
    const job = await this.jobRepository.findOne({
      where: {
        id: jobId,
        createdById: recruiterId,
      },
      select: {
        id: true,
      },
    });

    if (!job) {
      throw new NotFoundException('Job not found.');
    }

    const session = await this.sessionRepository.findOne({
      where: {
        jobId: job.id,
        recruiterId,
        status: IntakeSessionStatus.OPEN,
      },
      order: {
        createdAt: 'DESC',
      },
    });

    if (!session) {
      throw new NotFoundException(
        'No open intake session found for this job.',
      );
    }

    return session;
  }


async findMessagesForRecruiter(
  sessionId: string,
  recruiterId: string,
) {
  const session = await this.sessionRepository.findOne({
    where: {
      id: sessionId,
      recruiterId,
    },
    select: {
      id: true,
    },
  });

  if (!session) {
    throw new NotFoundException('Intake session not found.');
  }

  return this.messageRepository.find({
    where: {
      sessionId: session.id,
    },
    order: {
      createdAt: 'ASC',
    },
  });
}



async sendRecruiterMessage(
  sessionId: string,
  recruiterId: string,
  dto: SendMessageDto,
) {
  const session = await this.sessionRepository.findOne({
    where: {
      id: sessionId,
      recruiterId,
    },
  });

  if (!session) {
    throw new NotFoundException('Intake session not found.');
  }

  if (session.status !== IntakeSessionStatus.OPEN) {
    throw new ConflictException(
      'This intake session is no longer open.',
    );
  }

  const job = await this.jobRepository.findOne({
    where: {
      id: session.jobId,
      createdById: recruiterId,
    },
  });

  if (!job) {
    throw new NotFoundException('Job not found.');
  }

  const recruiterMessage = this.messageRepository.create({
    sessionId: session.id,
    role: IntakeMessageRole.RECRUITER,
    content: dto.content.trim(),
    metadata: null,
  });

  const savedRecruiterMessage =
    await this.messageRepository.save(recruiterMessage);

  const conversation = await this.messageRepository.find({
    where: {
      sessionId: session.id,
    },
    order: {
      createdAt: 'ASC',
      id: 'ASC',
    },
  });

  const agentResponse = await this.generateAgentResponse(
    job,
    conversation,
  );

  const assistantMessage = this.messageRepository.create({
    sessionId: session.id,
    role: IntakeMessageRole.ASSISTANT,
    content: agentResponse,
    metadata: null,
  });

  const savedAssistantMessage =
    await this.messageRepository.save(assistantMessage);

  return {
    recruiterMessage: savedRecruiterMessage,
    assistantMessage: savedAssistantMessage,
  };
}




private async generateAgentResponse(
  job: Job,
  messages: IntakeMessage[],
): Promise<string> {
  const conversationMessages = messages
    .filter(
      (message) =>
        message.role === IntakeMessageRole.RECRUITER ||
        message.role === IntakeMessageRole.ASSISTANT,
    )
    .map((message) => ({
      role:
        message.role === IntakeMessageRole.RECRUITER
          ? 'user'
          : 'assistant',
      content: message.content,
    }));

  const response = await firstValueFrom(
    this.httpService.post('http://localhost:4111/intake/respond', {
      context: {
        job: {
          title: job.title,
          description: job.description,
          location: job.location,
        },
      },
      messages: conversationMessages,
    }),
  );

  const agentText = response.data?.text;

  if (typeof agentText !== 'string' || !agentText.trim()) {
    throw new Error('Mastra returned an empty agent response.');
  }

  return agentText;
}


async extractJobBriefForRecruiter(
  sessionId: string,
  recruiterId: string,
) {
  const session = await this.sessionRepository.findOne({
    where: { id: sessionId, recruiterId },
  });

  if (!session) {
    throw new NotFoundException('Intake session not found.');
  }

  if (session.status !== IntakeSessionStatus.OPEN) {
    throw new ConflictException('This intake session is not open.');
  }

  const job = await this.jobRepository.findOne({
    where: {
      id: session.jobId,
      createdById: recruiterId,
    },
  });

  if (!job) {
    throw new NotFoundException('Job not found.');
  }

  const messages = await this.messageRepository.find({
    where: { sessionId },
    order: {
      createdAt: 'ASC',
      id: 'ASC',
    },
  });

  const conversationMessages = messages
    .filter(
      (message) =>
        message.role === IntakeMessageRole.RECRUITER ||
        message.role === IntakeMessageRole.ASSISTANT,
    )
    .map((message) => ({
      role:
        message.role === IntakeMessageRole.RECRUITER
          ? ('user' as const)
          : ('assistant' as const),
      content: message.content,
    }));

  if (!conversationMessages.some((message) => message.role === 'user')) {
    throw new BadRequestException(
      'The recruiter conversation is empty.',
    );
  }

  const response = await firstValueFrom(
    this.httpService.post(
      process.env.MASTRA_CUSTOM_URL!,
      {
        inputData: {
          context: {
            job: {
              title: job.title,
              description: job.description,
              location: job.location,
            },
          },
          messages: conversationMessages,
        },
      },
      { timeout: 120000 },
    ),
  );

  const workflowResult = response.data as {
    status?: string;
    result?: Record<string, unknown>;
  };

  if (
    workflowResult.status !== 'success' ||
    !workflowResult.result ||
    typeof workflowResult.result !== 'object' ||
    Array.isArray(workflowResult.result)
  ) {
    throw new BadGatewayException(
      'Job brief extraction failed.',
    );
  }

  const criteria = workflowResult.result;

  const latestVersion = await this.jobBriefVersionRepository.findOne({
    where: { jobId: job.id },
    order: { version: 'DESC' },
  });

  const summary =
    typeof criteria.description === 'string'
      ? criteria.description.slice(0, 240)
      : typeof criteria.jobTitle === 'string'
        ? criteria.jobTitle.slice(0, 240)
        : job.title.slice(0, 240);

  const briefVersion = this.jobBriefVersionRepository.create({
    jobId: job.id,
    intakeSessionId: session.id,
    version: (latestVersion?.version ?? 0) + 1,
    summary,
    criteria,
    status: JobBriefStatus.PROPOSED,
  });

  return this.jobBriefVersionRepository.save(briefVersion);
}


}
