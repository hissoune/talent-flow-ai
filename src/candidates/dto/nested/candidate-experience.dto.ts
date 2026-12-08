
import {
  IsBoolean,
  IsDateString,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CandidateExperienceDto {
  @IsString()
  @MaxLength(180)
  jobTitle!: string;

  @IsOptional()
  @IsString()
  @MaxLength(180)
  companyName?: string | null;

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsOptional()
  @IsDateString()
  startedOn?: string | null;

  @IsOptional()
  @IsDateString()
  endedOn?: string | null;

  @IsOptional()
  @IsBoolean()
  isCurrent?: boolean;
}
