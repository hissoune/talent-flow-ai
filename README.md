TalentFlow AI
An AI-assisted recruitment sourcing and candidate evaluation platform.

TalentFlow AI is a project in development that aims to help recruiters turn a hiring request into an evidence-based candidate shortlist. A conversational intake assistant will help clarify the role requirements; an orchestrated AI workflow will then source, screen, and quality-check candidate matches. Recruiters remain responsible for reviewing candidates and making hiring decisions.
Project status: Early development. The NestJS application and initial PostgreSQL schema are set up. The recruitment workflows, AI agents, and user interface are planned and are not yet represented as completed features.

Product vision
A recruiter describes the role they need to fill. TalentFlow AI helps structure that request, searches a candidate database, evaluates relevant profiles against the approved requirements, and presents the results with supporting evidence.

The goal is to reduce repetitive sourcing and initial screening work while keeping the process transparent and under human supervision.
Planned recruitment workflow
1. Create a recruitment request — the recruiter enters an initial job title and description.
2. Conversational intake — the Intake Agent asks clarifying questions and turns the conversation into structured job criteria.
3. Recruiter approval — the recruiter reviews and approves the proposed job brief. The approved brief becomes the criteria for the recruitment run.
4. Candidate sourcing — the Sourcing Agent searches the candidate database for relevant profiles.
5. Candidate screening — the Screening Agent evaluates candidates against the approved criteria and records scores, evidence, strengths, and gaps.
6. Evaluation quality review — the Judge Agent checks screening results for unsupported claims, inconsistencies, and missing evidence.
7. Recruiter review — the recruiter reviews the shortlist and makes the final candidate decisions.
The workflow is intended to run automatically after the recruiter approves the job brief. Human review remains available for exceptional cases and is required for final recruitment decisions.
Planned architecture
Component	Responsibility	Technology
Frontend	Recruiter dashboard and conversational intake interface	React + TypeScript (planned)
Business backend	Authentication, jobs, candidates, recruitment runs, permissions, and business rules	NestJS
Database access	Entity mapping, repositories, and database schema	TypeORM
Database	Persistent application data	PostgreSQL
AI orchestration	Agent execution and recruitment workflows	Mastra (planned)
AI models	Language understanding and candidate evaluation tasks	Model provider to be selected/configured


The intended separation of responsibilities is:
- NestJS owns the application and business domain. It validates requests, enforces permissions, manages persistent records, and controls recruiter decisions.
- Mastra coordinates AI work. It will orchestrate the intake, sourcing, screening, and judge stages and call controlled tools exposed to the workflow.
- PostgreSQL stores the system of record. Agent outputs, evaluations, reviews, workflow progress, and recruiter decisions are intended to be persisted and traceable.
The initial implementation is being kept simple. Additional infrastructure such as RabbitMQ, Redis, object storage, and distributed deployment can be introduced when the workflow requires it.
Current implementation status
Implemented
- NestJS project scaffolded.
- ESM module system selected.
- Vitest selected for testing.
- PostgreSQL connection configured through TypeORM.
- Initial TypeORM entity model added for users, jobs, intake sessions, candidates, recruitment runs, agent evaluations, judge reviews, and recruiter decisions.
- Local PostgreSQL schema successfully synchronized during development.
Planned
- Review and finalize the entity relationships and database constraints.
- Add database migrations before production use.
- Implement authentication and recruiter access control.
- Implement job creation and conversational intake.
- Integrate Mastra and implement the agent workflows.
- Add synthetic candidate seed data for local development and demos.
- Build the React recruiter dashboard.
- Add workflow recovery, retries, auditability, observability, and deployment configuration.
Getting started
Prerequisites
- Node.js compatible with the installed NestJS version.
- npm.
- PostgreSQL running locally or on an accessible server.
- A PostgreSQL database created for this project.
1. Clone the repository
git clone (https://github.com/hissoune/talent-flow-ai.git)
cd talent-flow-ai
2. Install dependencies
npm install
3. Configure environment variables
Create a .env file in the project root:
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=talentflow_ai
DB_USERNAME=postgres
DB_PASSWORD=your_local_postgres_password
Use your own local PostgreSQL credentials. Do not commit .env or real credentials to Git.
4. Start the application
npm run start:dev
The current development configuration uses TypeORM schema synchronization. Ensure the target database exists before starting the application.
Important: synchronize: true is for local development only. It must be disabled before production use. The project will use reviewed TypeORM migrations for controlled schema changes before deployment.

Data and AI safety principles
- Use synthetic candidate profiles for development and demonstrations.
- Do not upload real CVs or personal candidate information to free-tier AI services.
- Candidate match scores are recommendations, not hiring decisions or probabilities of job success.
- Evaluations should cite profile evidence and distinguish missing information from a confirmed lack of a skill.
- Recruiters retain control over candidate decisions.
- Preserve the history of job brief versions, agent evaluations, judge reviews, and recruiter decisions so results remain auditable.
Development notes
The repository is in an early stage and its architecture and schema may evolve as the workflows are specified and implemented. The README will be updated as working features become available.
License
No license has been selected yet. All rights are reserved unless a license is added to this repository.