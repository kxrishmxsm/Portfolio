export const projects = [
  {
    id: "trade-validation",
    title: "AI Trade Compliance Validation",
    type: "Proof of concept",
    summary: "A reviewer workspace that checks document evidence against policy for export letters of credit.",
    role: "Core feature and AI reliability contributor. Joined an existing plan and project foundation.",
    highlights: [
      "Built document ingestion and improved evidence checks, bounded retries, and fail-closed handling for missing documents.",
      "Delivered Next.js reviewer workflows and took scoped stories from Jira task access for Devin through AI-assisted development, testing, and PR review.",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "Azure AI"],
  },
  {
    id: "enterprise-analytics",
    title: "Enterprise AI Analytics Platform",
    type: "Production",
    summary: "A natural-language interface that turns trade analytics questions into governed database queries.",
    role: "Development, end-to-end manual QA ownership, and defect fixes.",
    highlights: [
      "Worked on LangGraph workflows, MCP tooling, and REST services over Oracle and SQL Server, with Redis rate limiting and Azure Key Vault.",
      "Contributed to platform improvements that reduced LLM token usage by 60% and improved query latency by 40%.",
    ],
    stack: ["LangGraph", "MCP", "FastAPI", "Java 21", "Spring Boot"],
  },
  {
    id: "document-assistant",
    title: "AI Document Assistant",
    type: "Engineering support",
    summary: "An existing enterprise document assistant that streams chat responses with citations.",
    role: "Engineering support and architecture exposure, not original development.",
    highlights: [
      "Built working knowledge of streaming, server-side session handling, and a FastAPI, Angular, and Redis architecture.",
      "Learned how shared AI engineering standards and foundational platform components support consistent application delivery.",
    ],
    stack: ["FastAPI", "Angular", "Redis", "Streaming"],
  },
] as const;

export const skills = [
  { title: "AI & agentic systems", items: ["System prompts", "LangGraph", "LangChain", "MCP", "Tool orchestration", "RAG", "Azure AI models", "Devin", "GitHub Copilot", "Claude", "GPT"] },
  { title: "Backend engineering", items: ["Python", "FastAPI", "Java 21", "Spring Boot 3", "REST APIs", "Microservices", "SQL", "Pydantic", "JPA/JDBC"] },
  { title: "Frontend engineering", items: ["TypeScript", "Next.js", "React", "Angular", "RxJS", "HTML", "CSS", "Apache ECharts"] },
  { title: "Cloud, data & security", items: ["Azure", "Azure Key Vault", "PostgreSQL", "Oracle", "MySQL", "SQL Server", "Redis", "Exposure: OAuth 2.0, CAS, OpenTelemetry"] },
  { title: "Delivery, security & quality", items: ["Rancher local containers", "Docker fundamentals", "Kubernetes Lens logs and pod troubleshooting", "GitHub Actions triggers and triage", "Security finding remediation and CVE exception triage", "SonarQube", "Aqua", "CodeQL", "Arnica", "pytest", "JUnit", "Jira"] },
] as const;

export const leadership = [
  { title: "FinLead · Collaboration & networking", body: "Coordinated cross-team outreach for the FinStarter ESG Hackathon and placed as a Top 3 finalist." },
  { title: "Team enablement · Demos, docs & reviews", body: "Presented the AI prototype to product, leadership, and developers; led knowledge transfer; wrote reusable skills and playbooks to reduce repeated prompt context; kept traceable Jira records; and reviewed QA work and peer defect fixes." },
  { title: "Oracle OCI Generative AI Certified Professional", body: "Earned in 2024." },
  { title: "MEDITRON · AI research", body: "Co-authored a multimodal medical diagnostic AI chatbot research paper (2025)." },
  { title: "Community volunteering", body: "Volunteered at a company walkathon supporting an NGO’s cardiac health work." },
  { title: "B.E. · Computer & Communication Engineering", body: "Sri Eshwar College of Engineering · 2021–2025." },
];
