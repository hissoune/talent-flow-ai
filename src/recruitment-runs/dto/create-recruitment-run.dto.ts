import { IsUUID } from 'class-validator';

export class CreateRecruitmentRunDto {
  @IsUUID()
  jobBriefVersionId!: string;
}