
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { LanguageProficiency } from '../../../database/entities/index.js';

export class CandidateLanguageDto {
  @IsString()
  @MaxLength(80)
  language!: string;

  @IsOptional()
  @IsEnum(LanguageProficiency)
  proficiency?: LanguageProficiency;
}
