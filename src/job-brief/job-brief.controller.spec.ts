import { Test, TestingModule } from '@nestjs/testing';
import { JobBriefController } from './job-brief.controller.js';
import { JobBriefService } from './job-brief.service.js';

describe('JobBriefController', () => {
  let controller: JobBriefController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [JobBriefController],
      providers: [JobBriefService],
    }).compile();

    controller = module.get<JobBriefController>(JobBriefController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
