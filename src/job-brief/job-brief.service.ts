
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

import { JobBriefVersion } from '../database/entities/job-brief-version.entity.js';
import { Job, JobBriefStatus } from '../database/entities/index.js';


@Injectable()
export class JobBriefService {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async findAllForJob(jobId: string, recruiterId: string) {
    const job = await this.dataSource
      .getRepository(Job)
      .findOne({
        where: {
          id: jobId,
          createdById: recruiterId,
        },
      });

    if (!job) {
      throw new NotFoundException('Job not found.');
    }

    return this.dataSource
      .getRepository(JobBriefVersion)
      .find({
        where: { jobId },
        order: { version: 'DESC' },
      });
  }

  async findOneForJob(
    jobId: string,
    versionId: string,
    recruiterId: string,
  ) {
    const job = await this.dataSource
      .getRepository(Job)
      .findOne({
        where: {
          id: jobId,
          createdById: recruiterId,
        },
      });

    if (!job) {
      throw new NotFoundException('Job not found.');
    }

    const brief = await this.dataSource
      .getRepository(JobBriefVersion)
      .findOne({
        where: {
          id: versionId,
          jobId,
        },
      });

    if (!brief) {
      throw new NotFoundException('Job brief version not found.');
    }

    return brief;
  }

  async approveForJob(
    jobId: string,
    versionId: string,
    recruiterId: string,
  ) {
    return this.dataSource.transaction(async (manager) => {
      const job = await manager.findOne(Job, {
        where: {
          id: jobId,
          createdById: recruiterId,
        },
        lock: { mode: 'pessimistic_write' },
      });

      if (!job) {
        throw new NotFoundException('Job not found.');
      }

      const brief = await manager.findOne(JobBriefVersion, {
        where: {
          id: versionId,
          jobId,
        },
      });

      if (!brief) {
        throw new NotFoundException('Job brief version not found.');
      }

      if (brief.status !== JobBriefStatus.PROPOSED) {
        throw new ConflictException(
          'Only proposed job briefs can be approved.',
        );
      }

      await manager.update(
        JobBriefVersion,
        {
          jobId,
          status: JobBriefStatus.APPROVED,
        },
        {
          status: JobBriefStatus.SUPERSEDED,
        },
      );

      brief.status = JobBriefStatus.APPROVED;
      brief.approvedById = recruiterId;
      brief.approvedAt = new Date();

      return manager.save(JobBriefVersion, brief);
    });
  }

  async rejectForJob(
    jobId: string,
    versionId: string,
    recruiterId: string,
  ) {
    return this.dataSource.transaction(async (manager) => {
      const job = await manager.findOne(Job, {
        where: {
          id: jobId,
          createdById: recruiterId,
        },
        lock: { mode: 'pessimistic_write' },
      });

      if (!job) {
        throw new NotFoundException('Job not found.');
      }

      const brief = await manager.findOne(JobBriefVersion, {
        where: {
          id: versionId,
          jobId,
        },
      });

      if (!brief) {
        throw new NotFoundException('Job brief version not found.');
      }

      if (brief.status !== JobBriefStatus.PROPOSED) {
        throw new ConflictException(
          'Only proposed job briefs can be rejected.',
        );
      }

      brief.status = JobBriefStatus.REJECTED;

      return manager.save(JobBriefVersion, brief);
    });
  }
}
