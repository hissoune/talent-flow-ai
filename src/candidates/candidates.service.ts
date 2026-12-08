
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource, EntityManager } from 'typeorm';

import { CreateCandidateDto } from './dto/create-candidate.dto.js';
import { UpdateCandidateDto } from './dto/update-candidate.dto.js';
import { Candidate } from '../database/entities/candidate.entity.js';
import { CandidateSkill } from '../database/entities/candidate-skill.entity.js';
import { CandidateExperience } from '../database/entities/candidate-experience.entity.js';
import { CandidateLanguage } from '../database/entities/candidate-language.entity.js';
import { LanguageProficiency } from '../database/entities/index.js';

@Injectable()
export class CandidatesService {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async create(dto: CreateCandidateDto) {
    return this.dataSource.transaction(async (manager) => {
      const candidate = manager.create(Candidate, {
        fullName: dto.fullName.trim(),
        headline: dto.headline?.trim() ?? null,
        location: dto.location?.trim() ?? null,
        yearsExperience: dto.yearsExperience ?? null,
        professionalSummary: dto.professionalSummary ?? null,
        ...(dto.source !== undefined && { source: dto.source }),
        ...(dto.isActive !== undefined && { isActive: dto.isActive }),
      });

      const savedCandidate = await manager.save(Candidate, candidate);

      await Promise.all([
        ...(dto.skills !== undefined
          ? [this.replaceSkills(manager, savedCandidate.id, dto.skills)]
          : []),
        ...(dto.experiences !== undefined
          ? [this.replaceExperiences(manager, savedCandidate.id, dto.experiences)]
          : []),
        ...(dto.languages !== undefined
          ? [this.replaceLanguages(manager, savedCandidate.id, dto.languages)]
          : []),
      ]);

      return this.findOneWithManager(manager, savedCandidate.id);
    });
  }

  async createMany(dtos: CreateCandidateDto[]) {
  return Promise.all(dtos.map((dto) => this.create(dto)));
}

  async findAll() {
    return this.dataSource.getRepository(Candidate).find({
      relations: {
        skills: true,
        experiences: true,
        languages: true,
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findOne(id: string) {
    const candidate = await this.dataSource
      .getRepository(Candidate)
      .findOne({
        where: { id },
        relations: {
          skills: true,
          experiences: true,
          languages: true,
        },
      });

    return (
      candidate ??
      (() => {
        throw new NotFoundException('Candidate not found.');
      })()
    );
  }

  async update(id: string, dto: UpdateCandidateDto) {
    return this.dataSource.transaction(async (manager) => {
      const candidate = await manager.findOne(Candidate, {
        where: { id },
        lock: { mode: 'pessimistic_write' },
      });

      const existingCandidate =
        candidate ??
        (() => {
          throw new NotFoundException('Candidate not found.');
        })();

      const {
        skills,
        experiences,
        languages,
        ...candidateFields
      } = dto;

      Object.assign(candidateFields, {
        fullName:
          candidateFields.fullName === undefined
            ? existingCandidate.fullName
            : candidateFields.fullName.trim(),
        headline:
          candidateFields.headline === undefined
            ? existingCandidate.headline
            : candidateFields.headline?.trim() ?? null,
        location:
          candidateFields.location === undefined
            ? existingCandidate.location
            : candidateFields.location?.trim() ?? null,
      });

      Object.assign(existingCandidate, candidateFields);

      await manager.save(Candidate, existingCandidate);

      await Promise.all([
        ...(skills !== undefined
          ? [this.replaceSkills(manager, id, skills)]
          : []),
        ...(experiences !== undefined
          ? [this.replaceExperiences(manager, id, experiences)]
          : []),
        ...(languages !== undefined
          ? [this.replaceLanguages(manager, id, languages)]
          : []),
      ]);

      return this.findOneWithManager(manager, id);
    });
  }

  async deactivate(id: string) {
    return this.setActiveStatus(id, false);
  }

  async activate(id: string) {
    return this.setActiveStatus(id, true);
  }

  private async setActiveStatus(id: string, isActive: boolean) {
    const repository = this.dataSource.getRepository(Candidate);

    const candidate = await repository.findOne({ where: { id } });

    return candidate
      ? repository.save(Object.assign(candidate, { isActive }))
      : Promise.reject(new NotFoundException('Candidate not found.'));
  }

  private async replaceSkills(
    manager: EntityManager,
    candidateId: string,
    skills: NonNullable<CreateCandidateDto['skills']>,
  ) {
    const normalizedSkills = skills.map((skill) => ({
      ...skill,
      skillName: skill.skillName.trim(),
      normalizedName: this.normalizeSkillName(skill.skillName),
    }));

    const uniqueNames = new Set(
      normalizedSkills.map((skill) => skill.normalizedName),
    );

    if (uniqueNames.size !== normalizedSkills.length) {
      throw new ConflictException(
        'A candidate cannot have duplicate skills.',
      );
    }

    await manager.delete(CandidateSkill, { candidateId });

    const entities = normalizedSkills.map((skill) =>
      manager.create(CandidateSkill, {
        candidateId,
        skillName: skill.skillName,
        normalizedName: skill.normalizedName,
        yearsExperience: skill.yearsExperience ?? null,
        proficiency: skill.proficiency ?? null,
      }),
    );

    return manager.save(CandidateSkill, entities);
  }

  private async replaceExperiences(
    manager: EntityManager,
    candidateId: string,
    experiences: NonNullable<CreateCandidateDto['experiences']>,
  ) {
    await manager.delete(CandidateExperience, { candidateId });

    const entities = experiences.map((experience) =>
      manager.create(CandidateExperience, {
        candidateId,
        jobTitle: experience.jobTitle.trim(),
        companyName: experience.companyName?.trim() ?? null,
        description: experience.description ?? null,
        startedOn: experience.startedOn ?? null,
        endedOn: experience.endedOn ?? null,
        isCurrent: experience.isCurrent ?? false,
      }),
    );

    return manager.save(CandidateExperience, entities);
  }

  private async replaceLanguages(
    manager: EntityManager,
    candidateId: string,
    languages: NonNullable<CreateCandidateDto['languages']>,
  ) {
    const normalizedNames = languages.map((item) =>
      item.language.trim().toLowerCase(),
    );

    if (new Set(normalizedNames).size !== normalizedNames.length) {
      throw new ConflictException(
        'A candidate cannot have duplicate languages.',
      );
    }

    await manager.delete(CandidateLanguage, { candidateId });

    const entities = languages.map((item) =>
      manager.create(CandidateLanguage, {
        candidateId,
        language: item.language.trim(),
        proficiency: item.proficiency ?? LanguageProficiency.UNKNOWN,
      }),
    );

    return manager.save(CandidateLanguage, entities);
  }

  private normalizeSkillName(skillName: string): string {
    return skillName
      .normalize('NFKC')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ');
  }

  private async findOneWithManager(
    manager: EntityManager,
    id: string,
  ) {
    return manager.findOneOrFail(Candidate, {
      where: { id },
      relations: {
        skills: true,
        experiences: true,
        languages: true,
      },
    });
  }
}
