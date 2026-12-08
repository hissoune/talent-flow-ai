import { Test, TestingModule } from '@nestjs/testing';
import { JobBriefService } from './job-brief.service.js';

describe('JobBriefService', () => {
  let service: JobBriefService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [JobBriefService],
    }).compile();

    service = module.get<JobBriefService>(JobBriefService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
