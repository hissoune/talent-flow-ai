import { Test, TestingModule } from '@nestjs/testing';
import { RecruitmentRunsController } from './recruitment-runs.controller.js';
import { RecruitmentRunsService } from './recruitment-runs.service.js';

describe('RecruitmentRunsController', () => {
  let controller: RecruitmentRunsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RecruitmentRunsController],
      providers: [RecruitmentRunsService],
    }).compile();

    controller = module.get<RecruitmentRunsController>(RecruitmentRunsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
