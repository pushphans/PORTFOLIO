/**
 * Portfolio configuration for Pushp Hans.
 *
 * Hiring-first project directory: add new projects by copying one object inside
 * `projects` below. Any non-empty `links.github` or `links.live` URL automatically
 * appears as a clickable button directly on the card AND inside the case-study modal.
 *
 * CorpAssist and OrderGuard details below are verified directly against their
 * source code in Documents/Github/CorpAssist and Documents/Github/OrderGuard.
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
      "I build async FastAPI backends, PostgreSQL systems, and multi-agent LangGraph workflows with real auth, service boundaries, and tool guardrails. Optimized a production AI pipeline by 80%, cutting latency from ~35s to under 7s.",
    proofStrip: [
      { value: "80% faster", label: "Live AI pipeline (~35s to <7s)" },
      { value: "LangGraph Supervisors", label: "Multi-agent routing & tool execution" },
      { value: "Async FastAPI + PG", label: "SQLAlchemy 2, Alembic, S2S HTTPX" },
      { value: "Jammu, India", label: "Remote and on-site roles" },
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
      subtitle: "Enterprise Ticket & Leave Workflow API",
      scope: "Modular Monolith",
      metric: "LangGraph Supervisor",
      categories: ["ai", "backend"],
      year: "2025",
      featured: true,
      oneLiner:
        "Fully async FastAPI backend with Argon2/JWT auth, refresh-token rotation, CRUD workflows, and a LangGraph supervisor routing to ticket and leave agents.",
      summary:
        "A fully asynchronous corporate workflow backend built with Python 3.14, FastAPI, SQLAlchemy 2.x (asyncpg), PostgreSQL, and Alembic. Combines REST APIs for authentication, support tickets, and leave management with a stateless multi-agent LangGraph assistant powered by Groq.",
      architectureNote:
        "POST /ai/chat never trusts user_id from the request body. The router extracts identity from the verified JWT and passes AiContext(user_id=...) into LangGraph via ToolRuntime, so every tool executes inside its own async DB session against existing domain services.",
      highlights: [
        "Authentication built with Argon2 password hashing (pwdlib), PyJWT access tokens, and server-side rotating refresh tokens persisted in PostgreSQL.",
        "Clean domain layering across auth, tickets, leaves, and ai modules — full CRUD with priority/status/leave_type filters and pagination.",
        "LangGraph supervisor node uses structured Pydantic output (SupervisorOutputSchema) and Command(goto=...) to route sequentially between compiled ticket_agent and leave_agent sub-workflows.",
        "Documents honest production limits right in the repo README (stateless chat per request, non-atomic multi-tool writes, and service-level approval authorization needed before prod).",
      ],
      stack: [
        "Python 3.14",
        "FastAPI",
        "SQLAlchemy 2 (Async)",
        "PostgreSQL",
        "Alembic",
        "LangGraph",
        "LangChain",
        "Groq",
        "PyJWT",
        "Argon2",
        "Pydantic v2",
        "uv",
      ],
      art: "corpassist",
      diagram: "monolith",
      visibilityNote: "",
      links: {
        github: "https://github.com/pushphans/CorpAssist",
        live: "",
      },
      image: "./assets/projects/corpassist.jpg",
    },
    {
      id: "orderguard",
      title: "OrderGuard",
      subtitle: "Two-Service E-Commerce & AI Platform",
      scope: "Microservices",
      metric: "Atomic S2S Stock",
      categories: ["ai", "backend"],
      year: "2025",
      featured: true,
      oneLiner:
        "Split FastAPI microservices with isolated PostgreSQL DBs, X-Service-Token atomic stock decrements, Tenacity retries, and a LangGraph cart/orders supervisor.",
      summary:
        "A two-service async e-commerce platform separating identity and catalog (Main Backend :8000) from cart, orders, and natural-language AI operations (AI Microservice :8001). Each service owns its own PostgreSQL database, pyproject.toml, uv.lock, and Alembic migrations.",
      architectureNote:
        "place_order deliberately omits @db_retry while read/write DB paths retry transient errors with Tenacity exponential backoff. Because it performs a non-idempotent HTTP batch stock decrement against the main backend before local commit, retrying could double-decrement inventory.",
      highlights: [
        "Main Backend exposes Argon2 + rotating JWT auth, owner-scoped product CRUD (403/404 isolation), SlowAPI per-IP rate limits, and POST /internal/products/decrement-stock guarded by X-Service-Token.",
        "Cross-service stock decrement runs as one atomic conditional batch UPDATE (WHERE stock_quantity >= quantity) before local order commit — a failure rolls the entire order back cleanly.",
        "AI Microservice verifies Main Backend HS256 JWTs locally (sign in once, use both services), fetches catalog items concurrently via httpx + asyncio.gather, and snapshots name and price into order_items so history survives product edits/deletes.",
        "LangGraph supervisor (Groq llama-3.3-70b-versatile) orchestrates cart_agent (5 tools) and orders_agent (4 tools) ReAct subgraphs wrapping the exact same service layer as REST.",
      ],
      stack: [
        "Python 3.14",
        "FastAPI",
        "Microservices",
        "PostgreSQL",
        "SQLAlchemy 2 (Async)",
        "Alembic",
        "LangGraph",
        "Groq (Llama 3.3 70B)",
        "HTTPX",
        "SlowAPI",
        "Tenacity",
        "PyJWT",
        "Argon2",
        "uv",
      ],
      art: "orderguard",
      diagram: "microservices",
      visibilityNote: "",
      links: {
        github: "https://github.com/pushphans/OrderGuard",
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
      value: "Python 3.14, SQL, FastAPI, Asyncio, REST APIs, Pydantic v2, PyJWT, Argon2, SSE",
    },
    {
      label: "Data & Scale",
      value: "PostgreSQL, SQLAlchemy 2 (asyncpg), Alembic, Redis, pgvector, Qdrant, Celery",
    },
    {
      label: "Applied AI",
      value: "LangGraph Supervisors, LangChain, Groq, Tool Calling, RAG, Guardrails, HITL",
    },
    {
      label: "Resilience",
      value: "HTTPX S2S, SlowAPI rate limits, Tenacity retries, Docker, CI/CD, uv, Flutter",
    },
  ],
};
