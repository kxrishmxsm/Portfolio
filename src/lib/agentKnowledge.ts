import { site } from "./site.ts";

const source = (label: string, href: string) => ({ label, href });
const validation = source("Case study 01 · Validation POC", "#trade-validation");
const analytics = source("Case study 02 · Enterprise analytics", "#enterprise-analytics");
const documents = source("Case study 03 · Document assistant", "#document-assistant");
const resume = source("Resume · Professional experience & education", site.resume);
const leadership = source("Leadership · Team enablement", "#leadership-2");
const ai = source("Skills · AI & agentic systems", "#skill-1");
const backend = source("Skills · Backend engineering", "#skill-2");
const frontend = source("Skills · Frontend engineering", "#skill-3");
const cloud = source("Skills · Cloud, data & security", "#skill-4");
const delivery = source("Skills · Delivery, security & quality", "#skill-5");

export const knowledge = [
  {
    title: "Role and location", source: source("Portfolio · Prologue", "#top"),
    cues: ["current role", "her role", "job title", "work at", "works at", "what does she do", "employer", "finastra", "ai coe", "associate software engineer", "bengaluru", "bangalore", "she based", "you based", "her location", "work location", "she join", "did you join", "she joined", "start date", "trade innovation", "years of experience", "how long has she worked"],
    text: "Karishma has been an Associate Software Engineer at Finastra since June 2025, based in Bengaluru, India. She is part of the AI Center of Excellence supporting Trade Innovation and works on AI applications, agentic workflows, and backend APIs.",
    followUp: "What did she contribute to the validation POC?",
  },
  {
    title: "Elevator pitch", source: source("Portfolio · Selected work", "#work"),
    cues: ["why hire", "why should we hire", "why should i hire", "why should i choose", "good fit", "differentiate", "stands out", "strengths", "strong sde candidate", "elevator pitch", "introduce yourself", "about yourself", "about karishma", "about you", "who is karishma", "who is she", "who are you", "summarize her", "overview of her experience", "recruiter summary", "projects"],
    text: "Karishma combines hands-on AI application and backend development with QA ownership. She contributed core features and reliability improvements to a trade compliance POC, contributed to a production analytics platform where she owned manual QA, and shared what she learned through demos, documentation, and peer review.",
    followUp: "What impact did the analytics team deliver?",
  },
  {
    title: "Trade compliance validation POC", source: validation,
    cues: ["trade compliance", "trade validation", "validation poc", "validation prototype", "validate", "export lc", "letter of credit", "letters of credit", "reviewer workspace", "proof of concept", "project foundation", "start the prototype", "who started", "who planned", "who initiated", "next js reviewer"],
    text: "The POC checks evidence in export letters of credit against policy. Karishma joined after the project plan and foundation were in place. She built document ingestion, improved validation reliability, and contributed Next.js/TypeScript reviewer workflows. The backend work used Python/FastAPI, PostgreSQL, and Azure OpenAI, with Rancher/Docker for local runs.",
    followUp: "How did she make the validation agent more reliable?",
  },
  {
    title: "Document ingestion and replay", source: resume,
    cues: ["native document ingestion", "ingestion", "ingest", "async contract", "postman", "synthetic replay", "synthetic export", "replay", "async messaging"],
    text: "Karishma built native document ingestion for the validation POC and a Postman reference harness for the asynchronous messaging contract. She used synthetic export letter-of-credit cases to replay runs end to end.",
    followUp: "What did she contribute to the validation POC?",
  },
  {
    title: "Validation guardrails", source: validation,
    cues: ["guardrail", "guardrails", "reliable", "reliability", "policy check", "policy checks", "policy validation", "missing document", "missing documents", "missing input", "false positive", "false positives", "bounded retry", "bounded retries", "fail closed", "refusal logging", "ungrounded", "hallucination", "hallucinations", "validation agent", "evidence checks"],
    text: "She strengthened policy prompts and evidence checks to avoid unsupported findings while preserving violations confirmed by deterministic rules. She added bounded retries and structured refusal logging, and made the POC stop rather than issue findings if a required document was missing.",
    followUp: "How did she use agents from Jira to PRs?",
  },
  {
    title: "Reviewer workspace and authentication fix", source: resume,
    cues: ["reviewer ui", "saved answer", "run history", "live run tabs", "comment workflow", "reviewer features", "easy auth", "http 422", "422", "user id validation"],
    text: "Her Next.js/TypeScript reviewer work included live run tabs, saved-answer reload, read-only history, and escalation or investigation comments. She also fixed an Azure Easy Auth user-ID validation issue that returned HTTP 422.",
    followUp: "How did she make the validation agent more reliable?",
  },
  {
    title: "AI-assisted delivery and prompt engineering", source: validation,
    cues: ["how do you build agents", "build agents", "agentic sdlc", "ai assisted development", "ai assisted delivery", "jira to", "jira access", "devin", "copilot", "claude", "gpt", "pull request", "playbook", "playbooks", "prompt engineering", "system prompt", "system prompts", "workflow", "workflows", "ai tools"],
    text: "Karishma delivered scoped POC stories from Jira task access for Devin through AI-assisted implementation, testing, and PR review. She used Devin and GitHub Copilot for development, has used Claude and GPT, and wrote reusable guidance for prompt governance and code review.",
    followUp: "How did she make the validation agent more reliable?",
  },
  {
    title: "Enterprise AI analytics platform", source: analytics,
    cues: ["enterprise ai analytics", "analytics platform", "data analytics", "analytics", "natural language to sql", "query orchestration", "langgraph", "model context protocol", "mcp", "tool orchestration", "angular dashboard", "angular dashboards", "spring boot 3", "sql server"],
    text: "The platform turns natural-language questions into governed analytics queries. Karishma developed and enhanced production LangGraph workflows, MCP tools, and Python/FastAPI and Java 21/Spring Boot 3 REST microservices querying Oracle and SQL Server. The product included Angular dashboards.",
    followUp: "What impact did the analytics team deliver?",
  },
  {
    title: "Token and query performance", source: analytics,
    cues: ["impact", "metric", "metrics", "token", "tokens", "token usage", "token reduction", "token optimization", "latency", "query latency", "query performance", "40 percent", "60 percent", "performance improvement"],
    text: "The enterprise analytics team reduced LLM token usage by 60% and improved query latency by 40%. Karishma contributed across orchestration and REST services. The public profile does not attribute those team results to her alone or document a step-by-step performance breakdown.",
    followUp: "What was her role on the analytics platform?",
  },
  {
    title: "QA ownership and test tools", source: analytics,
    cues: ["qa", "manual qa", "manual testing", "quality assurance", "test strategy", "testing", "test", "pytest", "junit", "defect fixes", "defect triage", "test coverage"],
    text: "Karishma owned end-to-end manual QA on the enterprise analytics platform across backend APIs and Angular dashboards. She triaged and fixed defects, kept structured Jira records, and worked with pytest and JUnit unit and integration tests.",
    followUp: "How does she contribute to peer reviews and demos?",
  },
  {
    title: "Rate limiting and secret management", source: analytics,
    cues: ["rate limit", "rate limiting", "rate limiter", "key vault", "secrets management", "secret storage", "secret storing", "per user", "redis rate"],
    text: "On the enterprise analytics platform, Karishma implemented Redis-backed per-user rate limiting and Azure Key Vault secret management. The portfolio describes the approach, not secret values or employer configuration.",
    followUp: "Which databases has she worked with?",
  },
  {
    title: "Document assistant and shared platform", source: documents,
    cues: ["document assistant", "document chat", "streaming", "citations", "bff", "cookie session", "sessions", "platform standards", "shared platform", "foundation", "shared runtime", "platform enablement"],
    text: "She supported an existing document-chat product rather than building it from scratch. Her architecture exposure covered FastAPI, Angular, Redis, server-side BFF sessions, and cited streaming responses. She also gained working knowledge of shared AI platform standards and why reusable foundational components are used.",
    followUp: "What was her role on the analytics platform?",
  },
  {
    title: "Databases", source: cloud,
    cues: ["database", "databases", "postgres", "postgresql", "oracle database", "oracle db", "oracle", "mysql", "sql server", "redis", "data stores", "relational", "persistence"],
    text: "Her database experience includes PostgreSQL on the validation POC and Oracle and SQL Server on the enterprise analytics platform. She lists MySQL and has worked with Redis for rate limiting and in team application contexts.",
    followUp: "How did she use Redis and Azure Key Vault?",
  },
  {
    title: "Languages and backend", source: backend,
    cues: ["tech stack", "stack", "technical skills", "programming languages", "languages", "backend", "python", "fastapi", "java", "spring boot", "typescript", "javascript", "rest api", "rest apis", "microservice", "microservices", "sql", "pydantic", "jpa", "jdbc"],
    text: "Her stack includes Python/FastAPI, Java 21/Spring Boot 3, TypeScript, JavaScript, and SQL. She has worked on REST APIs and microservices, with Pydantic and JPA/JDBC on her skills list. Frontend work includes Next.js and Angular.",
    followUp: "What did she own in manual QA?",
  },
  {
    title: "Frontend", source: frontend,
    cues: ["frontend", "front end", "next js", "react", "angular", "rxjs", "html", "css", "echarts", "user interface"],
    text: "Her frontend work includes Next.js/TypeScript reviewer features on the compliance POC and work with Angular analytics dashboards. Her public skills list also includes React, RxJS, HTML, CSS, and Apache ECharts.",
    followUp: "What reviewer features did she build?",
  },
  {
    title: "AI stack and Azure", source: ai,
    cues: ["ai stack", "llm stack", "ai development", "langchain", "rag", "retrieval augmented generation", "azure openai", "azure ai", "azure models", "azure", "llm models"],
    text: "Her AI skills include LangGraph, LangChain, MCP, tool orchestration, RAG, and system prompts. She worked with Azure OpenAI/Azure AI models on enterprise AI applications and Azure Key Vault for secret management.",
    followUp: "How did she make the validation agent more reliable?",
  },
  {
    title: "DevOps and security boundaries", source: delivery,
    cues: ["devops", "helm", "kubernetes", "k8s", "cluster", "cluster admin", "pod", "pods", "lens", "namespace", "docker", "rancher", "containers", "github actions", "ci cd", "pipeline", "cve", "whitelist", "allowlist", "sonarqube", "aqua", "codeql", "arnica", "scan", "security remediation"],
    text: "Her experience is in local Rancher container runs, Docker fundamentals, Lens log and pod troubleshooting, and triggering and triaging GitHub Actions. She helped remediate findings from SonarQube, Aqua, CodeQL, and Arnica and assisted with CVE exception triage. She does not claim Helm experience, Kubernetes cluster administration, or ownership of CI/CD infrastructure.",
    followUp: "How hands-on is she with OAuth or OpenTelemetry?",
  },
  {
    title: "Authentication and observability boundaries", source: cloud,
    cues: ["oauth", "oauth2", "cas", "opentelemetry", "open telemetry", "otel", "observability", "auth implementation", "authentication", "authorization"],
    text: "OAuth 2.0, CAS, and OpenTelemetry are areas of exposure through projects that use them, not implementations she claims to have owned. An application-level Azure Easy Auth user-ID fix is separate from owning those systems.",
    followUp: "What DevOps tasks has she actually done?",
  },
  {
    title: "Leadership and team enablement", source: leadership,
    cues: ["leadership", "lead a team", "lead people", "how do you lead", "team enablement", "collaboration", "networking", "knowledge transfer", "kt", "peer review", "peer reviews", "demos", "demo", "management", "manager", "stakeholder", "documentation"],
    text: "Karishma presented the POC to product, leadership, and peer developers, led knowledge transfer, wrote reusable instructions and playbooks, and reviewed QA work and peer defect fixes. This is collaboration and initiative, not a claim of formal people management.",
    followUp: "What did she do as a FinLead?",
  },
  {
    title: "FinLead and ESG finalist", source: source("Leadership · FinLead and ESG", "#leadership-1"),
    cues: ["finlead", "finstarter", "esg", "hackathon", "top 3", "finalist", "award", "recognition"],
    text: "As a FinLead, Karishma contributes to collaboration and networking. She helped coordinate cross-team outreach for the FinStarter ESG Hackathon and placed as a Top 3 finalist.",
    followUp: "Tell me about her research paper.",
  },
  {
    title: "Education and CGPA", source: resume,
    cues: ["education", "college", "school", "university", "degree", "graduation", "graduate", "academic", "academics", "studied", "gpa", "cgpa", "grade point average", "sri eshwar", "communication engineering", "8 5"],
    text: "Karishma earned a B.E. in Computer & Communication Engineering from Sri Eshwar College of Engineering (2021–2025), with a CGPA of 8.5/10.",
    followUp: "What certifications has she earned?",
  },
  {
    title: "Oracle certification", source: source("Leadership · Oracle OCI certification", "#leadership-3"),
    cues: ["certification", "certifications", "certified", "certificate", "credential", "credentials", "oci", "oracle cloud infrastructure"],
    text: "She earned the Oracle Cloud Infrastructure Generative AI Certified Professional certification in 2024.",
    followUp: "Tell me about her research paper.",
  },
  {
    title: "Research", source: source("Leadership · MEDITRON research", "#leadership-4"),
    cues: ["research", "research paper", "paper", "publication", "publish", "published", "meditron", "multimodal", "medical diagnostic"],
    text: "Karishma co-authored MEDITRON, a 2025 research paper on a multimodal medical diagnostic AI chatbot.",
    followUp: "What certifications has she earned?",
  },
  {
    title: "Community volunteering", source: source("Leadership · Community volunteering", "#leadership-5"),
    cues: ["volunteering", "volunteer", "volunteered", "community", "walkathon", "ngo", "cardiac", "social impact"],
    text: "She volunteered at a company walkathon supporting an NGO’s cardiac health work.",
    followUp: "What did she do as a FinLead?",
  },
  {
    title: "Contact and resume", source: source("Portfolio · Connect", "#contact"),
    cues: ["resume", "cv", "linkedin", "contact", "reach out", "reach her", "connect", "get in touch", "download"],
    text: "Use the Karishma S M link in the Connect section to reach her on LinkedIn, or choose Download Resume to see her experience and qualifications in PDF format.",
    followUp: "What makes Karishma a strong SDE candidate?",
  },
] as const;
