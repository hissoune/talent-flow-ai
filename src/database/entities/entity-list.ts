import { User } from './user.entity.js';
import { Job } from './job.entity.js';
import { JobIntakeSession } from './job-intake-session.entity.js';
import { IntakeMessage } from './intake-message.entity.js';
import { JobBriefVersion } from './job-brief-version.entity.js';
import { Candidate } from './candidate.entity.js';
import { CandidateSkill } from './candidate-skill.entity.js';
import { CandidateExperience } from './candidate-experience.entity.js';
import { CandidateLanguage } from './candidate-language.entity.js';
import { RecruitmentRun } from './recruitment-run.entity.js';
import { WorkflowStepExecution } from './workflow-step-execution.entity.js';
import { RunCandidate } from './run-candidate.entity.js';
import { ScreeningEvaluation } from './screening-evaluation.entity.js';
import { ScreeningCriterionResult } from './screening-criterion-result.entity.js';
import { JudgeReview } from './judge-review.entity.js';
import { JudgeIssue } from './judge-issue.entity.js';
import { CandidateDecision } from './candidate-decision.entity.js';
import { AgentExecutionLog } from './agent-execution-log.entity.js';

export const TALENTFLOW_ENTITIES = [
  User,
  Job,
  JobIntakeSession,
  IntakeMessage,
  JobBriefVersion,
  Candidate,
  CandidateSkill,
  CandidateExperience,
  CandidateLanguage,
  RecruitmentRun,
  WorkflowStepExecution,
  RunCandidate,
  ScreeningEvaluation,
  ScreeningCriterionResult,
  JudgeReview,
  JudgeIssue,
  CandidateDecision,
  AgentExecutionLog,
];
