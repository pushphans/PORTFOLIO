/**
 * Portfolio configuration for Pushp Hans.
 *
 * Hiring-first project directory: add new projects by copying one object inside
 * `projects` below. Any non-empty `links.github` or `links.live` URL automatically
 * appears as a clickable button directly on the card AND inside the case-study modal.
 *
 * Built-in animated dark cover art presets (`art`):
 *   "corpassist"  - Isometric frosted layers (modular monolith + AI tools)
 *   "orderguard"  - Twin monoliths bridged by optical filaments (microservices)
 *   "voice-crm"   - Acoustic concentric rings + brass guardrail arc (voice/CRM)
 *   "pharma-b2b"  - Frosted device slate + workflow geometry (mobile B2B)
 *   "generic"     - Sleek 3-plane isometric stack (great default for new projects)
 *
 * Want to use a real app screenshot instead? Drop it in assets/projects/ and set:
 *   image: "./assets/projects/my-screenshot.png"
 */

window.PORTFOLIO = {
  profile: {
    name: "Pushp Hans",
    role: "GenAI & Backend Engineer",
    headline: "Backend systems and AI agents engineered to ship.",
    focus: "Python, FastAPI & LangGraph",
    location: "Jammu, India",
    availabilityLabel: "Open to roles",
    email: "pushp.hans.official@gmail.com",
    phone: "+91-6006581286",
    github: "https://github.com/pushphans",
    linkedin: "https://linkedin.com/in/pushphans",
    summary:
      "I build production FastAPI backends, PostgreSQL data layers, and LangGraph agent workflows. Optimized a live AI pipeline by 80%, cutting response latency from ~35s to under 7s.",
    proofStrip: [
      { value: "80% faster", label: "Live AI pipeline (~35s to <7s)" },
      { value: "FastAPI + LangGraph", label: "Async APIs, tool calling, SSE" },
      { value: "PostgreSQL + Redis", label: "pgvector, Qdrant, Celery" },
      { value: "Jammu, India", label: "Remote and on-site engineering" },
    ],
    // Drop your PDF at assets/Pushp_Hans_Resume.pdf and set path below to enable button:
    resumeUrl: "",
    heroImage: "./assets/hero-visual.jpg",
  },

  categories: [
    { id: "all", label: "All" },
    { id: "ai", label: "AI Agents" },
    { id: "backend", label: "Backend" },
    { id: "mobile", label: "Mobile" },
  ],

  projects: [
    {
      id: "corpassist",
      title: "CorpAssist",
      subtitle: "Enterprise HR & IT Helpdesk",
      scope: "Modular Monolith",
      metric: "HITL + pgvector",
      categories: ["ai", "backend"],
      year: "2025",
      featured: true,
      oneLiner:
        "FastAPI modular monolith combining policy RAG, JWT auth, Redis cache-aside, and human-in-the-loop LangGraph workflows.",
      summary:
        "An enterprise HR and IT helpdesk built as a clean modular monolith using FastAPI, async SQLAlchemy, PostgreSQL/pgvector, and LangGraph tools for policy retrieval, support tickets, and leave approvals.",
      architectureNote:
        "Repository-based data access isolates domain logic inside one deployable service. Redis cache-aside serves employee profiles and open tickets with write-time invalidation, while SQLAlchemy selectinload avoids N+1 queries.",
      highlights: [
        "Engineered modular HR/IT domains with FastAPI, async SQLAlchemy, PostgreSQL/pgvector, JWT access and refresh tokens, and the repository pattern.",
        "Implemented Redis cache-aside for employee profiles and open tickets with write-time invalidation; tuned related-record queries via selectinload.",
        "Integrated LangGraph tools for policy retrieval, support tickets, and leave requests with human-in-the-loop approvals, persistent conversation state, SSE streaming, and lightweight background tasks.",
      ],
      stack: [
        "Python",
        "FastAPI",
        "Async SQLAlchemy",
        "PostgreSQL",
        "pgvector",
        "Redis",
        "LangGraph",
        "JWT Auth",
        "SSE Streaming",
      ],
      art: "corpassist",
      diagram: "monolith",
      visibilityNote: "Source link ready to add",
      links: {
        github: "",
        live: "",
      },
      image: "./assets/projects/corpassist.jpg",
    },
    {
      id: "orderguard",
      title: "OrderGuard",
      subtitle: "E-Commerce & AI Dispute Platform",
      scope: "Microservices",
      metric: "Qdrant + Celery",
      categories: ["ai", "backend"],
      year: "2025",
      featured: true,
      oneLiner:
        "Isolated commerce and AI FastAPI services with idempotent refund APIs, supervisor/worker LangGraph orchestration, and Celery jobs.",
      summary:
        "Independent commerce and AI FastAPI microservices communicating over internal REST with isolated database access, idempotent refund endpoints, Qdrant policy RAG, and asynchronous Celery workers.",
      architectureNote:
        "Strict service boundaries separate order state from LLM reasoning. Async HTTPX calls enforce timeouts and retries, while Redis handles caching and rate limiting under burst load.",
      highlights: [
        "Engineered independent commerce and AI FastAPI services with internal REST communication, isolated database access, and idempotent refund APIs.",
        "Implemented LangGraph supervisor and worker orchestration, Qdrant policy RAG, and async HTTPX service calls with timeouts and retries.",
        "Added Redis caching and rate limiting, plus Celery workers for asynchronous policy ingestion and refund processing with task-status tracking.",
      ],
      stack: [
        "Python",
        "FastAPI",
        "Microservices",
        "Docker Compose",
        "LangGraph",
        "Qdrant",
        "Redis",
        "Celery",
        "HTTPX",
      ],
      art: "orderguard",
      diagram: "microservices",
      visibilityNote: "Source link ready to add",
      links: {
        github: "",
        live: "",
      },
      image: "./assets/projects/orderguard.jpg",
    },
    {
      id: "multi-agent-crm",
      title: "Multi-Agent Voice & CRM Assistant",
      subtitle: "Conversational CRM Automation",
      scope: "Production System",
      metric: "Guarded tools",
      categories: ["ai", "backend"],
      year: "2025",
      featured: false,
      oneLiner:
        "Employer production CRM assistant connecting conversational LangGraph workflows to guarded FastAPI tools and live application data.",
      summary:
        "A production CRM assistant built with FastAPI and LangGraph that orchestrates conversational workflows, guarded backend tools, and real application data access for user-facing AI interactions.",
      architectureNote:
        "Every model-triggered action passes through explicit guardrails before touching CRM records, keeping execution predictable, bounded, and grounded in verified data.",
      highlights: [
        "Integrated conversational agent workflows directly with FastAPI backend services and live CRM application data.",
        "Wrapped backend actions in guarded tool definitions so user-facing AI interactions remain reliable and safe.",
        "Built and maintained in a live production employer environment.",
      ],
      stack: [
        "Python",
        "FastAPI",
        "LangGraph",
        "AI Agents",
        "Tool Calling",
        "Guardrails",
      ],
      art: "voice-crm",
      diagram: "voice-agent",
      visibilityNote: "Private employer build",
      links: {
        github: "",
        live: "",
      },
      image: "./assets/projects/voice-crm.jpg",
    },
    {
      id: "pharma-b2b-app",
      title: "B2B Pharmaceutical Mobile App",
      subtitle: "Role-Based Commercial Delivery",
      scope: "Freelance",
      metric: "Shipped app",
      categories: ["mobile"],
      year: "2025",
      featured: false,
      oneLiner:
        "Production B2B Flutter application delivered independently with role-based workflows, REST integrations, and deployment.",
      summary:
        "A production B2B mobile application built and deployed independently for a pharmaceutical business, covering role-based workflows, backend API integrations, and production release.",
      architectureNote:
        "Delivered concurrently alongside a full-time internship (Mar to Apr 2025), taking requirements cleanly through API integration to shipped mobile build.",
      highlights: [
        "Designed and implemented role-based mobile workflows tailored to pharmaceutical B2B operations.",
        "Integrated mobile screens cleanly with backend REST APIs and error handling.",
        "Owned end-to-end delivery through production deployment.",
      ],
      stack: [
        "Flutter",
        "Dart",
        "REST APIs",
        "Role-Based Access",
        "Deployment",
      ],
      art: "pharma-b2b",
      diagram: "mobile-b2b",
      visibilityNote: "Private client delivery",
      links: {
        github: "",
        live: "",
      },
      image: "./assets/projects/pharma-b2b.jpg",
    },
  ],

  experience: [
    {
      period: "Oct 2025 — Present",
      role: "Flutter & Applied AI Engineer",
      company: "Zonixsoft Private Limited",
      location: "Jammu, India",
      impact: "Cut AI pipeline latency 80% (~35s to <7s)",
      points: [
        "Built and deployed a production LangGraph AI-agent backend using Python, FastAPI, and PostgreSQL with dynamic SQL generation, tool calling, conversational memory, and guardrails.",
        "Optimized production prompt pipelines and execution flows, lowering end-to-end latency from ~35 seconds to under 7 seconds.",
        "Owned development, CI/CD, and Android/iOS production releases for Flutter applications integrated with backend services.",
      ],
    },
    {
      period: "Jan 2025 — Jul 2025",
      role: "Flutter Developer Intern",
      company: "Codices Technologies LLP",
      location: "Gurgaon, India",
      impact: "Cross-platform & REST integration",
      points: [
        "Shipped cross-platform features, integrated REST APIs, built responsive interfaces, and resolved production issues alongside senior engineers.",
      ],
    },
    {
      period: "Mar 2025 — Apr 2025",
      role: "Freelance Software Developer",
      company: "Independent",
      location: "Remote",
      impact: "Concurrent B2B production delivery",
      points: [
        "Delivered a production B2B pharmaceutical mobile application with role-based workflows, backend integrations, and deployment.",
      ],
    },
  ],

  education: {
    degree: "B.Tech — Computer Science Engineering",
    institution: "Himachal Pradesh Technical University",
    period: "2021 — 2025",
  },

  capabilities: [
    {
      label: "Backend",
      value: "Python, SQL, FastAPI, Asyncio, REST APIs, Pydantic, JWT, SSE",
    },
    {
      label: "Data & Scale",
      value: "PostgreSQL, Async SQLAlchemy, Alembic, Redis, pgvector, Qdrant, Celery",
    },
    {
      label: "Applied AI",
      value: "LangGraph, LangChain, AI Agents, Tool Calling, RAG, HITL, Guardrails",
    },
    {
      label: "Delivery",
      value: "Docker, Docker Compose, Git, GitHub, CI/CD, Postman, Flutter, Dart",
    },
  ],
};
