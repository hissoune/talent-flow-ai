import { Test, TestingModule } from '@nestjs/testing';
import { IntakeSessionController } from './intake-session.controller.js';
import { IntakeSessionService } from './intake-session.service.js';

describe('IntakeSessionController', () => {
  let controller: IntakeSessionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IntakeSessionController],
      providers: [IntakeSessionService],
    }).compile();

    controller = module.get<IntakeSessionController>(IntakeSessionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
