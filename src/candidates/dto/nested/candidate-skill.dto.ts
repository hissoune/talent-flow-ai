
import {
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CandidateSkillDto {
  @IsString()
  @MaxLength(120)
  skillName!: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  yearsExperience?: number | null;

  @IsOptional()
  @IsString()
  @MaxLength(40)
  proficiency?: string | null;
}
