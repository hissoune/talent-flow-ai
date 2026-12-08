import { Test, TestingModule } from '@nestjs/testing';
import { RecruitmentRunsService } from './recruitment-runs.service.js';

describe('RecruitmentRunsService', () => {
  let service: RecruitmentRunsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RecruitmentRunsService],
    }).compile();

    service = module.get<RecruitmentRunsService>(RecruitmentRunsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
