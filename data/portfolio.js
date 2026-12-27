/**
 * Portfolio content configuration for Pushp Hans.
 *
 * To add a new project later, copy one object inside `projects` below
 * and edit its fields. Empty links ("") are hidden automatically so there
 * are never broken buttons on the live page.
 *
 * Available architecture diagram presets for `diagram`:
 *   "monolith"      - API gateway + modules + Postgres/pgvector + Redis + LangGraph
 *   "microservices" - Commerce & AI services + Qdrant + Redis + Celery workers
 *   "voice-agent"   - Conversational interface + guardrails + CRM tools + app data
 *   "mobile-b2b"    - Role-based Flutter client + REST API + backend workflows
 *   "generic"       - Clean 3-layer blueprint (Client -> Service -> Data/AI)
 */

window.PORTFOLIO = {
  profile: {
    name: "Pushp Hans",
    role: "GenAI & Backend Engineer",
    focus: "Python, FastAPI & LangGraph",
    location: "Jammu, India",
    email: "pushp.hans.official@gmail.com",
    phone: "+91-6006581286",
    github: "https://github.com/pushphans",
    linkedin: "https://linkedin.com/in/pushphans",
    summary:
      "I build Python backend services, PostgreSQL-backed systems, and production LangGraph agents. My work focuses on async APIs, safe tool execution, caching, and cutting latency where it matters.",
    availability: "Open to backend, applied AI, and full-stack product engineering roles.",
    // Optional: drop your resume PDF into assets/Pushp_Hans_Resume.pdf and set path below.
    resumeUrl: "",
  },

  /**
   * Projects displayed in the Selected Work ledger.
   * Keep `category` aligned with the filter labels below: "ai", "backend", or "mobile".
   * A project can appear under multiple categories via `tags`.
   */
  categories: [
    { id: "all", label: "All" },
    { id: "ai", label: "AI agents" },
    { id: "backend", label: "Backend" },
    { id: "mobile", label: "Mobile" },
  ],

  projects: [
    {
      id: "corpassist",
      title: "CorpAssist",
      subtitle: "Enterprise HR & IT Helpdesk",
      scope: "Modular monolith",
      categories: ["ai", "backend"],
      year: "2025",
      defaultOpen: true,
      summary:
        "A modular-monolith HR and IT helpdesk combining FastAPI, async SQLAlchemy, PostgreSQL/pgvector, and LangGraph tools for internal policy retrieval, ticket workflows, and leave approvals.",
      architectureNote:
        "Repository-based data access keeps domain modules cleanly separated inside one deployable service, while Redis handles read-heavy employee profiles and open ticket lists with write-time invalidation.",
      highlights: [
        "Built with FastAPI, async SQLAlchemy, PostgreSQL/pgvector, JWT access and refresh tokens, and the repository pattern.",
        "Implemented Redis cache-aside for employee profiles and open tickets with write-time invalidation, and tuned related-record queries with selectinload.",
        "Integrated LangGraph tools for policy retrieval, support tickets, and leave requests with human-in-the-loop approvals, persistent conversation state, SSE streaming, and background tasks.",
      ],
      stack: [
        "Python",
        "FastAPI",
        "Async SQLAlchemy",
        "PostgreSQL",
        "pgvector",
        "Redis",
        "LangGraph",
        "JWT",
        "SSE",
      ],
      diagram: "monolith",
      visibilityNote: "Architecture breakdown",
      // Paste real URLs here when public:
      links: {
        github: "",
        live: "",
      },
      // Optional screenshot path (e.g. "./assets/projects/corpassist.png")
      image: "",
    },
    {
      id: "orderguard",
      title: "OrderGuard",
      subtitle: "E-Commerce & AI Dispute Platform",
      scope: "Microservices",
      categories: ["ai", "backend"],
      year: "2025",
      defaultOpen: false,
      summary:
        "Independent commerce and AI FastAPI services communicating over internal REST with isolated database access, idempotent refund APIs, Qdrant policy RAG, and asynchronous Celery workers.",
      architectureNote:
        "Service boundaries isolate order state from LLM orchestration. Timeout and retry policies on async HTTPX calls keep dispute handling resilient under slow downstream responses.",
      highlights: [
        "Engineered separate commerce and AI FastAPI services with internal REST calls, isolated database access, and idempotent refund endpoints.",
        "Implemented LangGraph supervisor and worker orchestration with Qdrant policy RAG and asynchronous HTTPX calls with timeouts and retries.",
        "Added Redis caching and rate limiting alongside Celery workers for asynchronous policy ingestion and refund processing with task-status tracking.",
      ],
      stack: [
        "Python",
        "FastAPI",
        "Microservices",
        "LangGraph",
        "Qdrant",
        "Redis",
        "Celery",
        "HTTPX",
        "Docker Compose",
      ],
      diagram: "microservices",
      visibilityNote: "Architecture breakdown",
      links: {
        github: "",
        live: "",
      },
      image: "",
    },
    {
      id: "multi-agent-crm",
      title: "Multi-Agent Voice & CRM Assistant",
      subtitle: "Production CRM automation",
      scope: "Employer production project",
      categories: ["ai", "backend"],
      year: "2025",
      defaultOpen: false,
      summary:
        "A production CRM assistant built with FastAPI and LangGraph that connects conversational workflows with guarded backend tools and live application data for user-facing interactions.",
      architectureNote:
        "All model tool invocations pass through explicit guardrails before touching application records, keeping conversational execution predictable and grounded in verified data.",
      highlights: [
        "Integrated conversational agent workflows with FastAPI services and existing CRM application data.",
        "Designed guarded backend tools so model-driven actions stay bounded and auditable during user-facing interactions.",
        "Delivered as a production employer system alongside ongoing latency and reliability improvements.",
      ],
      stack: ["Python", "FastAPI", "LangGraph", "Tool Calling", "Guardrails", "CRM APIs"],
      diagram: "voice-agent",
      visibilityNote: "Private employer system",
      links: {
        github: "",
        live: "",
      },
      image: "",
    },
    {
      id: "pharma-b2b-app",
      title: "B2B Pharmaceutical Mobile App",
      subtitle: "Role-based commercial workflows",
      scope: "Freelance delivery",
      categories: ["mobile"],
      year: "2025",
      defaultOpen: false,
      summary:
        "A production B2B mobile application delivered independently for a pharmaceutical business, covering role-based workflows, backend API integrations, and store-ready deployment.",
      architectureNote:
        "Delivered concurrently during an internship across a tight March to April 2025 engagement, taking requirements through backend integration and production release.",
      highlights: [
        "Built role-based mobile workflows tailored to pharmaceutical B2B operations.",
        "Integrated client application screens cleanly with backend REST services.",
        "Owned end-to-end delivery and production deployment.",
      ],
      stack: ["Flutter", "Dart", "REST APIs", "Role-Based Workflows", "Deployment"],
      diagram: "mobile-b2b",
      visibilityNote: "Client delivery",
      links: {
        github: "",
        live: "",
      },
      image: "",
    },
  ],

  experience: [
    {
      period: "Oct 2025 to Present",
      company: "Zonixsoft Private Limited",
      role: "Flutter & Applied AI Engineer",
      location: "Jammu, India",
      summary:
        "Leading backend applied-AI systems and production mobile releases in one seat.",
      points: [
        "Built and deployed a production LangGraph AI-agent backend using Python, FastAPI, and PostgreSQL, integrating LLM workflows with application data and internal tools.",
        "Implemented tool calling, dynamic SQL generation, conversational memory, and safety guardrails for contextual, database-backed interactions.",
        "Optimized production AI prompt pipelines and execution flows, reducing end-to-end latency by 80%, from approximately 35 seconds to under 7 seconds.",
        "Owned development and delivery of production Flutter applications, integrating backend services, CI/CD pipelines, and Android/iOS releases.",
      ],
    },
    {
      period: "Jan 2025 to Jul 2025",
      company: "Codices Technologies LLP",
      role: "Flutter Developer Intern",
      location: "Gurgaon, India",
      summary:
        "Cross-platform feature development, API integration, and production debugging.",
      points: [
        "Developed cross-platform application features, integrated REST APIs, implemented responsive interfaces, and resolved production issues alongside senior engineers.",
      ],
    },
    {
      period: "Mar 2025 to Apr 2025",
      company: "Independent",
      role: "Freelance Software Developer",
      location: "Remote",
      summary: "Concurrent client engagement shipped end to end.",
      points: [
        "Delivered a production B2B mobile application for a pharmaceutical business with role-based workflows, backend integrations, and deployment.",
      ],
    },
  ],

  capabilities: [
    {
      group: "Languages & backend",
      items:
        "Python, SQL, FastAPI, Asyncio, REST APIs, Pydantic, JWT authentication, SSE streaming",
    },
    {
      group: "Databases & architecture",
      items:
        "PostgreSQL, Async SQLAlchemy, Alembic, repository pattern, Redis, pgvector, microservices, database design",
    },
    {
      group: "AI engineering",
      items:
        "LangGraph, LangChain, LLM APIs, AI agents, tool calling, RAG, human-in-the-loop, agent memory, Qdrant, guardrails",
    },
    {
      group: "Infrastructure & delivery",
      items: "Celery, Docker, Docker Compose, Git, GitHub, Postman, CI/CD, Flutter, Dart",
    },
  ],

  education: {
    degree: "B.Tech in Computer Science Engineering",
    institution: "Himachal Pradesh Technical University",
    period: "2021 to 2025",
  },
};
