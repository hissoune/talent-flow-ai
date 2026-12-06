import { Test, TestingModule } from '@nestjs/testing';
import { IntakeSessionService } from './intake-session.service.js';

describe('IntakeSessionService', () => {
  let service: IntakeSessionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IntakeSessionService],
    }).compile();

    service = module.get<IntakeSessionService>(IntakeSessionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
