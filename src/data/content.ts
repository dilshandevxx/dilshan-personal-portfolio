import type { Project } from "./projects";
import type { JourneyMilestone, SiteConfig } from '@/types/content';

export const portfolioProfile = {
  name: "Dilshan",
  email: "dilshandev.me@gmail.com",
  headline: ["I build AI applications.", "And the systems that run them."],
  intro: "I’m a software engineer in Colombo, Sri Lanka. I work on document search, language models and the web apps people use to interact with them.",
  summary: "I build Python services and TypeScript applications. My recent work includes searching documents, matching ingredients from food labels and streaming model responses to the browser.",
  featured: [
    {
      slug: "foodlence-backend",
      alt: "A phone frames a sliced red tomato beside a vine of cherry tomatoes on a dark green counter.",
    },
    {
      slug: "production-rag-platform",
      alt: "A reader holds a tabbed reference book with a blue magnifying glass on its cover.",
    },
    {
      slug: "opsmind",
      alt: "A green signal spikes on a vintage oscilloscope with a red cable.",
    },
    {
      slug: "familycare-eldercare-system",
      alt: "Two interlocking hearts made of coral and pale blue cord on a deep teal card.",
    },
  ],
  writing: [
    { slug: "production-rag-architectures-and-reranking", image: "/images/articles/article_design_thinking.jpg" },
    { slug: "quantizing-open-weights-llms-with-vllm", image: "/images/articles/article_design_tools.jpg" },
    { slug: "zero-downtime-kubernetes-gitops", image: "/images/articles/article_side_projects.jpg" },
    { slug: "enabling-apache-echarts-in-react", image: "/images/articles/article_design_workflows.jpg" },
    { slug: "zero-dependency-web-design", image: "/images/articles/article_design_systems.jpg" },
    { slug: "lost-art-of-readable-code", image: "/images/articles/article_personal_growth.jpg" },
  ],
} as const;

export const projectBanner = {
  src: "/images/engineering-workspace.webp",
  alt: "Afternoon sunlight falls across two monitors, headphones and a mechanical keyboard on a walnut desk.",
};

// Homepage journey — keep the chapters in reading order.
export const engineeringJourney = {
  intro: "I started teaching myself to code before I knew I wanted to do it for a living.",
  milestones: [
    {
      year: "Before 2022",
      title: "Learning on my own",
      paragraphs: [
        "I wanted to understand how things worked. Programming gave me a way to try out an idea, see where it went wrong and work out why. Somewhere along the way, I started thinking I could make a career of it.",
      ],
    },
    {
      year: "2022",
      title: "My third try at the A-levels",
      paragraphs: [
        "On my third attempt at the G.C.E. Advanced Levels, I earned three Bs in the Mathematics stream, one each in Combined Mathematics, Physics and Chemistry. I got into the Software Engineering programme at Sabaragamuwa University of Sri Lanka.",
      ],
    },
    {
      year: "2023",
      title: "From exercises to applications",
      paragraphs: [
        "At university, I studied how the parts of an application fit together. Outside class, I kept learning on my own, looking for everyday problems I could solve with software.",
      ],
    },
    {
      year: "2024",
      title: "Discovering AI and the cloud",
      paragraphs: [
        "Once a model works on my computer, how do I get it into an application other people can use? As I explored machine learning, that question drew me to AWS, DevOps and the work of keeping an application running as it grows.",
      ],
    },
    {
      year: "2025",
      title: "Learning to deploy software",
      paragraphs: [
        "I studied Linux, Docker, virtualisation and AWS alongside my AI work. I wanted to understand which steps in a deployment I could automate.",
        "I also started thinking about freelancing and the kinds of software local businesses might need.",
      ],
    },
    {
      year: "2026",
      title: "What I’m building now",
      paragraphs: [
        "I’m building heydilshan.me with Next.js and TypeScript, trying out AI coding tools and exploring Sanity, Cloudinary and Supabase.",
        "Could a phone flag potential allergens on a food label? I’m exploring that idea alongside my studies of language models, AI agents, vector search and guardrails.",
        "For my IT services business, I’m looking into point-of-sale software and ways to automate tasks with n8n and APIs. I’m also learning Terraform and how to manage AWS costs.",
      ],
    },
    {
      year: "2027+",
      title: "The engineer I want to become",
      paragraphs: [
        "My goal is to become an AI engineer who can take an idea from a first model to a reliable application. I want to go deeper into machine learning, deep learning and agent design, then learn how to deploy, monitor and scale those systems with MLOps and LLMOps.",
      ],
    },
  ] satisfies JourneyMilestone[],
};

export const expertise = [
  {
    id: "full-stack",
    name: "Full-Stack Development",
    description: "I connect React interfaces to backend services. In IdeaSpark, you can start reading a response while the model is still writing it.",
    tags: ["TypeScript", "Next.js", "React", "Server-sent events"],
    project: "business-idea-generator",
  },
  {
    id: "ai-ml",
    name: "Artificial Intelligence & Machine Learning",
    description: "I combine keyword and vector search to find useful passages, then stream answers with references back to the reader.",
    tags: ["Python", "pgvector", "Gemini", "Hybrid search"],
    project: "production-rag-platform",
  },
  {
    id: "cloud-devops",
    name: "Cloud Infrastructure & Automation",
    description: "In OpsMind I simulate service outages and trace Kubernetes pod failures through logs and metrics.",
    tags: ["Kubernetes", "Docker", "Celery", "RabbitMQ"],
    project: "opsmind",
  },
  {
    id: "data-engineering",
    name: "Data Engineering & Business Intelligence",
    description: "I build APIs that turn messy input into structured results. In FoodLence, that means connecting scanned labels to ingredient records and family profiles.",
    tags: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Docker"],
    project: "foodlence-backend",
  },
  {
    id: "app-security",
    name: "Application Security & Engineering Practices",
    description: "FamilyCare separates public caregiver profiles from family dashboards. Families sign in to see their own updates and messages.",
    tags: ["Authentication", "Access control", "Input validation"],
    project: "familycare-eldercare-system",
  },
  {
    id: "business-strategy",
    name: "Business Strategy & Project Management",
    description: "I led platform, OCR and profile integration on FoodLence. The team had to decide how to flag an uncertain ingredient match for a family.",
    tags: ["Team coordination", "Risk management", "Product decisions"],
    project: "foodlence-backend",
  },
] as const;

// Each project plan uses its repository name as its permanent portfolio slug.
const plannedRepository = (slug: string) => `https://github.com/dilshandevxx/${slug}`;

// Proposals with their own README, but no illustrated case study yet.
export const additionalProjectPlans = [
  ["agent-runtime-orchestrator", "Secure Agent Runtime & Orchestrator", "Resume interrupted agent workflows while enforcing tool permissions."],
  ["ai-security-gateway", "AI Security Gateway", "Check model requests, responses and tool permissions in one place."],
  ["ai-sre-incident-copilot", "AI SRE Incident Copilot", "Connect alerts to deployments, traces and runbooks during an incident."],
  ["cloud-cost-intelligence", "Cloud Cost Intelligence Platform", "Trace unexpected cloud spending to the teams and workloads behind it."],
  ["data-contract-governance-platform", "Data Contracts & Quality Platform", "Catch breaking data changes before they reach reports and models."],
  ["database-replication-lab", "Database Replication & Recovery Lab", "Test replica lag, failover and recovery from backups."],
  ["distributed-cache-engine", "Distributed Cache & Consistency Lab", "Measure how partitioning and replication affect a cache during failures."],
  ["distributed-feature-store", "Distributed Feature Store", "Keep model inputs consistent between training and live predictions."],
  ["distributed-observability-platform", "Distributed Observability Platform", "Correlate logs, metrics and traces while controlling storage costs."],
  ["ebpf-network-observability", "eBPF Network Observability Agent", "Diagnose service connections using Linux kernel events."],
  ["edge-model-serving-platform", "Edge Model Serving Platform", "Roll out model updates to devices with intermittent connectivity."],
  ["event-driven-workflow-engine", "Event-Driven Workflow Engine", "Keep long-running workflows consistent through retries and duplicate events."],
  ["gpu-workload-scheduler", "GPU Workload Scheduler", "Assign training and inference jobs to GPUs by capacity and priority."],
  ["internal-developer-platform", "Internal Developer Platform", "Let developers provision services, databases and monitoring together."],
  ["kubernetes-policy-operator", "Kubernetes Policy & Reliability Operator", "Find workload configurations that violate cluster policies and suggest fixes."],
  ["llm-api-gateway", "LLM API Gateway & Model Router", "Route requests across hosted and self-managed language models."],
  ["llm-evaluation-observability", "LLM Evaluation & Observability Workbench", "Compare quality, latency and cost as prompts and models change."],
  ["multi-tenant-vector-search", "Multi-Tenant Vector Search Service", "Search embeddings while isolating each customer’s data."],
  ["object-storage-service", "S3-Compatible Object Storage Service", "Explore multipart uploads, object metadata and storage lifecycles."],
  ["production-mlops-platform", "Production MLOps Platform", "Track models from training and validation through deployment and monitoring."],
  ["realtime-fraud-detection-platform", "Real-Time Fraud Detection Platform", "Score transactions as they arrive and keep an audit trail for each decision."],
  ["resilient-api-platform", "Resilient API Platform & Load Lab", "Test how an API handles overload and slow dependencies."],
  ["service-mesh-traffic-lab", "Service Mesh Traffic Management Lab", "Compare service latency and reliability under different traffic policies."],
  ["zero-trust-cloud-foundation", "Zero-Trust Cloud Foundation", "Provision isolated cloud workloads with short-lived credentials and audit logs."],
].map(([slug, title, description]) => ({ slug, title, description, githubUrl: plannedRepository(slug) }));

function projectPlan(plan: Pick<Project,
  "slug" | "title" | "category" | "additionalCategories" | "imageAlt" | "description" | "longDescription" |
  "architecture" | "highlights" | "challenges" | "tags" | "cardCover"
>): Project {
  return {
    ...plan,
    status: "Planned",
    date: "Roadmap",
    tagline: plan.description,
    image: plan.cardCover ? `/images/projects/${plan.slug}.svg` : "",
    githubUrl: plannedRepository(plan.slug),
    stars: 0,
    metricsDetail: [],
    stackLayers: [],
  };
}

// Card photos are separate from the diagrams on individual project pages.
// BEGIN portfolio projects
export const portfolioProjects: Project[] = [
  {
    slug: "opsmind",
    title: "OpsMind",
    status: "Existing",
    date: "Existing",
    category: "DevOps",
    additionalCategories: ["AI/ML", "Backend"],
    cardCover: {
      src: "/images/projects/covers/opsmind.webp",
      alt: "A red warning beacon casts a reflection across a blue tabletop.",
    },
    image: "/images/projects/opsmind.svg",
    imageAlt: "Separate log and metrics checks feed into one incident report.",
    description: "Trace Kubernetes pod failures using logs and metrics.",
    tagline: "A local lab for investigating Kubernetes failures and simulated service outages.",
    longDescription: "A failed checkout can look the same to a customer whether a service ran out of memory or a payment request timed out. OpsMind lets you simulate both failures and follow the evidence behind each diagnosis. The investigation runs locally, with an optional review by Gemini agents.",
    architecture: "FastAPI records the incident in PostgreSQL and sends two jobs through RabbitMQ. One Celery worker checks the logs while another examines the metrics. Both save their findings under the same incident ID so the report can show how the evidence fits together.",
    highlights: [
      "Investigate a failed Kubernetes pod using its exit status, recent events, logs and resource usage.",
      "Compare related alerts across services and track an incident from acknowledgement to resolution.",
      "Review findings with five optional Gemini agents and see what they recommend checking next.",
      "Monitor queue demand and worker scaling with Prometheus, Grafana and KEDA.",
    ],
    challenges: "Correlating evidence from independent workers while keeping the local diagnosis available without an AI service.",
    tags: ["Kubernetes", "Python", "FastAPI", "Celery", "RabbitMQ", "PostgreSQL", "Prometheus", "Grafana", "KEDA", "Gemini"],
    stackLayers: [
      { layer: "API and storage", technologies: ["Python", "FastAPI", "PostgreSQL"] },
      { layer: "Investigation", technologies: ["Celery", "RabbitMQ", "Gemini"] },
      { layer: "Infrastructure", technologies: ["Docker Compose", "Kubernetes", "KEDA"] },
      { layer: "Monitoring", technologies: ["Prometheus", "Grafana"] },
    ],
    githubUrl: "",
    stars: 0,
    metricsDetail: [],
  },
  {
    slug: "production-rag-platform",
    cardCover: {
      src: "/images/projects/covers/production-rag-platform.webp",
      alt: "A dark teal reference book fans open around a red ribbon bookmark.",
    },
    title: "Production RAG Platform",
    category: "AI/ML",
    additionalCategories: ["Backend"],
    tagline: "Ask questions about uploaded documents and follow citations back to the source.",
    description: "Search documents and stream answers with citations.",
    longDescription: "A search for an exact term and a question in everyday language can point to different passages. This application combines both kinds of search and links answers to the passages it retrieves.",
    architecture: "FastAPI splits documents into passages and stores their embeddings in PostgreSQL with pgvector. At query time, the retrieval service merges keyword and vector rankings. Gemini uses the selected passages to stream an answer to the browser.",
    highlights: [
      "Combine search rankings and remove duplicate passages.",
      "Format citations so a reader can check the source.",
      "Stream answers with server-sent events."
    ],
    challenges: "Balancing exact keyword matches with semantic similarity while avoiding duplicate results.",
    tags: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Gemini",
      "Redis",
      "Docker",
      "SQLAlchemy"
    ],
    githubUrl: "https://github.com/dilshandevxx/Production_RAG_Platform",
    stackLayers: [
      {
        layer: "API & Services",
        technologies: [
          "Python",
          "FastAPI",
          "Pydantic",
          "asyncio"
        ]
      },
      {
        layer: "Retrieval & Data",
        technologies: [
          "PostgreSQL",
          "pgvector",
          "SQLAlchemy",
          "Alembic"
        ]
      },
      {
        layer: "AI & Runtime",
        technologies: [
          "Google Gemini",
          "Redis",
          "Docker Compose"
        ]
      }
    ],
    featured: true,
    date: "Existing",
    stars: 0,
    highlight: true,
    metricsDetail: [],
    image: "/images/projects/production-rag-platform.svg",
    aliases: [],
    writeupUrl: "",
    status: "Existing",
    evidence: {
      label: "View the evaluation dataset",
      text: "The evaluation set contains 10 questions, including two that the documents cannot answer. It checks whether retrieval finds relevant sources and whether the system can recognize missing evidence.",
      url: "https://github.com/dilshandevxx/Production_RAG_Platform/blob/main/evaluations/datasets/benchmark_qa.json"
    },
    imageAlt: "Documents flow through a search index into a chat response.",
    resume: "Combined keyword and vector retrieval, linked responses to source passages and streamed answers with FastAPI."
  },
  {
    slug: "foodlence-backend",
    cardCover: {
      src: "/images/projects/covers/foodlence-backend.webp",
      alt: "A phone frames a blood orange among slices of fresh citrus.",
    },
    title: "FoodLence Backend",
    category: "Backend",
    additionalCategories: ["AI/ML"],
    tagline: "Connect scanned ingredient lists to individual and family allergy profiles.",
    description: "Compare scanned ingredients with family profiles and flag uncertain matches.",
    longDescription: "I led platform, OCR and profile integration on the FoodLence team. My work connected text from scanned labels to user and family profiles, personalized warnings and the Docker services behind the API.",
    architecture: "The API takes text from optical character recognition (OCR) and separates it into ingredient phrases. The matching service looks up names and synonyms, then evaluates possible matches against the selected profile. Confidence scores flag results for review.",
    highlights: [
      "Connect OCR output to the analysis API.",
      "Keep individual and family profiles separate.",
      "Return personalized warnings with match confidence."
    ],
    challenges: "Handling incomplete or misspelled ingredient names without hiding uncertainty.",
    tags: [
      "Python",
      "FastAPI",
      "spaCy",
      "scikit-learn",
      "RapidFuzz",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic"
    ],
    githubUrl: "https://github.com/dilshandevxx/FoodLence-Backend",
    stackLayers: [
      {
        layer: "API",
        technologies: [
          "Python",
          "FastAPI",
          "JWT"
        ]
      },
      {
        layer: "Text & Matching",
        technologies: [
          "spaCy",
          "RapidFuzz",
          "scikit-learn"
        ]
      },
      {
        layer: "Persistence",
        technologies: [
          "PostgreSQL",
          "SQLAlchemy",
          "Alembic"
        ]
      }
    ],
    featured: true,
    date: "Existing",
    stars: 0,
    highlight: true,
    metricsDetail: [],
    image: "/images/projects/foodlence-backend.svg",
    aliases: [],
    writeupUrl: "",
    status: "Existing",
    seoTitle: "FoodLence Backend",
    seoKeywords: [
      "Python",
      "FastAPI",
      "spaCy",
      "scikit-learn",
      "RapidFuzz",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic"
    ],
    demoUrl: "",
    evidence: {
      label: "Read the model evaluation",
      text: "The team’s v0.4.0 classifier identified 478 of 482 ingredient phrases correctly on an internal test set. Repeated phrases and prior use of that set limit how well the result predicts performance on new labels. This measured ingredient classification only.",
      url: "https://github.com/dilshandevxx/FoodLence-Backend/blob/main/ml/models/v0_4_0/final_evaluation_report.md"
    },
    imageAlt: "A label scanner passes ingredient text to a matcher and a profile check.",
    resume: "Led platform, OCR and profile integration for a team project. Connected scanned text to family profiles and personalized warnings, and packaged the API in Docker."
  },
  {
    slug: "business-idea-generator",
    cardCover: {
      src: "/images/projects/covers/business-idea-generator.webp",
      alt: "An orange paper starburst unfolds from a yellow notebook.",
    },
    title: "IdeaSpark",
    category: "Full-Stack",
    additionalCategories: ["AI/ML"],
    tagline: "Choose a topic and audience, then read a business idea as it takes shape.",
    description: "Stream a business idea from a topic and target audience.",
    longDescription: "Waiting for an entire model response leaves a blank page. IdeaSpark displays each part as it arrives, so readers can start with the premise while the rest of the proposal is still being generated.",
    architecture: "Next.js opens an event stream to FastAPI. The backend forwards chunks from Gemini or an OpenAI-compatible provider. The browser renders the incoming Markdown until it receives the end of the stream.",
    highlights: [
      "Choose a preset or describe a custom audience.",
      "Render Markdown as the response arrives.",
      "Try the interface locally with a simulated stream when no model key is available."
    ],
    challenges: "Keeping the interface usable while a long response arrives in small pieces.",
    tags: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "Python",
      "Gemini",
      "OpenAI-compatible API",
      "SSE"
    ],
    githubUrl: "https://github.com/dilshandevxx/business-idea-generator",
    stackLayers: [
      {
        layer: "Frontend",
        technologies: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS"
        ]
      },
      {
        layer: "Backend",
        technologies: [
          "Python",
          "FastAPI",
          "SSE"
        ]
      },
      {
        layer: "Model Integration",
        technologies: [
          "Google Gemini",
          "OpenAI-compatible API"
        ]
      }
    ],
    featured: true,
    date: "Existing",
    stars: 0,
    highlight: true,
    metricsDetail: [],
    image: "/images/projects/business-idea-generator.svg",
    aliases: [],
    writeupUrl: "",
    status: "Existing",
    evidence: {
      label: "Inspect the streaming endpoint",
      text: "The demo uses the same event format as the live model. This lets developers exercise the browser’s streaming behavior locally without a provider key.",
      url: "https://github.com/dilshandevxx/business-idea-generator/blob/Main/saas/api/index.py"
    },
    imageAlt: "A prompt enters a model and emerges as a stream of formatted text.",
    resume: "Built a Next.js interface that renders Markdown incrementally from FastAPI. Added a simulated stream for local demos without an API key."
  },
  {
    slug: "familycare-eldercare-system",
    cardCover: {
      src: "/images/projects/covers/familycare-eldercare-system.webp",
      alt: "An older hand rests on a younger hand beside a sunlit window.",
    },
    title: "FamilyCare",
    date: "Existing",
    category: "Full-Stack",
    tagline: "Find caregivers and follow family updates in a shared dashboard.",
    description: "A university team project for coordinating eldercare.",
    longDescription: "FamilyCare brings caregiver discovery and family updates into one web application. Visitors can explore caregiver profiles, while families sign in to see their own dashboard, updates and messages.",
    highlights: [
      "Browse caregiver profiles.",
      "Sign in to view updates and alerts.",
      "Exchange messages with caregivers."
    ],
    architecture: "React renders public caregiver listings and a private dashboard. The Node.js API handles sign-in and retrieves records from MySQL.",
    challenges: "Separating public listings from family records and private conversations.",
    tags: [
      "React",
      "Node.js",
      "MySQL",
      "JWT",
      "Vercel"
    ],
    stars: 0,
    featured: false,
    highlight: false,
    githubUrl: "https://github.com/dilshandevxx/FamilyCare-Univercity-Project",
    metricsDetail: [],
    stackLayers: [
      {
        layer: "Frontend",
        technologies: [
          "React"
        ]
      },
      {
        layer: "Backend",
        technologies: [
          "Node.js",
          "JWT"
        ]
      },
      {
        layer: "Persistence",
        technologies: [
          "MySQL"
        ]
      }
    ],
    image: "/images/projects/familycare-eldercare-system.svg",
    aliases: [],
    status: "Existing",
    imageAlt: "Caregiver and family accounts connect through a protected dashboard."
  },
  projectPlan({
    slug: "kadeflow",
    title: "KadeFlow",
    category: "AI/ML",
    additionalCategories: ["SaaS", "E-commerce"],
    imageAlt: "A red telephone cord forms a speech bubble around a parcel on a turquoise background.",
    description: "Turn WhatsApp questions about sizes, stock and delivery into orders a shopper can confirm.",
    longDescription: "A customer asks in Singlish whether a black T-shirt is available in medium and how much delivery to Galle will cost. A small shop might keep stock in a spreadsheet and delivery rates in a separate file. KadeFlow would bring both into the conversation, show an itemized quote and ask for confirmation before placing the order.",
    architecture: "A FastAPI webhook would route each conversation to the right store. The language model would identify the product and draft replies in Sinhala, Tamil, English or Singlish. Catalog and delivery services would supply prices and stock. PostgreSQL would record confirmations, with a Next.js inbox for staff to take over.",
    highlights: [
      "Import a catalog and shipping zones, then test mixed-language questions against known prices.",
      "Recheck stock at confirmation and recognize repeat messages so one purchase creates one order.",
      "Let staff pause automated replies, correct a quote and see open enquiries in one inbox.",
    ],
    challenges: "If the requested size is unclear, ask a follow-up question. If stock changes after a quote, show the new terms and require fresh confirmation.",
    tags: ["FastAPI", "Next.js", "PostgreSQL", "Redis", "WhatsApp Cloud API", "LLMs"],
  }),
  projectPlan({
    slug: "shelfpilot",
    title: "ShelfPilot",
    category: "SaaS",
    additionalCategories: ["Full-Stack", "Backend"],
    imageAlt: "A miniature grocery shop with a striped awning and crates of produce sits in a wire shopping basket.",
    description: "Run the till, track stock, manage supplier orders and reconcile the cash drawer at closing time.",
    longDescription: "A shop owner counts fewer items than the register reports. The missing units might be a damaged delivery, a return or a sale recorded twice. ShelfPilot would let the owner trace each change back to a receipt or a staff decision and see what needs reordering.",
    architecture: "A Next.js point of sale would share a NestJS API with the owner dashboard. A PostgreSQL transaction would record the receipt, payment and stock movements together. Inventory projections would support low-stock alerts, while the movement history would explain each balance.",
    highlights: [
      "Receive goods against a supplier order and flag short deliveries before changing stock.",
      "Ring up barcode sales and link returns or damaged goods to the original receipt.",
      "Close a shift by comparing counted cash with expected cash, then review differences and reorder suggestions.",
    ],
    challenges: "A cashier may retry after a lost connection. Reusing the sale identifier must return the original receipt without deducting stock again.",
    tags: ["TypeScript", "Next.js", "NestJS", "PostgreSQL", "Prisma", "Playwright"],
  }),
  projectPlan({
    slug: "lessonarc",
    title: "LessonArc",
    category: "E-commerce",
    additionalCategories: ["Full-Stack", "SaaS"],
    imageAlt: "A small cinema with velvet curtains and a paper play symbol unfolds from an open book.",
    description: "Teachers can register and sell video lessons. Students can preview, buy and resume lessons in their library.",
    longDescription: "An independent teacher might want to sell one worked mathematics lesson without setting up a website or asking every student to buy a full course. LessonArc would let any teacher register, upload videos, publish previews and price individual lessons or course bundles. Students would keep purchases together and resume on another device.",
    architecture: "A Next.js marketplace would use a FastAPI service and PostgreSQL to manage teachers, lessons, purchases and access. Private object storage and FFmpeg workers would prepare video streams. A verified payment event would grant access, and the player would request short-lived playback links for paid lessons.",
    highlights: [
      "Give teachers a self-service studio to upload videos, add captions, set prices and publish previews.",
      "Let students browse by subject and language, buy a single lesson or bundle and resume playback.",
      "Show teachers a breakdown of sales, platform fees, refunds and pending payouts.",
    ],
    challenges: "A student may own the same lesson directly and through a bundle. A refund must remove only the access granted by that purchase.",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "FFmpeg", "HLS", "S3"],
  }),
  projectPlan({
    slug: "veyra",
    title: "Veyra",
    category: "E-commerce",
    additionalCategories: ["Full-Stack", "AI/ML", "Backend"],
    imageAlt: "Champagne headphones in a deep teal box with an orange pull ribbon.",
    description: "Find electronics by describing what you need, then reserve the last item without overselling it.",
    longDescription: "Two shoppers can see the same pair of headphones in stock and check out seconds apart. Veyra is a planned headless electronics store that separates product discovery from the decision to accept an order. A shopper could ask for headphones under $250 with a replaceable battery and check the matching specifications before buying.",
    architecture: "A Next.js storefront and operations console will share a Spring Boot API. PostgreSQL will hold stock reservations, orders and an outbox for background work. A FastAPI search service will rank OpenSearch results and ground comparisons in catalog facts. Checkout will recheck availability and prices before contacting Stripe in test mode.",
    highlights: ["Race two checkouts for the last unit and verify that exactly one reservation succeeds.", "Handle expired holds, duplicate payment events and refunds before adding multi-warehouse fulfillment.", "Compare keyword and semantic search on the same product questions and publish reproducible flash-sale tests."],
    challenges: "A payment confirmation can arrive after a stock hold expires. The order must reserve stock again or trigger a refund without shipping twice.",
    tags: ["Next.js", "Spring Boot", "PostgreSQL", "FastAPI", "OpenSearch", "Stripe", "Kafka", "AWS"],
  }),
  {
    slug: "distributed-llm-inference-platform",
    cardCover: {
      src: "/images/projects/covers/distributed-llm-inference-platform.webp",
      alt: "Copper light catches the cooling fins of three parallel heat sinks.",
    },
    title: "Distributed LLM Inference Platform",
    date: "Roadmap",
    category: "AI/ML",
    additionalCategories: ["DevOps"],
    tagline: "A proposal for sharing GPU capacity across several language models.",
    description: "Planned architecture for routing requests across shared GPUs.",
    longDescription: "This design explores how a service could share a limited pool of GPUs among models. It documents the scheduling trade-offs and a validation plan. Implementation and load testing are still planned.",
    highlights: [
      "Compare dynamic batching with separate request queues.",
      "Evaluate GPU placement and autoscaling.",
      "Measure time to first token and throughput under shared load."
    ],
    architecture: "A gateway would send requests to a model router. An admission queue would apply tenant quotas before dispatching work to GPU workers. The control plane would track capacity and model rollouts.",
    challenges: "Balancing queue time, GPU utilization and fair access across tenants.",
    tags: [
      "Python",
      "vLLM",
      "Kubernetes",
      "NVIDIA GPU Operator",
      "KEDA",
      "Prometheus"
    ],
    stars: 0,
    image: "/images/projects/distributed-llm-inference-platform.svg",
    featured: false,
    highlight: false,
    githubUrl: plannedRepository("distributed-llm-inference-platform"),
    metricsDetail: [],
    stackLayers: [
      {
        layer: "Candidate stack",
        technologies: [
          "Python",
          "vLLM",
          "Kubernetes",
          "NVIDIA GPU Operator",
          "KEDA",
          "Prometheus"
        ]
      }
    ],
    aliases: [],
    status: "Planned",
    imageAlt: "Proposed gateway routes queued requests to parallel GPU workers."
  },
  projectPlan({
    slug: "ledgersync-reconciliation-platform",
    cardCover: {
      src: "/images/projects/covers/ledgersync-reconciliation-platform.webp",
      alt: "A receipt curves around two stacks of coins and a burgundy payment card.",
    },
    title: "LedgerSync",
    category: "E-commerce",
    additionalCategories: ["Backend"],
    imageAlt: "Orders and bank deposits flow into a balance comparison.",
    description: "Match online orders, payment settlements and deposits to flag differences.",
    longDescription: "A shop records individual sales, a payment processor batches them after fees and a bank posts a single deposit. Refunds can appear on a different day. Comparing totals in a spreadsheet makes it difficult to distinguish a timing difference from a genuinely missing payment.",
    architecture: "Start with a single application and a background importer. Stage files before committing a batch. The matcher writes proposed allocations in one transaction. The review service records decisions as new events and builds a read-only statement from approved records.",
    highlights: [
      "Write sample files and hand-calculate the expected ledger for normal sales, refunds and fees.",
      "Build validation, deduplication and exact matching with database integration tests.",
      "Add a payout timeline, manual resolution, dual approval and export.",
    ],
    challenges: "Never net different currencies or allocate a source amount twice. Leave ties open.",
    tags: ["Java", "Spring Boot", "PostgreSQL", "React", "Docker"],
  }),
  projectPlan({
    slug: "docuflow-intelligent-document-processing",
    title: "DocuFlow AI",
    category: "AI/ML",
    additionalCategories: ["SaaS", "Backend"],
    imageAlt: "Loose paper ribbons pass through a glass prism and emerge as orderly colored strips against deep blue.",
    description: "Extract invoice details, check them against purchase orders and export approved records to a spreadsheet.",
    longDescription: "A supplier can bill for twelve cartons against an order for ten and still calculate the invoice total correctly. DocuFlow AI would help accounting teams trace a mismatch to the exact row on the original page. The first release would focus on invoices and purchase orders, with receipts and bank statement imports planned next.",
    architecture: "A FastAPI service would queue PDFs and scans for text extraction or OCR. Each suggested field would keep a link to its location on the page. A rules engine would compare quantities, prices and tax totals before a reviewer approves an Excel or accounting export.",
    highlights: [
      "Build a labeled set of synthetic invoices, receipts and purchase orders with known discrepancies.",
      "Show extracted fields next to the source page and save corrections with reviewer history.",
      "Export only approved versions and keep a receipt for each successful transfer.",
    ],
    challenges: "Keep uncertain amounts unresolved and use decimal arithmetic for totals. A retry must never post the same invoice twice.",
    tags: ["Python", "FastAPI", "PaddleOCR", "PostgreSQL", "Next.js"],
  }),
  projectPlan({
    slug: "routewise-logistics-optimization",
    cardCover: {
      src: "/images/projects/covers/routewise-logistics-optimization.webp",
      alt: "A yellow delivery van follows a winding road through a forest.",
    },
    title: "RouteWise",
    category: "Logistics",
    additionalCategories: ["Full-Stack"],
    imageAlt: "A package and a van connect through a route planner.",
    description: "Plan delivery routes around van capacity, time windows and driver changes.",
    longDescription: "A dispatcher can place nearby addresses on the same route and still miss delivery windows or overload a vehicle. A useful plan must explain which stops are feasible and what changes when a vehicle breaks down midway through a shift.",
    architecture: "Keep optimization separate from dispatch. A solver worker reads an immutable input snapshot, runs under a time limit and returns a candidate. A dispatcher publishes a version. The driver view follows the published plan until another version is accepted.",
    highlights: [
      "Build a small depot fixture and a validator independent of the optimizer.",
      "Implement the baseline and constrained solver with reproducible inputs.",
      "Add the dispatch map, version approval and driver event simulator.",
    ],
    challenges: "Keep completed stops fixed and prevent conflicting assignments. Require an explicit handoff for parcels already on a vehicle.",
    tags: ["Python", "OR-Tools", "FastAPI", "PostGIS", "React", "OpenStreetMap"],
  }),
  projectPlan({
    slug: "demandiq-retail-forecasting-platform",
    cardCover: {
      src: "/images/projects/covers/demandiq-retail-forecasting-platform.webp",
      alt: "A small metal shopping cart holds a pile of lemons.",
    },
    title: "DemandIQ",
    category: "E-commerce",
    additionalCategories: ["AI/ML"],
    imageAlt: "A sales chart connects shopping activity to stock planning.",
    description: "Forecast store demand and suggest how much stock to reorder.",
    longDescription: "A retailer can lose sales when a shelf is empty and waste stock when an order is too large. A zero in a sales file could mean no demand, a closed shop or an unavailable item. Planners need the assumptions behind a recommendation before they can trust it.",
    architecture: "Separate demand estimation from replenishment policy. A scheduled job writes immutable predictions for a cutoff date. A deterministic calculator combines them with an inventory snapshot. Recalculate a changed order policy without retraining the model.",
    highlights: [
      "Generate two stores with weekday patterns, a holiday, a promotion and a stockout.",
      "Backtest a same-weekday baseline and candidate over successive time windows.",
      "Implement the order calculator and unit tests for inbound dates, buffers and rounding.",
    ],
    challenges: "Distinguish unavailable stock from verified zero sales. Exclude unknown demand from the primary accuracy comparison and report its coverage.",
    tags: ["Python", "LightGBM", "Pandas", "MLflow", "PostgreSQL", "React"],
  }),
  projectPlan({
    slug: "releasepilot-progressive-delivery",
    cardCover: {
      src: "/images/projects/covers/releasepilot-progressive-delivery.webp",
      alt: "A yellow paper plane leads four white planes in formation.",
    },
    title: "ReleasePilot",
    category: "DevOps",
    imageAlt: "A rollout branches between two versions of a service.",
    description: "Compare canary and stable releases before expanding or rolling back.",
    longDescription: "A release can pass unit tests and still introduce slow responses under realistic traffic. A deployment controller moves traffic, but the release owner needs to know which signals justified the move and how to undo it when those signals deteriorate.",
    architecture: "Keep Argo Rollouts responsible for traffic and replica transitions. ReleasePilot should validate policy, record evidence and request the next permitted transition. Use a reconcile loop so restarts read actual cluster state before retrying a decision.",
    highlights: [
      "Deploy a stable service with per-version metrics and a repeatable workload.",
      "Implement policy validation and replay stored windows through a pure decision function.",
      "Connect decisions to one canary, persist approvals and expose the release timeline.",
    ],
    challenges: "Missing metrics and low sample counts are inconclusive. Bound the wait and require an operator decision.",
    tags: ["Go", "Kubernetes", "Argo Rollouts", "Helm", "Prometheus", "Grafana", "GitHub Actions"],
  }),
  projectPlan({
    slug: "inspectai-industrial-quality-inspection",
    cardCover: {
      src: "/images/projects/covers/inspectai-industrial-quality-inspection.webp",
      alt: "A magnifying glass reveals a loose thread in red woven fabric.",
    },
    title: "InspectAI",
    category: "AI/ML",
    imageAlt: "Fabric samples pass through visual inspection and review.",
    description: "Detect fabric defects and send uncertain findings to an inspector.",
    longDescription: "An inspector working through a long fabric roll may see hundreds of nearly identical sections. Small marks can span two camera frames. Counting a defect twice can distort a supplier report, while a missed defect can reach the cutting table. A useful inspection tool should preserve the original image and the reason for each decision.",
    architecture: "Start with an offline training job and a separate inference worker. Save the input manifest and model artifact for each run. Keep detection proposals immutable. Generate confirmed findings from human decisions so a new model never overwrites an inspector's record.",
    highlights: [
      "Define the annotation handbook and double-label a small sample.",
      "Build the replay viewer and coordinate conversion tests before training.",
      "Train a baseline and add reviewer corrections and overlap handling.",
    ],
    challenges: "Missing frames create an inspection gap. Never count unobserved fabric as clean.",
    tags: ["Python", "PyTorch", "OpenCV", "YOLO", "FastAPI", "React"],
  }),
  projectPlan({
    slug: "voicedesk-multilingual-support-ai",
    cardCover: {
      src: "/images/projects/covers/voicedesk-multilingual-support-ai.webp",
      alt: "A cream call headset and its coiled cable rest on a pink surface.",
    },
    title: "VoiceDesk AI",
    category: "AI/ML",
    imageAlt: "Audio from a headset becomes a transcript for review.",
    description: "Turn English, Sinhala and Tamil support calls into draft tickets.",
    longDescription: "Support agents often switch languages during a call and type a summary afterward. A wrong date or a missing promise can create a second call. Reviewers need to trace each proposed action back to the conversation, particularly when a caller uses more than one language.",
    architecture: "Process recordings locally for the first pilot. Store restricted audio separately from redacted segments. Recompute the summary when a transcript revision changes and invalidate any previous approval. Keep ticket export independent from model inference.",
    highlights: [
      "Write a call script set with corrections, pauses, code-switching and ambiguous numbers.",
      "Build transcription and playback for a single language. Validate timestamps manually.",
      "Add redaction, source-linked action extraction and an editable approval screen.",
    ],
    challenges: "Never infer a commitment without a supporting segment. Present unresolved dates as questions.",
    tags: ["Whisper", "Python", "FastAPI", "PostgreSQL", "Redis", "Next.js"],
  }),
  projectPlan({
    slug: "tenantcore-enterprise-saas",
    cardCover: {
      src: "/images/projects/covers/tenantcore-enterprise-saas.webp",
      alt: "A key hangs in the open door of a row of green lockers.",
    },
    title: "TenantCore",
    category: "SaaS",
    additionalCategories: ["Backend"],
    imageAlt: "An access control layer separates two company workspaces.",
    description: "Manage workspace permissions, invitations and subscription usage.",
    longDescription: "A business application needs to serve companies with different identity providers, plans and permissions. A person can be an administrator in one organization and a guest in another. Mixing those roles in a shared cache or background job could expose information to the wrong company.",
    architecture: "Start with a modular application using one database. Resolve organization membership on the server before opening a tenant-scoped transaction. Keep the identity provider responsible for authentication. Store workspace roles and subscription rules in the application.",
    highlights: [
      "Define a role and entitlement matrix with expected allow and deny outcomes.",
      "Build local sign-in, invitations and a single protected document resource.",
      "Add usage events, seat limits, background exports and an audit view.",
    ],
    challenges: "Default to denied access when context is absent. Recheck membership at job execution and download time.",
    tags: ["TypeScript", "NestJS", "PostgreSQL", "Keycloak", "React", "Docker"],
  }),
  projectPlan({
    slug: "buildforge-ci-optimization",
    cardCover: {
      src: "/images/projects/covers/buildforge-ci-optimization.webp",
      alt: "A removed keycap reveals the switch in a small mechanical keyboard.",
    },
    title: "BuildForge",
    category: "DevOps",
    imageAlt: "Code changes feed a test runner and a results checklist.",
    description: "Select tests affected by code changes and compare them with full CI runs.",
    longDescription: "Developers wait for unrelated tests in a growing repository, yet skipping a shared dependency can hide failures. Teams need a way to experiment with test selection while retaining an independent check on correctness.",
    architecture: "Keep planning independent from execution. A read-only importer stores snapshots and timings. The planner returns a list of suites and dependency paths. A separate comparison job checks the proposed plan against complete test reports for the same commit.",
    highlights: [
      "Create a sample dependency graph with known cross-package changes.",
      "Implement graph traversal and a human-readable explanation for every selected suite.",
      "Add timing-based scheduling and full-suite comparison in advisory mode.",
    ],
    challenges: "Fall back to the full suite on unknown paths, incomplete graphs or shared configuration changes.",
    tags: ["Go", "Python", "GitHub Actions", "PostgreSQL", "React", "Docker"],
  }),
  projectPlan({
    slug: "dispatchos-field-service-platform",
    cardCover: {
      src: "/images/projects/covers/dispatchos-field-service-platform.webp",
      alt: "An open orange toolbox holds neatly arranged field service tools.",
    },
    title: "DispatchOS",
    category: "Logistics",
    additionalCategories: ["Full-Stack"],
    imageAlt: "A schedule connects repair requests to a technician on the road.",
    description: "Assign technicians, reserve parts and sync field updates after offline visits.",
    longDescription: "A dispatcher can send the nearest available technician and still lose a visit because the job needs a different certification or a replacement part. Field crews may have unreliable connectivity. Dispatchers need to see which constraints made an appointment possible and when the plan has changed.",
    architecture: "Start with a scheduling API, an assignment transaction and a device outbox. The server validates eligibility again when a dispatcher confirms. A technician receives only assigned jobs. Offline events are uploaded with a stable client identity and sequence.",
    highlights: [
      "Map the dispatcher's current workflow and write acceptance cases for eligibility and service deadlines.",
      "Build assignment and reservation with two concurrent dispatcher sessions.",
      "Add a mobile checklist and an offline event queue with duplicate replay tests.",
    ],
    challenges: "Never double-book a technician or promise an unavailable part. Release reservations on cancellation.",
    tags: ["C#", "ASP.NET Core", "PostGIS", "Python", "React", "Flutter"],
  }),
  projectPlan({
    slug: "cloudport-enterprise-deployment-toolkit",
    cardCover: {
      src: "/images/projects/covers/cloudport-enterprise-deployment-toolkit.webp",
      alt: "An orange network cable connects to a compact silver server.",
    },
    title: "CloudPort",
    category: "DevOps",
    imageAlt: "A deployment package moves through a cloud to a server.",
    description: "Check prerequisites, install software and rehearse recovery at customer sites.",
    longDescription: "A vendor's development cluster may have public image access, default storage and unrestricted networking. A customer site might have only an internal registry, a specific storage class and scheduled maintenance windows. Discovering these differences midway through deployment wastes the window and complicates recovery.",
    architecture: "Use an operator-run command line tool with an immutable release manifest and a local run journal. Preflight should describe missing dependencies without changing them. Apply only the reviewed plan. Keep customer credentials in their existing secret store.",
    highlights: [
      "Package a small versioned service and create two environment fixtures.",
      "Implement a read-only preflight with machine-readable and human-readable reports.",
      "Build the offline bundle, approved plan and resumable installer.",
    ],
    challenges: "Stop when the target has changed since approval. Request a fresh plan.",
    tags: ["Python", "Kubernetes", "Helm", "Docker", "PostgreSQL"],
  }),
  projectPlan({
    slug: "streampulse-iot-monitoring-platform",
    cardCover: {
      src: "/images/projects/covers/streampulse-iot-monitoring-platform.webp",
      alt: "A temperature sensor rests against blocks of melting ice.",
    },
    title: "StreamPulse",
    category: "IoT",
    additionalCategories: ["Data Engineering"],
    imageAlt: "A sensor sends temperature readings to a monitoring chart.",
    description: "Track vehicle temperatures and recover missing readings after outages.",
    longDescription: "A dashboard showing the last temperature can look normal after a vehicle loses connectivity. When the vehicle reconnects, late readings may reveal a long excursion. Operators need both a current view and a historical timeline that explains when the data became available.",
    architecture: "Separate device freshness from temperature evaluation. A durable ingest stage writes validated samples. A trip worker processes event-time windows and revisits the affected interval when late data arrives. Send only changes in incident state to a mock notification sink.",
    highlights: [
      "Write a trace generator for normal readings, short spikes, gaps and restarts.",
      "Build ingestion, validation and a historical trip view.",
      "Add duration rules, acknowledgment and a separate freshness indicator.",
    ],
    challenges: "Unknown conditions remain visible during a gap. Avoid filling missing readings with a normal value.",
    tags: ["Go", "MQTT", "TimescaleDB", "Grafana", "React", "Python"],
  }),
  projectPlan({
    slug: "contractlens-ai-contract-intelligence",
    cardCover: {
      src: "/images/projects/covers/contractlens-ai-contract-intelligence.webp",
      alt: "A glass lens magnifies a red mark on a document beside a fountain pen.",
    },
    title: "ContractLens",
    category: "AI/ML",
    imageAlt: "A magnifier links a contract to its renewal calendar.",
    description: "Compare contract versions and trace changed deadlines to the source.",
    longDescription: "Procurement teams receive a revised agreement with reordered sections, changed dates and wording that looks nearly identical to the previous version. A plain text diff can obscure the business change. Reviewers need a way to verify every extracted detail before adding it to a shared calendar.",
    architecture: "Keep source ingestion, clause alignment and obligation extraction independently testable. Start with a heading and text-diff baseline. Use semantic similarity to suggest candidates. Preserve raw wording alongside normalized values. Only a reviewer can determine which version applies.",
    highlights: [
      "Draft paired fixtures containing moved, removed and amended clauses and mark expected differences.",
      "Build text extraction, stable source navigation and the deterministic alignment baseline.",
      "Evaluate semantic candidates and add approval, owner assignment and reminder previews.",
    ],
    challenges: "Keep conflicting or relative dates unresolved until the reviewer supplies context.",
    tags: ["Python", "FastAPI", "Transformers", "PostgreSQL", "pgvector", "Next.js"],
  }),
  projectPlan({
    slug: "experimenthub-feature-experimentation",
    cardCover: {
      src: "/images/projects/covers/experimenthub-feature-experimentation.webp",
      alt: "A round red cup and a square blue cup hold two servings of espresso.",
    },
    title: "ExperimentHub",
    category: "Data Engineering",
    additionalCategories: ["E-commerce"],
    imageAlt: "A feature flag splits traffic into two measured variants.",
    description: "Split traffic between product variants and compare conversion rates.",
    longDescription: "A team rolling out a new checkout can count people who never saw the change, assign returning visitors to different variants or declare a winner before enough data arrives. Teams need a repeatable assignment policy and clear definitions for exposure, conversion and guardrail metrics.",
    architecture: "Separate flag evaluation from event processing. A client can use a previously validated configuration during a short outage and then fall back to the control experience when it expires. An analysis job snapshots eligible exposures and mature outcome windows before computing results.",
    highlights: [
      "Write a hypothesis and metric specification for one checkout experiment.",
      "Build deterministic assignment and test the same fixtures in two languages.",
      "Add event ingestion, deduplication and exposure attribution.",
    ],
    challenges: "Use identical assignment fixtures across SDKs. Freeze allocation during analysis or begin a separately tracked experiment.",
    tags: ["Go", "TypeScript", "PostgreSQL", "Python", "React"],
  }),
];
// END portfolio projects

/**
 * EDITORIAL SITE CONFIGURATION
 * -------------------------------------------------------------
 * Centralized data store for portfolio, digital-book landing page,
 * writing, skills, resume, and reading shelf.
 * Replace placeholder entries with your own verified history.
 */
export const siteConfig: SiteConfig = {
  name: portfolioProfile.name,
  initials: "D",
  wordmark: "DILSHAN . DEV",
  edition: "First Folio — Vol. 2026",
  title: "Software Engineer & Systems Architect",
  tagline: "Exploring resilient distributed systems, mindful interface design, and timeless computing literature.",
  location: "Colombo, Sri Lanka (Available Worldwide)",
  status: "Available for engineering roles & technical advisory",
  
  shortBio: 
    "Software engineer with a focus on high-throughput backend services, distributed data structures, and understated, highly accessible web interfaces. I treat code like technical prose: structured, clear, and built to outlive ephemeral trends.",
  
  extendedBio: [
    "I view computer science not merely as a modern trade, but as an intellectual craft that bridges mechanical discipline with editorial clarity. Over the past several years, I have worked across the stack—from designing event-driven distributed ingestion pipelines to architecting accessible, zero-bloat web clients.",
    "My engineering philosophy is shaped by durable principles: favor explicit architectures over magic abstractions, prioritize deterministic latency over brute computing power, and craft user experiences that respect human attention rather than exploit it.",
    "When I step away from code editors, I immerse myself in non-fiction literature, acoustic fingerstyle music, the history of mathematics, and the deliberate ritual of manual coffee brewing."
  ],

  currentFocus: "Currently studying consensus algorithms (Raft, Paxos), formal verification with TLA+, and local-first software architectures.",

  colophon: {
    typography: "Newsreader (Editorial Serif), Inter (Humanist Sans), JetBrains Mono (Code)",
    designSystem: "Editorial Custom Tokens (Dark Moss, Paper, Sage, Sandstone)",
    builtWith: "Next.js App Router, React 19, TypeScript, Tailwind CSS, Lucide",
    lastUpdated: "October 2026"
  },

  socials: [
    {
      platform: "GitHub",
      url: "https://github.com/dilshandevxx",
      handle: "@dilshandevxx",
      icon: "Github"
    },
    {
      platform: "LinkedIn",
      url: "https://linkedin.com/in/heydilshan/",
      handle: "in/heydilshan",
      icon: "Linkedin"
    },
    {
      platform: "Email",
      url: "mailto:" + portfolioProfile.email,
      handle: portfolioProfile.email,
      icon: "Mail"
    },
    {
      platform: "RSS Feed",
      url: "/feed.xml",
      handle: "heydilshan.me/feed.xml",
      icon: "Rss"
    }
  ],

  projects: [
    {
      id: "proj-1",
      slug: "dilshan-dev",
      title: "heydilshan.me",
      subtitle: "The source code of this personal engineering portfolio",
      description: "An editorial engineering portfolio and technical writing hub built with Next.js App Router, TypeScript, and CSS tokens.",
      longDescription: "Designed around fast static generation, accessibility, structured SEO metadata, and zero-flash coordinated theme switching.",
      category: "UI & Architecture",
      year: "2026",
      stars: "1,840",
      stack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS"],
      role: "Creator",
      githubUrl: "https://github.com/dilshandevxx/dilshan-personal-portfolio",
      demoUrl: "https://heydilshan.me",
      articleUrl: "/blog/zero-dependency-web-design",
      architectureHighlights: [
        "Synchronous anti-flash theme script in document head",
        "Zero runtime CSS-in-JS overhead using vanilla CSS variables",
        "Accessible keyboard-trapped mobile drawer with ESC key bindings"
      ],
      challenges: [
        "Ensuring readable WCAG AA contrast across 4 base themes and 6 accent colors",
        "Synchronizing hash-based section scroll with deep-link navigable sub-routes"
      ],
      outcomes: [
        "100/100 Core Web Vitals Lighthouse score across mobile and desktop",
        "Clean, decoupled architecture with strong TypeScript schema"
      ],
      featured: true,
      status: "Open Source"
    },
    {
      id: "proj-2",
      slug: "khepri-kv",
      title: "KhepriKV",
      subtitle: "Append-only storage engine with write-ahead logging and compaction",
      description: "Log-structured merge-tree (LSM) key-value engine built to study write amplification, memtable flushing, and SSTable bloom filters.",
      longDescription: "KhepriKV explores the mechanics behind modern storage foundations like RocksDB and Cassandra. Written from first principles to evaluate memory-to-disk throughput trade-offs, cache eviction strategies, and concurrent block compaction without halting incoming writes.",
      category: "Distributed Systems",
      year: "2025",
      stars: "2,135",
      stack: ["Go", "gRPC", "Protobuf", "Prometheus", "Docker"],
      role: "Lead Architect",
      githubUrl: "https://github.com/example/khepri-kv",
      demoUrl: "https://example.com/khepri-kv",
      articleUrl: "/blog/resilience-in-distributed-systems",
      architectureHighlights: [
        "Concurrent SkipList in-memory memtable with atomic pointer swaps during flush",
        "Sparse index SSTable layout with Murmur3 Bloom Filters to prevent unnecessary disk seeks",
        "Two-phase concurrent tiered compaction pipeline keeping tail latency p99 under 12ms"
      ],
      challenges: [
        "Managing file descriptor exhaustion during rapid SSTable file generation under high concurrency",
        "Preventing read latency spikes while background compaction merged multi-gigabyte SSTables"
      ],
      outcomes: [
        "Sustained 48,000 IOPS write throughput on commodity SSD benchmarks",
        "Documented comprehensive architectural post-mortem and benchmarking methodology"
      ],
      featured: true,
      status: "Open Source"
    },
    {
      id: "proj-3",
      slug: "chronicle-graph",
      title: "Chronicle",
      subtitle: "Bi-directional linked note engine with CRDT offline synchronisation",
      description: "Local-first note-taking application designed for long-term knowledge retention with bi-directional references and peer-to-peer syncing.",
      longDescription: "Built around the philosophy of data sovereignty: personal writing should never reside in an opaque proprietary cloud. Chronicle stores everything as plain Markdown files on your local filesystem while maintaining an in-memory SQLite index and Yjs CRDT mesh for real-time multi-device sync.",
      category: "UI & Architecture",
      year: "2025",
      stars: "3,920",
      stack: ["TypeScript", "Next.js", "Tauri", "SQLite", "Yjs CRDT"],
      role: "Full-Stack Engineer",
      githubUrl: "https://github.com/example/chronicle-graph",
      demoUrl: "https://example.com/chronicle",
      articleUrl: "/blog/lost-art-of-readable-code",
      architectureHighlights: [
        "Zero-latency optimistic UI updates backed by local SQLite WebAssembly and File System Access API",
        "State synchronization via Yjs binary delta messages over encrypted WebRTC data channels",
        "Instant bi-directional link graph parsing using tree-sitter markdown AST"
      ],
      challenges: [
        "Handling schema migrations on isolated offline clients upon reconnection",
        "Balancing AST parsing performance with fluid 60fps typing responsiveness in documents over 20,000 words"
      ],
      outcomes: [
        "Cold startup time under 180ms across macOS, Linux, and Windows",
        "Adopted by several technical writing groups as their primary knowledge repository"
      ],
      featured: true,
      status: "Production"
    },
    {
      id: "proj-4",
      slug: "sentinel-telemetry",
      title: "Sentinel",
      subtitle: "Sub-millisecond API proxy with adaptive rate-limiting and anomaly detection",
      description: "High-performance reverse-proxy sidecar that inspects incoming HTTP/gRPC traffic, calculates sliding token bucket budgets, and streams spans.",
      longDescription: "Engineered for microservice meshes where heavyweight API gateways introduce excessive hop latency. Sentinel deploys as a minimal single-binary sidecar consuming less than 18MB of RAM while handling 30k req/s per CPU core.",
      category: "Developer Tooling",
      year: "2024",
      stars: "845",
      stack: ["Rust", "Tokio", "Hyper", "OpenTelemetry", "eBPF"],
      role: "Systems Developer",
      githubUrl: "https://github.com/example/sentinel-probe",
      demoUrl: undefined,
      articleUrl: "/blog/resilience-in-distributed-systems",
      architectureHighlights: [
        "Asynchronous non-blocking I/O loop built atop Tokio and Hyper with zero-copy buffer transfers",
        "Lock-free atomic token bucket rate limiting using cache-line aligned atomic counters",
        "Integrated OTLP gRPC telemetry exporter with batching and backpressure throttling"
      ],
      challenges: [
        "Eliminating CPU cache-line bouncing across multi-socket NUMA processor cores",
        "Ensuring graceful connection draining during rolling container redeployments"
      ],
      outcomes: [
        "Added less than 0.35ms p99 latency overhead across 50,000 synthetic benchmark transactions",
        "Reduced observability payload memory footprint by 64% compared to standard envoy configurations"
      ],
      featured: true,
      status: "Open Source"
    },
    {
      id: "proj-5",
      slug: "verbum-syntax",
      title: "Verbum",
      subtitle: "Static site generator optimized for typographic fidelity and footnotes",
      description: "An intentional static site generator designed for digital essays, technical papers, and long-form literature with mathematical typesetting.",
      longDescription: "Frustrated by cluttered documentation frameworks, Verbum was designed from an editorial standpoint: typography first, zero JavaScript required for reader rendering, and accessible footnote hover cards.",
      category: "UI & Architecture",
      year: "2024",
      stars: "1,260",
      stack: ["TypeScript", "Node.js", "Unified/Remark", "KaTeX"],
      role: "Creator",
      githubUrl: "https://github.com/example/verbum-engine",
      demoUrl: "https://example.com/verbum",
      articleUrl: "/blog/zero-dependency-web-design",
      architectureHighlights: [
        "Custom unified/remark AST pipeline transforming Edward Tufte-style sidenotes and margin figures",
        "Syntax highlighting at compile time generating zero-runtime-cost semantic HTML",
        "Deterministic sub-second build times for sites containing hundreds of dense markdown articles"
      ],
      challenges: [
        "Formatting responsive margin notes that gracefully collapse into expandable inline drawers on mobile screens",
        "Optimizing font subsetting to keep total initial asset weight under 50KB"
      ],
      outcomes: [
        "100/100 Lighthouse performance, accessibility, best practices, and SEO scores",
        "Powers multiple academic and independent research journals"
      ],
      featured: false,
      status: "Production"
    },
    {
      id: "proj-6",
      slug: "chip8-emulator",
      title: "Chip8-RS",
      subtitle: "Retro 8-bit virtual machine emulator and instruction decoder in Rust",
      description: "Cross-platform CHIP-8 virtual machine emulator with cycle-accurate timers, keypad input mapping, and 64x32 monochrome display.",
      longDescription: "An exploration into systems emulation, opcode dispatch tables, memory-mapped I/O, and audio buzzer synthesis. Runs standard retro ROMs at accurate 60Hz tick rates.",
      category: "Developer Tooling",
      year: "2023",
      stars: "510",
      stack: ["Rust", "SDL2", "WebAssembly", "WebAudio"],
      role: "Developer",
      githubUrl: "https://github.com/example/chip8-rs",
      demoUrl: "https://example.com/chip8",
      articleUrl: undefined,
      architectureHighlights: [
        "Zero-allocation opcode decoder pattern matching over 35 distinct CHIP-8 instructions",
        "WASM compilation target allowing in-browser execution with WebAudio sound generation",
        "Strict timer synchronization decoupled from host system frame rate"
      ],
      challenges: [
        "Preventing audio click artifacts when generating square-wave beep audio across browsers",
        "Handling shift opcode quirks across original COSMAC VIP and modern SCHIP implementations"
      ],
      outcomes: [
        "Compatible with 100% of standard test suites and vintage ROMs",
        "Featured in Rust systems programming showcases"
      ],
      featured: false,
      status: "Open Source"
    }
  ],

  blogPosts: [
    {
      id: "post-1",
      slug: "resilience-in-distributed-systems",
      title: "Designing for Resilience: The Architecture of Failure",
      subtitle: "Why distributed systems don't fail gracefully by accident, and how to embrace entropy.",
      publishedAt: "2026-03-12",
      readingTime: "7 min read",
      tags: ["Distributed Systems", "Architecture", "Reliability", "Go"],
      summary: "In distributed computing, partitions are not anomalies; they are the baseline operational condition. Exploring bounded queues, circuit breakers, jittered backoff, and idempotent consumers.",
      content: `### The Inevitability of Chaos

Every distributed system is an active state machine racing against physical unpredictability. Network cables get severed, cloud VM hypervisors pause garbage-collected heaps, and storage volumes experience IOPS throttling at the precise moment traffic peaks.

If your architecture relies on the premise that remote procedure calls (RPCs) will succeed within 200 milliseconds under load, your system is already broken; you simply haven't observed it under stress yet.

\`\`\`go
// Idiomatic jittered exponential backoff in Go
func RetryWithJitter(ctx context.Context, maxAttempts int, baseDelay time.Duration, op func() error) error {
    for attempt := 0; attempt < maxAttempts; attempt++ {
        err := op()
        if err == nil {
            return nil
        }
        
        // Full jitter calculation: sleep = rand(0, base * 2^attempt)
        backoff := float64(baseDelay) * math.Pow(2, float64(attempt))
        jitter := time.Duration(rand.Float64() * backoff)
        
        select {
        case <-time.After(jitter):
        case <-ctx.Done():
            return ctx.Err()
        }
    }
    return ErrMaxRetriesExceeded
}
\`\`\`

### 1. Bounded Queues and Deadlocks
Unbounded queues are an illusion of infinite memory. When consumers stall, unbounded buffers balloon until the process dies from an Out-of-Memory (OOM) kernel signal. Always set strict high-water marks and implement proactive drop policies (tail-drop or head-drop) before memory saturates.

### 2. Idempotency Keys as First-Class Citizens
Network retries without idempotency guarantees result in double-charges, duplicate ledger rows, and corrupted inventory state. Every mutating operation must accept a client-generated UUID idempotency token stored in an atomic atomic lock table with a sensible TTL.

### Conclusion
Resilience is not achieved by attempting to eliminate failure, but by constraining the blast radius when components inevitably misbehave. Keep your failure boundaries small, your timeouts short, and your retries jittered.`
    },
    {
      id: "post-2",
      slug: "lost-art-of-readable-code",
      title: "The Lost Art of Readable Code",
      subtitle: "Writing software as prose for future engineers rather than puzzles for compilers.",
      publishedAt: "2026-01-28",
      readingTime: "5 min read",
      tags: ["Software Engineering", "Craftsmanship", "TypeScript", "Refactoring"],
      summary: "Compilers are indifferent to cleverness; human maintainers are deeply harmed by it. Reflections on naming conventions, flat control flow, and eliminating unnecessary abstractions.",
      content: `### Writing for the Reader in 2029

When you push code to production, you are not communicating with silicon; the parser transforms your instructions into machine bytecode regardless of whether you formatted them nicely. Your actual audience is the engineer on call at 3:14 AM three years from now trying to figure out why an invoice calculated tax backwards.

> "Programs must be written for the people who read them, and only incidentally for the machines that execute them." — Harold Abelson, Structure and Interpretation of Computer Programs

### The Return Early Principle
Deeply nested if-else ladders exhaust human cognitive working memory. By checking preconditions and returning early, the mental stack is instantly freed to focus on the happy path.

\`\`\`typescript
// Anti-pattern: Deeply nested pyramid
function processSubscription(user: User, plan: Plan): Result {
  if (user.isActive) {
    if (plan.isAvailable) {
      if (user.hasValidPaymentMethod) {
        return chargeAndActivate(user, plan);
      } else {
        return Result.fail("Invalid payment");
      }
    } else {
      return Result.fail("Plan unavailable");
    }
  } else {
    return Result.fail("User suspended");
  }
}

// Recommended: Linear guard clauses
function processSubscription(user: User, plan: Plan): Result {
  if (!user.isActive) return Result.fail("User suspended");
  if (!plan.isAvailable) return Result.fail("Plan unavailable");
  if (!user.hasValidPaymentMethod) return Result.fail("Invalid payment");

  return chargeAndActivate(user, plan);
}
\`\`\`

### Resist Premature DRY
Duplication is far cheaper than the wrong abstraction. When two components share four lines of similar logic, wait until you observe three distinct use cases before building a generic abstraction.`
    },
    {
      id: "post-3",
      slug: "zero-dependency-web-design",
      title: "Zero-Dependency Editorial Interfaces",
      subtitle: "Why vanilla CSS custom properties and semantic HTML outlast UI library churn.",
      publishedAt: "2025-11-14",
      readingTime: "6 min read",
      tags: ["CSS", "Web Design", "Accessibility", "Performance"],
      summary: "Modern CSS provides native tokens, cascade layers, subgrid, and fluid typography. Exploring how an editorial visual system can operate without hundred-megabyte component packages.",
      content: `### The Longevity of Web Standards

Ten years ago, web developers reached for Bootstrap or Foundation for basic grid layouts. Five years ago, CSS-in-JS runtimes injected dynamic stylesheet tags on every render, adding megabytes of JavaScript bundle tax to simple text pages.

Today, standard CSS has matured into a remarkably sophisticated styling language. Native CSS Custom Properties (\`var(--theme-token)\`), container queries, \`color-mix()\`, and \`clamp()\` allow us to build responsive, themeable, accessible interfaces with zero client-side styling runtime.

### Typographic Rhythm
A true editorial page respects the classical typographic scale. By combining fluid font sizing with relative line heights, text breathes naturally across ultra-wide monitors and compact handheld screens alike:

\`\`\`css
:root {
  --font-editorial: 'Newsreader', Georgia, serif;
  --font-interface: 'Inter', -apple-system, sans-serif;
  
  /* Fluid typographic scale */
  --text-display: clamp(2.25rem, 1.8rem + 2vw, 3.75rem);
  --text-heading: clamp(1.5rem, 1.3rem + 1vw, 2.25rem);
  --text-body: 1.0625rem;
  --line-height-prose: 1.72;
}

article {
  font-family: var(--font-editorial);
  font-size: var(--text-body);
  line-height: var(--line-height-prose);
  max-width: 68ch; /* Optimal human reading line length */
}
\`\`\`

### Accessibility as Baseline Respect
Understated design is not an excuse to sacrifice contrast. By systematically pairing light and dark theme tokens with calibrated contrast ratios (minimum 4.5:1 for body copy), we ensure our thoughts remain readable for everyone.`
    },
    {
      id: "post-4",
      slug: "enabling-apache-echarts-in-react",
      title: "Enabling Apache ECharts in React for High-Density Telemetry",
      subtitle: "Integrating and optimizing high-performance ECharts canvases within React 19 applications.",
      publishedAt: "2025-03-31",
      readingTime: "6 min read",
      tags: ["React", "TypeScript", "Data Visualization", "JavaScript"],
      summary: "A comprehensive guide on integrating and optimizing high-performance ECharts canvases within React 19 applications.",
      content: `### High-Density Telemetry in the Browser

Apache ECharts is one of the most powerful charting libraries for displaying high-density visual telemetry. This guide walks through setting up custom canvas instances, managing responsive resize observers, and ensuring smooth 60fps renders with React component wrappers.

\`\`\`tsx
import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

export function HighDensityChart({ data }: { data: number[][] }) {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    const chart = echarts.init(chartRef.current);

    chart.setOption({
      animation: false,
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'time' },
      yAxis: { type: 'value' },
      series: [{
        type: 'line',
        showSymbol: false,
        data,
      }]
    });

    const observer = new ResizeObserver(() => chart.resize());
    observer.observe(chartRef.current);

    return () => {
      observer.disconnect();
      chart.dispose();
    };
  }, [data]);

  return <div ref={chartRef} className="w-full h-80" />;
}
\`\`\`

### 1. Canvas vs SVG Renderers
When rendering more than 10,000 data points, SVG elements overwhelm the browser DOM tree. Switching to ECharts' Canvas renderer eliminates DOM bloat and allows fluid zooming and pan interactions.

### 2. Debouncing Resize Observers
Window resize and layout shifts trigger layout thrashing if unthrottled. Wrapping chart.resize() in requestAnimationFrame keeps redraw operations synchronized with the browser's refresh rate.`
    },
    {
      id: "post-5",
      slug: "production-rag-architectures-and-reranking",
      title: "Production RAG Architectures: Hybrid Retrieval and Cross-Encoder Reranking",
      subtitle: "Moving beyond naive vector cosine similarity by combining dense embeddings with BM25 keyword matching and cross-encoder rerankers.",
      publishedAt: "2025-03-15",
      readingTime: "8 min read",
      tags: ["AI/ML", "RAG", "Python", "Vector Search"],
      summary: "When deploying Retrieval-Augmented Generation at scale, hybrid search using Reciprocal Rank Fusion (RRF) and second-stage cross-encoders drastically reduces hallucinations and improves recall.",
      content: `### Why Naive Vector Search Fails in Production

Pure dense embedding retrieval suffers from catastrophic blind spots when queries contain acronyms, SKU identifiers, or exact code symbols. High-dimensional vector cosine similarity measures semantic proximity, not lexical precision.

\`\`\`python
# Reciprocal Rank Fusion (RRF) for combining dense & sparse scores
def reciprocal_rank_fusion(dense_ranks, sparse_ranks, k=60):
    rrf_scores = {}
    for rank, doc_id in enumerate(dense_ranks):
        rrf_scores[doc_id] = rrf_scores.get(doc_id, 0.0) + 1.0 / (k + rank + 1)
    for rank, doc_id in enumerate(sparse_ranks):
        rrf_scores[doc_id] = rrf_scores.get(doc_id, 0.0) + 1.0 / (k + rank + 1)
    
    return sorted(rrf_scores.items(), key=lambda x: x[1], reverse=True)
\`\`\`

### 1. Dense + BM25 Hybrid Retrieval
By indexing documents in both a dense vector store (e.g., Qdrant or Milvus) and an inverted BM25 index (e.g., Elasticsearch or Tantivy), we capture both conceptual nuance and exact keyword matches.

### 2. Second-Stage Cross-Encoder Reranking
While bi-encoders generate separate embeddings for query and document, cross-encoders pass the concatenated pair into multi-head attention. Reranking top-50 hybrid candidates down to top-5 delivers dramatic improvements in downstream generation accuracy.`
    },
    {
      id: "post-6",
      slug: "year-in-review-2024",
      title: "Year in Review: 2024",
      subtitle: "Reflections on shipping machine learning systems, deep diving into Kubernetes GitOps, and building open-source developer tooling.",
      publishedAt: "2025-01-04",
      readingTime: "5 min read",
      tags: ["Reflections", "Open Source", "Architecture"],
      summary: "A look back at 2024: migrating infrastructure to declarative GitOps with ArgoCD, experimenting with open-source LLMs, and publishing notes across modern full-stack development.",
      content: `### 2024 Retrospective

2024 was defined by a deliberate transition from sprawling cloud monoliths toward resilient, deterministic infrastructure and local-first software.

> "The software engineer's true craft is not how much code they write, but how much unnecessary complexity they can safely prevent."

### Key Milestones
- **Declarative GitOps:** Migrated our production Kubernetes microservices cluster to pure ArgoCD sync loops, reducing deployment anomalies to near zero.
- **Inference Optimization:** Experimented with vLLM, continuous batching, and AWQ quantization to serve open-weights models with sub-second time-to-first-token.
- **Open-Source Notes:** Published over 20 architectural guides and launched this digital garden space.`
    },
    {
      id: "post-7",
      slug: "zero-downtime-kubernetes-gitops",
      title: "Zero-Downtime Deployments with Kubernetes and ArgoCD GitOps",
      subtitle: "Implementing automated blue-green and canary releases with robust readiness probes and pre-stop lifecycle hooks.",
      publishedAt: "2024-11-18",
      readingTime: "7 min read",
      tags: ["DevOps", "Kubernetes", "Docker", "GitOps"],
      summary: "Achieving true zero-downtime in microservices requires treating Git as the single source of truth. We look at rolling update configurations, health check policies, and ingress routing.",
      content: `### The Myth of Instant Pod Termination

When Kubernetes schedules a replacement Pod during a rolling deployment, traffic will be routed to terminating containers unless lifecycle hooks and readiness thresholds are calibrated with mechanical precision.

\`\`\`yaml
# Zero-downtime container lifecycle configuration
lifecycle:
  preStop:
    exec:
      command: ["/bin/sh", "-c", "sleep 15"]
readinessProbe:
  httpGet:
    path: /healthz
    port: 8080
  initialDelaySeconds: 5
  periodSeconds: 3
\`\`\`

### 1. The PreStop Grace Period
A preStop sleep hook allows kube-proxy and ingress load balancers sufficient time to deregister the pod IP from active iptables endpoints before the application process receives SIGTERM.

### 2. Declarative Rollouts with Argo Rollouts
Canary deployments with progressive traffic shifting (5% -> 20% -> 50% -> 100%) paired with Prometheus error-rate analysis ensure faulty releases are rolled back autonomously before reaching critical thresholds.`
    },
    {
      id: "post-8",
      slug: "react-19-server-components-mental-model",
      title: "The Next.js App Router & React 19 Server Components Mental Model",
      subtitle: "How React Server Components, Suspense boundaries, and Client Component leaves coordinate to eliminate client bundle size.",
      publishedAt: "2024-09-22",
      readingTime: "6 min read",
      tags: ["React", "Next.js", "Web Architecture"],
      summary: "Server Components represent a fundamental shift in web architecture. Here is how to think about data fetching at the component level without sending unnecessary JavaScript to the browser.",
      content: `### Server Components Are Not SSR

Server-Side Rendering (SSR) sends HTML to the client which then executes client-side hydration for every single node. React Server Components (RSC) execute exclusively on the server, streaming serialized UI trees directly into the DOM without client JavaScript runtime overhead.

\`\`\`tsx
// Pure Server Component: Zero client bundle footprint
import db from '@/lib/db';

export async function ProjectOverview({ id }: { id: string }) {
  const project = await db.project.findUnique({ where: { id } });
  
  return (
    <div className="project-card">
      <h2>{project.title}</h2>
      <p>{project.description}</p>
    </div>
  );
}
\`\`\`

### 1. Pushing 'use client' to the Leaves
Keep stateful interactive hooks (like useState, useEffect, and event handlers) in compact leaf components. The surrounding layout, data layer, and markdown renderers remain pure server code.

### 2. Granular Suspense Streaming
By wrapping slow asynchronous operations in React Suspense, the browser renders the instant shell immediately, streaming slower database queries into place as they resolve.`
    },
    {
      id: "post-9",
      slug: "quantizing-open-weights-llms-with-vllm",
      title: "Serving Quantized LLMs in Production with vLLM & PagedAttention",
      subtitle: "Maximizing GPU memory throughput and slashing inference latency using AWQ quantization and continuous batching.",
      publishedAt: "2024-06-14",
      readingTime: "8 min read",
      tags: ["AI/ML", "vLLM", "Python", "GPU Inference"],
      summary: "PagedAttention revolutionized transformer memory management. Benchmarking AWQ vs GPTQ models and building a lightweight API endpoint using FastAPI and vLLM.",
      content: `### Eliminating GPU Memory Fragmentation

Traditional autoregressive generation pre-allocates continuous GPU VRAM buffers for Key-Value (KV) cache. Under dynamic sequence lengths, up to 70% of GPU memory is wasted on fragmentation and reserved headroom.

\`\`\`python
# High-throughput vLLM engine initialization
from vllm import LLM, SamplingParams

sampling_params = SamplingParams(temperature=0.7, top_p=0.9, max_tokens=512)
llm = LLM(
    model="meta-llama/Llama-3-8B-Instruct",
    quantization="awq",
    gpu_memory_utilization=0.92,
    max_model_len=4096
)

outputs = llm.generate(["Explain Paxos consensus simply:"], sampling_params)
for output in outputs:
    print(output.outputs[0].text)
\`\`\`

### 1. PagedAttention
Inspired by OS virtual memory paging, PagedAttention partitions the KV cache into non-contiguous physical memory blocks. This allows concurrent requests to share memory dynamically and increases server throughput by 2x to 4x.

### 2. AWQ vs GPTQ Quantization
Activation-aware Weight Quantization (AWQ) protects salient weight channels that correlate with large activation outliers, preserving perplexity metrics while halving VRAM requirements.`
    },
    {
      id: "post-10",
      slug: "building-realtime-collaborative-apps-with-websockets",
      title: "Building Real-Time Multi-User Apps with WebSockets & Redis Pub/Sub",
      subtitle: "Scaling bi-directional WebSocket connections horizontally across distributed Node.js clusters using Redis adapters.",
      publishedAt: "2024-02-28",
      readingTime: "7 min read",
      tags: ["Distributed Systems", "WebSockets", "Node.js", "Redis"],
      summary: "Handling thousands of concurrent stateful WebSocket connections requires an event distribution backbone. Room broadcasting, heartbeats, and graceful reconnections.",
      content: `### Horizontally Scaling Stateful Sockets

A single Node.js instance can maintain tens of thousands of open TCP socket connections, but broadcasting an event to a user connected to a different container requires a distributed message fabric.

\`\`\`typescript
import { createServer } from 'http';
import { Server } from 'socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import { createClient } from 'redis';

const pubClient = createClient({ url: process.env.REDIS_URL });
const subClient = pubClient.duplicate();

await Promise.all([pubClient.connect(), subClient.connect()]);

const io = new Server(server, {
  adapter: createAdapter(pubClient, subClient)
});

io.on('connection', (socket) => {
  socket.on('document:edit', ({ docId, delta }) => {
    socket.to(docId).emit('document:update', delta);
  });
});
\`\`\`

### 1. Heartbeats and Dead Connection Cleanup
Stale TCP connections remain open indefinitely when mobile devices switch cellular towers or enter sleep mode. Aggressive ping-pong intervals detect dropped sockets within seconds.

### 2. Conflict Resolution with CRDTs
When multiple users edit shared canvases concurrently, last-write-wins creates data loss. Integrating Conflict-free Replicated Data Types (CRDTs) like Yjs guarantees eventual consistency across all clients.`
    },
    {
      id: "post-11",
      slug: "setting-up-a-hardened-linux-vps",
      title: "Setting Up and Hardening a Linux VPS for Production",
      subtitle: "Essential security checklist: SSH keys, UFW firewalls, fail2ban, automatic updates, and non-root user privileges.",
      publishedAt: "2023-10-11",
      readingTime: "6 min read",
      tags: ["Linux", "Security", "DevOps"],
      summary: "Before deploying Docker containers to a remote server, baseline OS hardening is vital. Step-by-step walkthrough for securing Ubuntu/Debian instances.",
      content: `### The Zero-Trust Server Baseline

Within 120 seconds of launching a public IPv4 cloud VPS, automated botnets begin probing port 22 with dictionary attacks. Hardening the operating system is the first non-negotiable step of any deployment.

\`\`\`bash
# Essential security baseline for Ubuntu/Debian
# 1. Update system repositories
sudo apt update && sudo apt upgrade -y

# 2. Configure Uncomplicated Firewall (UFW)
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 22/tcp comment 'SSH'
sudo ufw allow 80/tcp comment 'HTTP'
sudo ufw allow 443/tcp comment 'HTTPS'
sudo ufw enable

# 3. Disable password authentication in SSH
sudo sed -i -e 's/#PasswordAuthentication yes/PasswordAuthentication no/g' /etc/ssh/sshd_config
sudo systemctl restart ssh
\`\`\`

### 1. Fail2Ban Brute-Force Shielding
Fail2ban scans system authentication logs and dynamically inserts iptables drop rules for IP addresses exhibiting suspicious authentication failures.

### 2. Unattended Security Upgrades
Enabling automated security kernel patches ensures known CVE vulnerabilities are remediated without manual operator intervention.`
    },
    {
      id: "post-12",
      slug: "complete-guide-to-full-stack-typescript",
      title: "A Complete Guide to End-to-End Type Safety in TypeScript",
      subtitle: "Sharing types between frontend and backend with Zod validation, Prisma schemas, and typed API clients.",
      publishedAt: "2023-05-19",
      readingTime: "8 min read",
      tags: ["TypeScript", "Full-Stack", "Architecture"],
      summary: "Eliminating runtime data mismatches by enforcing contract validation at the boundaries of your application with Zod, Prisma, and type inference.",
      content: `### The Cost of Boundary Blindness

TypeScript's compiler checks types at build time, but external data sources—HTTP request payloads, query parameters, and database results—arrive as untyped JSON at runtime.

\`\`\`typescript
import { z } from 'zod';

// Shared schema: Single source of truth for runtime & static types
export const UserRegistrationSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  fullName: z.string().min(2),
});

export type UserRegistrationDTO = z.infer<typeof UserRegistrationSchema>;
\`\`\`

### 1. Schema-Driven Type Inference
Instead of defining TypeScript interfaces and then manually writing runtime validation checks, define Zod schemas first and infer static TypeScript types with z.infer<T>.

### 2. Boundary Verification
Validate inputs at the edge of your HTTP handlers. Once data passes boundary parsing, the inner domain services can rely on complete, verified type safety.`
    }
  ],

  experience: [
    {
      period: "2024 — Present",
      role: "Senior Systems Engineer",
      company: "Distributed Infrastructure & Cloud Platforms",
      location: "Colombo / Remote",
      description: "Architecting high-throughput data pipelines, optimizing latency-sensitive Go microservices, and leading design-system standardisation across web clients.",
      technologies: ["Go", "TypeScript", "Next.js", "Docker", "PostgreSQL", "Kafka"]
    },
    {
      period: "2022 — 2024",
      role: "Software Engineer",
      company: "Modern Web & Enterprise Solutions",
      location: "Colombo, Sri Lanka",
      description: "Engineered scalable React/Next.js frontend applications, created comprehensive component design systems, and migrated legacy monolithic endpoints to modern microservices.",
      technologies: ["React", "TypeScript", "Node.js", "GraphQL", "Tailwind CSS", "Redis"]
    },
    {
      period: "2020 — 2022",
      role: "Associate Software Engineer",
      company: "Technology Consultancy & Research Lab",
      location: "Colombo, Sri Lanka",
      description: "Collaborated on customer-facing web applications, wrote rigorous automated test suites, and contributed to open-source developer tooling.",
      technologies: ["JavaScript", "Python", "React", "REST APIs", "Jest", "Git"]
    }
  ],

  education: [
    {
      degree: "B.Sc. (Hons) in Computer Science & Software Engineering",
      institution: "Faculty of Computing & Information Technology",
      period: "2018 — 2022",
      honors: "First Class Honors / Distinction",
      focus: [
        "Distributed Computing & Algorithms",
        "Operating Systems & Compiler Design",
        "Database Architecture & Indexing",
        "Human-Computer Interaction (HCI)"
      ]
    }
  ],

  values: [
    {
      title: "Clarity Over Cleverness",
      quote: "Simple is better than complex. Flat is better than nested.",
      explanation: "Software that is easily understood by any teammate can be safely refactored, debugged, and maintained for a decade."
    },
    {
      title: "Data Sovereignty & Privacy",
      quote: "Users should own their thoughts in open, readable file formats.",
      explanation: "Prefer open standards like Markdown, SQLite, and JSON over proprietary vendor lock-in."
    },
    {
      title: "Calm, Intentional Craft",
      quote: "Quality is not an accident; it is the deliberate choice of restraint.",
      explanation: "Reject the modern temptation of flashy, attention-seeking web gimmicks in favor of durable, fast, accessible interfaces."
    },
    {
      title: "Lifelong Scholarly Curiosity",
      quote: "Learn the fundamentals; frameworks come and go.",
      explanation: "Operating system primitives, networking stacks, and data structure fundamentals outlive any weekly JavaScript framework."
    }
  ],

  skills: [
    {
      title: "Software Engineering & Architecture",
      description: "Core architectural disciplines, design paradigms, and sound structural methodology.",
      items: [
        "Distributed Systems Design",
        "Event-Driven Architecture",
        "REST & gRPC API Design",
        "Microservices & Modular Monoliths",
        "Concurrency & Async I/O",
        "Domain-Driven Design (DDD)",
        "Database Schema Modeling"
      ]
    },
    {
      title: "Programming Languages",
      description: "Languages used for production services, systems programming, and client applications.",
      items: [
        "TypeScript",
        "JavaScript (ESNext)",
        "Go (Golang)",
        "Rust (Systems / Tooling)",
        "Python (Data & Scripting)",
        "SQL (PostgreSQL / SQLite)"
      ]
    },
    {
      title: "Web & UI Architecture",
      description: "Building fast, accessible, responsive interfaces without framework bloat.",
      items: [
        "Next.js (App Router)",
        "React 19 & Server Components",
        "Tailwind CSS & CSS Tokens",
        "Semantic HTML5 & WAI-ARIA",
        "Design Systems & Component Libraries",
        "State Management & CRDTs",
        "Performance Optimization (Core Web Vitals)"
      ]
    },
    {
      title: "Cloud, Infrastructure & DevOps",
      description: "Deploying resilient services with automated verification and observability.",
      items: [
        "Docker & Containerization",
        "Linux Server Administration",
        "CI/CD Pipelines (GitHub Actions)",
        "OpenTelemetry & Prometheus",
        "AWS (ECS, S3, RDS, CloudFront)",
        "Vercel & Edge Functions",
        "Nginx & Reverse Proxies"
      ]
    },
    {
      title: "Data & Storage Systems",
      description: "Persisting, querying, and caching data across relational and log-structured engines.",
      items: [
        "PostgreSQL (Relational)",
        "SQLite (Local-first & Embedded)",
        "Redis (In-memory Caching & PubSub)",
        "Kafka (Event Streaming)",
        "Prisma ORM & Raw SQL",
        "LSM Trees & Key-Value Engines"
      ]
    },
    {
      title: "Engineering Tools & Workflows",
      description: "Day-to-day tools for disciplined version control and collaboration.",
      items: [
        "Git & Advanced Rebasing",
        "Neovim & VS Code",
        "Postman & Insomnia",
        "Figma (UI Specs & Wireframing)",
        "Jest, Vitest & Playwright",
        "Linux Shell / Bash / Zsh"
      ]
    }
  ],

  books: [
    {
      title: "Designing Data-Intensive Applications",
      author: "Martin Kleppmann",
      category: "Engineering & Systems",
      note: "The definitive guide to distributed data reliability, replication, partitioning, and consistency models.",
      status: "Finished"
    },
    {
      title: "Structure and Interpretation of Computer Programs (SICP)",
      author: "Harold Abelson & Gerald Jay Sussman",
      category: "Engineering & Systems",
      note: "A masterclass in computational abstractions, metalinguistic abstraction, and disciplined thought.",
      status: "Re-reading"
    },
    {
      title: "Meditations",
      author: "Marcus Aurelius",
      category: "Philosophy & Thought",
      note: "Timeless stoic reflections on focus, equanimity under pressure, and personal duty.",
      status: "Finished"
    },
    {
      title: "Gödel, Escher, Bach: An Eternal Golden Braid",
      author: "Douglas Hofstadter",
      category: "Science",
      note: "A dazzling exploration of self-reference, formal systems, music, and the emergence of consciousness.",
      status: "Currently Reading"
    },
    {
      title: "The Pragmatic Programmer",
      author: "David Thomas & Andrew Hunt",
      category: "Engineering & Systems",
      note: "Enduring wisdom on treating software engineering as a continuous personal apprenticeship.",
      status: "Finished"
    },
    {
      title: "Essays of Michel de Montaigne",
      author: "Michel de Montaigne",
      category: "Literature & Essays",
      note: "Pioneering the personal essay form with candid self-examination, humility, and warmth.",
      status: "Currently Reading"
    }
  ],

  hobbies: [
    {
      category: "Acoustic Fingerstyle",
      title: "Acoustic Guitar & Music Theory",
      description: "Practicing fingerstyle guitar arrangements (DADGAD and standard tunings) and exploring modal chord progressions.",
      details: ["Taylor 214ce Grand Auditorium", "Favorite composers: Tommy Emmanuel, Pierre Bensusan"]
    },
    {
      category: "Manual Coffee",
      title: "Specialty Coffee Brewing",
      description: "The daily mindful ritual of single-origin pour-overs, calibrated grind size, water chemistry, and extraction curves.",
      details: ["Hario V60 ceramic dripper", "Comandante C40 hand grinder", "Light roast washed Ethiopian Yirgacheffe"]
    },
    {
      category: "Print & Typography",
      title: "Book Arts & Classical Typography",
      description: "Collecting beautifully typeset hardcovers from small presses (Everyman's Library, Folio Society) and studying page margins.",
      details: ["Golden canon of page proportions", "Typeface histories: Caslon, Baskerville, Bodoni"]
    },
    {
      category: "Nature & Walking",
      title: "Urban Flânerie & Hiking",
      description: "Unplugged long walks to reflect on architectural problems, observe natural geometry, and clear the mental cache.",
      details: ["Notebook & fountain pen carry", "Zero screen time walking sessions"]
    }
  ]
};
