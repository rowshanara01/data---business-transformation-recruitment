export type SkillDomain =
  | 'AI & LLM Systems'
  | 'Full-Stack Engineering'
  | 'Workflow Automation'
  | 'Cloud & Data Platforms';

export interface ExpectItem {
  number: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  number: string;
  domain: SkillDomain;
  title: string;
  readinessLabel: string;
  summary: string;
  technologies: string[];
  outcomes: string[];
}

export interface AiServiceModule {
  number: string;
  title: string;
  demandNote: string;
  summary: string;
  deliverables: string[];
}

export interface CaseStudyItem {
  id: string;
  category: 'ai' | 'fullstack';
  domainLabel: string;
  title: string;
  impactMetric: string;
  problem: string;
  solution: string;
  stack: string[];
}

export interface CoreValue {
  number: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  audience: 'hiring' | 'client';
}

export interface WalkthroughSession {
  id: string;
  sessionNumber: string;
  title: string;
  topic: string;
  durationSeconds: number;
  durationLabel: string;
  summary: string;
  keyTakeaways: string[];
}

export interface LearningArticle {
  id: string;
  category: string;
  title: string;
  publishedDate: string;
  readTime: string;
  author: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
}

export const TARGET_ROLES: string[] = [
  'AI / LLM Application Engineer',
  'Senior Full-Stack TypeScript Engineer',
  'AI Automation & Integration Specialist',
  'Technical Product Builder',
];

export const RECRUITER_EXPECTATIONS: ExpectItem[] = [
  {
    number: '01',
    title: 'Production-Ready from Day One',
    description:
      'Strong command of React, TypeScript, Node.js, and Python—meaning minimal onboarding friction and immediate feature velocity across your codebase.',
  },
  {
    number: '02',
    title: 'Practical AI & LLM Mastery',
    description:
      'Beyond basic prompting: I engineer reliable RAG pipelines, structured tool-calling agents, evaluation harnesses, and latency/cost guardrails.',
  },
  {
    number: '03',
    title: 'Product & Business Thinking',
    description:
      'I connect technical architecture directly to customer retention, conversion, and operational savings rather than over-engineering in isolation.',
  },
  {
    number: '04',
    title: 'Clean Code & Team Ownership',
    description:
      'Readable TypeScript interfaces, automated test coverage, thorough documentation, and proactive communication with design and product leads.',
  },
];

export const CLIENT_EXPECTATIONS: ExpectItem[] = [
  {
    number: '01',
    title: 'High-ROI AI Automation',
    description:
      'We target repetitive, expensive manual workflows first—turning hours of document review, triage, or reporting into reliable automated pipelines.',
  },
  {
    number: '02',
    title: 'End-to-End Full-Stack Delivery',
    description:
      'From UI/UX design and frontend polish to backend APIs, database schemas, and AI model orchestration under one accountable partner.',
  },
  {
    number: '03',
    title: 'Weekly Live Demos',
    description:
      'Transparent milestone shipping every week so stakeholders test real working software early rather than waiting months for a reveal.',
  },
  {
    number: '04',
    title: 'Security & Maintainable Handover',
    description:
      'Private data stays protected with zero secret leakage, clean Git history, environment configs, and clear documentation for your internal team.',
  },
];

export const CORE_SKILL_GROUPS: SkillGroup[] = [
  {
    number: '01',
    domain: 'AI & LLM Systems',
    title: 'Generative AI, RAG & Agentic Workflows',
    readinessLabel: 'High-Demand Core Capability',
    summary:
      'Designing deterministic, trustworthy AI features powered by Gemini, OpenAI, MCP tool protocols, hybrid RAG retrieval, and multimodal pipelines with citation grounding and eval guardrails.',
    technologies: [
      'Gemini & OpenAI SDKs',
      'MCP (Model Context Protocol)',
      'LangGraph & AI Agents',
      'Hybrid RAG & Reranking',
      'Multimodal (Vision & Audio)',
      'LLM Evals & Guardrails',
    ],
    outcomes: [
      'Ground LLM answers on internal docs and SQL records with source citations',
      'Automate support triage, document parsing, and multi-tool API execution',
    ],
  },
  {
    number: '02',
    domain: 'Full-Stack Engineering',
    title: 'Modern Web Apps, APIs & Design Systems',
    readinessLabel: 'Production Frontend & Backend',
    summary:
      'Shipping accessible, responsive, high-speed web products from interactive React interfaces and streaming AI UIs to resilient Express/Node.js backend services.',
    technologies: [
      'React 19 & Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Node.js & Express',
      'REST, GraphQL & Streaming SSE',
      'Playwright & Vitest',
    ],
    outcomes: [
      'Deliver WCAG AA accessible interfaces with <100ms interaction responsiveness',
      'Build clean modular component architectures and strictly typed backend APIs',
    ],
  },
  {
    number: '03',
    domain: 'Workflow Automation',
    title: 'Business Process & AI Operations Automation',
    readinessLabel: 'Client & Enterprise Priority',
    summary:
      'Connecting CRM, Slack, email, spreadsheets, and internal databases with intelligent AI decision nodes so teams operate 5x faster without extra headcount.',
    technologies: [
      'n8n, Make & Webhook Workflows',
      'Custom AI Copilots',
      'Structured PDF & OCR Parsing',
      'Google Workspace & CRM Bots',
      'Function & Tool Calling',
      'Human-in-the-Loop Approval UI',
    ],
    outcomes: [
      'Eliminate repetitive manual data entry across sales, ops, and onboarding',
      'Provide clean approval queues so humans review high-impact AI actions',
    ],
  },
  {
    number: '04',
    domain: 'Cloud & Data Platforms',
    title: 'Databases, Vector Stores & Cloud Deployment',
    readinessLabel: 'Scalable Data Foundations',
    summary:
      'Structuring relational and vector data layers, authentication, caching, and containerized deployments built for reliability, LLMOps observability, and low cost.',
    technologies: [
      'PostgreSQL, pgvector & Pinecone',
      'Python & FastAPI',
      'Firebase / Firestore',
      'Docker & Cloud Run',
      'GitHub Actions CI/CD',
      'Auth, RBAC & PII Redaction',
    ],
    outcomes: [
      'Model hybrid relational + semantic vector schemas for fast retrieval',
      'Automate build, type-check, and zero-downtime deployment pipelines',
    ],
  },
];

export const AI_ERA_SERVICES: AiServiceModule[] = [
  {
    number: '01',
    title: 'Custom AI Copilots & Enterprise RAG',
    demandNote: 'Most Requested by Companies',
    summary:
      'Private, citation-backed AI assistants trained over your company SOPs, PDFs, product catalogues, and databases—giving staff and customers instant accurate answers.',
    deliverables: [
      'Document ingestion, smart chunking, and pgvector / embedding indexing',
      'Streaming chat & search UI with verifiable inline citations',
      'Hallucination guardrails, PII redaction, and role-based access control',
    ],
  },
  {
    number: '02',
    title: 'Autonomous Workflow & Lead Automation',
    demandNote: 'High Operational ROI',
    summary:
      'End-to-end automation agents that read incoming emails, forms, or invoices, extract structured fields, enrich CRM records, and draft tailored responses automatically.',
    deliverables: [
      'Structured schema extraction from PDFs, emails, and support tickets',
      'API & webhook bridges connecting CRM, Slack, Sheets, and billing tools',
      'Human-in-the-loop review dashboard with audit logs and fallback rules',
    ],
  },
  {
    number: '03',
    title: 'AI-First SaaS & MVP Product Engineering',
    demandNote: 'Built for Startups & Product Teams',
    summary:
      'Full-stack design and engineering to launch revenue-ready AI web apps—complete with responsive React UI, authentication, backend proxy routes, and billing hooks.',
    deliverables: [
      'TypeScript React + Tailwind frontend with polished interactive flows',
      'Secure server-side AI API orchestration with rate limiting and caching',
      'Automated testing, SEO readiness, and Cloud Run / Vercel deployment',
    ],
  },
  {
    number: '04',
    title: 'Legacy Web Modernisation & AI Readiness',
    demandNote: 'Enterprise Upgrade Track',
    summary:
      'Upgrading slow legacy portals, fragmented spreadsheets, and brittle scripts into clean, fast TypeScript platforms ready for intelligent automation.',
    deliverables: [
      'Performance audit, UI overhaul, and strict TypeScript migration',
      'Unified REST API layer over legacy SQL or third-party data silos',
      'Developer documentation and team handover workshops',
    ],
  },
];

export const PORTFOLIO_CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs-rag-copilot',
    category: 'ai',
    domainLabel: 'AI & LLM Systems · Enterprise RAG',
    title: 'Citation-Verified Internal Knowledge Copilot',
    impactMetric: '64% faster ticket & policy resolution',
    problem:
      'Operations teams spent 25+ minutes searching scattered PDFs, Notion pages, and SOPs during live customer escalations.',
    solution:
      'Engineered a hybrid semantic + keyword RAG pipeline with automated document chunking, source-linked citations, and a clean React split-pane workspace.',
    stack: ['TypeScript', 'React', 'Gemini API', 'PostgreSQL', 'pgvector'],
  },
  {
    id: 'cs-workflow-agent',
    category: 'ai',
    domainLabel: 'Workflow Automation · AI Agents',
    title: 'Multi-Step Document & Lead Triage Automator',
    impactMetric: '18+ hours saved weekly per ops team',
    problem:
      'Manual intake of client briefs, PDF attachments, and email inquiries caused 48-hour response delays and inconsistent CRM data.',
    solution:
      'Built an event-driven extraction & classification service using structured JSON schemas, validation rules, and a 1-click approval queue for account leads.',
    stack: ['Node.js', 'Express', 'Structured Outputs', 'Webhooks', 'Tailwind CSS'],
  },
  {
    id: 'cs-saas-platform',
    category: 'fullstack',
    domainLabel: 'Full-Stack Engineering · SaaS Product',
    title: 'Real-Time Analytics & Client Delivery Portal',
    impactMetric: '<110ms p95 API latency · WCAG AA',
    problem:
      'Clients lacked visibility into live delivery metrics and had to request manual spreadsheet exports every Friday.',
    solution:
      'Architected a role-aware React + TypeScript dashboard backed by optimized SQL views, live filtering, and instant CSV/report exports.',
    stack: ['React 19', 'TypeScript', 'Node.js', 'PostgreSQL', 'Playwright'],
  },
  {
    id: 'cs-voice-eval',
    category: 'ai',
    domainLabel: 'AI Quality & Evaluation · Prompt Engineering',
    title: 'Automated LLM Guardrail & Regression Suite',
    impactMetric: '99.2% schema adherence across releases',
    problem:
      'Prompt edits frequently broke downstream JSON parsers and introduced inconsistent tone in customer-facing outputs.',
    solution:
      'Created an automated benchmark runner testing 120+ edge-case prompts per commit with schema assertions and latency/token cost tracking.',
    stack: ['Python', 'TypeScript', 'Eval Harnesses', 'CI/CD', 'GitHub Actions'],
  },
  {
    id: 'cs-commerce-modern',
    category: 'fullstack',
    domainLabel: 'Full-Stack Engineering · AI Search',
    title: 'Semantic Product Discovery & Conversion Engine',
    impactMetric: '+31% search-to-action completion',
    problem:
      'Exact-match keyword search failed whenever shoppers described problems in natural language instead of SKU names.',
    solution:
      'Added intent-aware query expansion, sub-second filtered faceted results, and clean editorial merchandising layouts.',
    stack: ['Next.js', 'TypeScript', 'Embeddings', 'Tailwind CSS', 'REST API'],
  },
  {
    id: 'cs-support-router',
    category: 'fullstack',
    domainLabel: 'Cloud & Data · Customer Experience',
    title: 'Unified Support Desk with AI Draft Assist',
    impactMetric: '3.2x faster first-response turnaround',
    problem:
      'Support specialists switched between 4 tabs to verify account history before writing repetitive responses.',
    solution:
      'Unified customer context into a single keyboard-friendly triage view with context-grounded reply drafts that agents edit and send in seconds.',
    stack: ['React', 'Express', 'OAuth', 'SQL', 'AI Summarisation'],
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    number: '01',
    title: 'Ship Outcomes, Not Hype',
    description:
      'AI is only valuable when it solves a real user bottleneck reliably. I prioritise measurable reliability, latency, and UX clarity over fragile demos.',
  },
  {
    number: '02',
    title: 'Ownership End-to-End',
    description:
      'From clarifying ambiguous requirements and designing schemas to shipping polished UI and fixing edge cases in production, I own the full lifecycle.',
  },
  {
    number: '03',
    title: 'Continuous Learning Velocity',
    description:
      'In a fast-moving AI landscape, I benchmark new model capabilities, agent patterns, and web standards weekly so the teams I join stay ahead.',
  },
  {
    number: '04',
    title: 'Clear Human Collaboration',
    description:
      'Great software is built by aligned teams. I write crisp documentation, welcome code review feedback, and communicate trade-offs openly.',
  },
];

export const RECRUITER_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-eng-lead',
    quote:
      'Rare blend of strong frontend craftsmanship and practical AI systems thinking. Turned an ambiguous RAG prototype into a reliable tool our ops team uses daily.',
    author: 'Marcus Vance',
    role: 'VP of Engineering',
    organization: 'B2B SaaS Partner',
    audience: 'hiring',
  },
  {
    id: 'test-product',
    quote:
      'Communicates technical trade-offs clearly to non-technical stakeholders and consistently ships clean, accessible UI ahead of sprint deadlines.',
    author: 'Elena Rostova',
    role: 'Head of Product',
    organization: 'Digital Platform Team',
    audience: 'hiring',
  },
  {
    id: 'test-founder',
    quote:
      'Automated our entire client document intake workflow with zero friction. Saved our team nearly 20 hours a week within the first month of launch.',
    author: 'Daniel Kim',
    role: 'Managing Director',
    organization: 'Operations Advisory Client',
    audience: 'client',
  },
  {
    id: 'test-cto',
    quote:
      'Clean TypeScript architecture, thoughtful edge-case handling, and immediate initiative—the exact kind of engineer every modern product squad wants.',
    author: 'Priya Nair',
    role: 'Principal Architect',
    organization: 'Cloud Systems Group',
    audience: 'hiring',
  },
  {
    id: 'test-ops',
    quote:
      'Delivered an intuitive internal portal plus AI summary assistant on schedule, complete with clear documentation and seamless team handover.',
    author: 'Liam O’Connor',
    role: 'Operations Lead',
    organization: 'Enterprise Logistics Client',
    audience: 'client',
  },
];

export const WALKTHROUGH_SESSIONS: WalkthroughSession[] = [
  {
    id: 'wt-01',
    sessionNumber: 'Architecture Deep-Dive #01',
    title: 'Designing Production RAG Pipelines Without Hallucinations',
    topic: 'Hybrid Retrieval, Chunking & Citation Verification',
    durationSeconds: 320,
    durationLabel: '05:20',
    summary:
      'A concise walkthrough of how I structure document ingestion, semantic + lexical search, prompt grounding, and strict source verification for enterprise AI assistants.',
    keyTakeaways: [
      'Chunking by semantic headings rather than blind token counts',
      'Enforcing structured JSON citation schemas with fallback refusal states',
      'Measuring retrieval precision and end-to-end latency before launch',
    ],
  },
  {
    id: 'wt-02',
    sessionNumber: 'Architecture Deep-Dive #02',
    title: 'Building Reliable AI Workflow Agents with Human Approval',
    topic: 'Structured Tool Calling & Ops Automation',
    durationSeconds: 285,
    durationLabel: '04:45',
    summary:
      'How modern teams safely automate email triage, CRM updates, and invoice extraction using schema-validated tool execution and fast human review queues.',
    keyTakeaways: [
      'Separating deterministic validation logic from generative steps',
      'Designing 1-click approve/edit queues for high-stakes actions',
      'Logging structured run traces for instant debugging',
    ],
  },
  {
    id: 'wt-03',
    sessionNumber: 'Architecture Deep-Dive #03',
    title: 'Full-Stack React + TypeScript Speed & Accessibility Craft',
    topic: 'Design Systems, State Architecture & Core Web Vitals',
    durationSeconds: 260,
    durationLabel: '04:20',
    summary:
      'How I structure modular React applications with strict TypeScript contracts, clean Tailwind token systems, and WCAG AA accessibility from commit one.',
    keyTakeaways: [
      'Eliminating layout shift and keeping UI feedback under 100ms',
      'Server-side API proxy patterns keeping secrets completely off the client',
      'Automated smoke and end-to-end verification before every release',
    ],
  },
];

export const LEARNING_ARTICLES: LearningArticle[] = [
  {
    id: 'art-ai-hiring',
    category: 'AI Engineering · Architecture',
    title: 'What Companies Actually Need in AI Engineers Beyond Basic Chatbots',
    publishedDate: 'Engineering Playbook',
    readTime: '4 min read',
    author: 'Rowshanara Akhter',
    excerpt:
      'Why hiring managers prioritise engineers who can connect LLMs to real databases, enforce deterministic schemas, and ship polished full-stack UX.',
    sections: [
      {
        heading: 'From prompt demos to production reliability',
        body: 'Anyone can wire up a chat input in an afternoon. Real business value comes from clean data pipelines, hybrid retrieval, structured output validation, rate limiting, and graceful error handling when external APIs fail.',
      },
      {
        heading: 'The full-stack advantage in the AI era',
        body: 'Teams move fastest when one engineer understands both the AI orchestration layer (embeddings, tool calling, evaluations) and the frontend product surface (streaming states, human-in-the-loop review, and responsive UI).',
      },
    ],
  },
  {
    id: 'art-automation-roi',
    category: 'Client Solutions · Automation',
    title: '5 High-ROI AI Workflows Clients Are Paying For Right Now',
    publishedDate: 'Market Blueprint',
    readTime: '5 min read',
    author: 'Rowshanara Akhter',
    excerpt:
      'A practical breakdown of internal knowledge copilots, automated lead qualification, document extraction, support drafting, and executive reporting.',
    sections: [
      {
        heading: 'Target workflows with clear time-saved metrics',
        body: 'The best client engagements start where teams copy-paste between PDFs, emails, and spreadsheets. Automating structured extraction plus 1-click human review regularly recovers 15–20 hours a week per team.',
      },
      {
        heading: 'Keeping company data secure by design',
        body: 'All model calls run through server-side proxy endpoints with strict access controls and zero hardcoded secrets—meeting modern enterprise security expectations.',
      },
    ],
  },
  {
    id: 'art-frontend-craft',
    category: 'Full-Stack · Craftsmanship',
    title: 'How Clean TypeScript & UI Polish Win Technical Interviews Fast',
    publishedDate: 'Technical Guide',
    readTime: '4 min read',
    author: 'Rowshanara Akhter',
    excerpt:
      'How intentional component boundaries, accessible keyboard interactions, and measurable performance turn portfolio reviews into job offers.',
    sections: [
      {
        heading: 'Code readability equals team velocity',
        body: 'Engineering managers review portfolios looking for clarity: strict TypeScript types, reusable modules, clean state management, and zero brittle shortcuts.',
      },
      {
        heading: 'Designing interfaces users trust',
        body: 'Clear typographic hierarchy, honest loading and validation states, and responsive layout integrity show that an engineer cares deeply about the end user.',
      },
    ],
  },
];
