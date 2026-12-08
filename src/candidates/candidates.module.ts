
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';


import { CandidatesController } from './candidates.controller.js';
import { CandidatesService } from './candidates.service.js';
import { Candidate } from '../database/entities/candidate.entity.js';
import { CandidateExperience, CandidateLanguage, CandidateSkill } from '../database/entities/index.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Candidate,
      CandidateSkill,
      CandidateExperience,
      CandidateLanguage,
    ]),
  ],
  controllers: [CandidatesController],
  providers: [CandidatesService],
  exports: [CandidatesService],
})
export class CandidatesModule {}
