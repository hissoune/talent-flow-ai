
import {
  IsArray,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsBoolean,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';


import { CandidateSkillDto } from './nested/candidate-skill.dto.js';
import { CandidateExperienceDto } from './nested/candidate-experience.dto.js';
import { CandidateLanguageDto } from './nested/candidate-language.dto.js';
import { CandidateSource } from '../../database/entities/index.js';

export class CreateCandidateDto {
  @IsString()
  @MaxLength(180)
  fullName!: string;

  @IsOptional()
  @IsString()
  @MaxLength(180)
  headline?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(160)
  location?: string | null;

  @IsOptional()
  @IsNumber()
  @Min(0)
  yearsExperience?: number | null;

  @IsOptional()
  @IsString()
  professionalSummary?: string | null;

  @IsOptional()
  @IsEnum(CandidateSource)
  source?: CandidateSource;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CandidateSkillDto)
  skills?: CandidateSkillDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CandidateExperienceDto)
  experiences?: CandidateExperienceDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CandidateLanguageDto)
  languages?: CandidateLanguageDto[];
}
