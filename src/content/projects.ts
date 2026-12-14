/**
 * Project content. Architecture, flows and facts were read from each public
 * repository (README, source tree and key modules) — nothing here is aspirational.
 *
 * Demo status was verified in a browser on 2026-12-14:
 *  - AI Automation Platform: preview URL redirects to Vercel login (protected) → not linked.
 *  - Commerce Order Console: UI loads, but the bundle calls a local API → "API offline".
 *  - QuickBite: storefront loads, but the bundle calls localhost:4000 → "API offline".
 *  - Amazon analyzer: public Streamlit app that sleeps when idle and wakes on request.
 *  - AgSpace: no hosted demo.
 */

export type NodeKind = "client" | "service" | "store" | "queue" | "external";
export type Side = "t" | "r" | "b" | "l";

export type DiagramNode = {
  id: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  label: string;
  sub?: string;
  kind: NodeKind;
};

export type DiagramEdge = {
  from: string;
  to: string;
  fromSide?: Side;
  toSide?: Side;
  label?: string;
  dashed?: boolean;
};

export type Diagram = {
  title: string;
  width: number;
  height: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  groups?: { x: number; y: number; w: number; h: number; label: string }[];
  /** Plain-language execution path; also the accessible text alternative. */
  steps: string[];
};

export type DemoStatus =
  | { kind: "live"; label: string; note: string }
  | { kind: "sleeps"; label: string; note: string }
  | { kind: "ui-only"; label: string; note: string }
  | { kind: "private"; label: string; note: string }
  | { kind: "source"; label: string; note: string };

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  problem?: string;
  decisions?: string[];
  highlights?: string[];
  facts: string[];
  stack: string[];
  github: string;
  demo: { url: string; label: string } | null;
  /** Deployed but access-restricted preview, kept for reference and intentionally not rendered. */
  restrictedPreviewUrl?: string;
  status: DemoStatus;
  diagram?: Diagram;
};

/* Diagram grid: four columns, three rows. */
const C = [20, 215, 410, 605] as const;
const R = [40, 160, 280] as const;

export const caseStudies: Project[] = [
  {
    slug: "ai-automation-platform",
    title: "AI Automation Platform",
    kicker: "Visual workflow orchestration",
    summary:
      "A visual workflow builder backed by a FastAPI execution engine. Workflows are validated node-and-edge graphs, versioned on publish, and executed asynchronously by Celery workers, with every step recorded.",
    problem:
      "Automations that mix HTTP calls, LLM steps and branching logic should be easy to design visually, but they still have to run reliably: with retries, timeouts, cancellation and a full record of what happened.",
    decisions: [
      "Graphs are validated with Pydantic before anything runs, and nodes resolve through a handler registry, so a new node type plugs in without touching the engine.",
      "Execution is off the request path: the API enqueues a run, a Celery worker executes it through Redis, and each node attempt is persisted with input, output, logs, error and duration.",
      "Guard rails live in the engine: per-node timeouts, retries, cancellation checks between steps, and a maximum-step limit that stops cyclic graphs.",
      "Credentials are Fernet-encrypted and scoped to workspaces, behind JWT auth, audit logging and a versioned publish flow; only published versions can be triggered by webhooks or schedules, which Celery beat dispatches every 60 s.",
    ],
    facts: ["8 node types", "5 Docker Compose services", "Alembic migrations", "pytest suite: engine, auth, workflows"],
    stack: ["Next.js", "React Flow", "TypeScript", "FastAPI", "Pydantic", "SQLAlchemy", "PostgreSQL", "Redis", "Celery", "OpenAI", "Docker Compose"],
    github: "https://github.com/viveksharma-13/ai-automation-platform",
    demo: null,
    restrictedPreviewUrl: "https://web-kxv6hlw6l-vivek-sharmas-projects-c608da27.vercel.app",
    status: {
      kind: "private",
      label: "Private preview",
      note: "The deployed preview requires a Vercel login, so it isn't linked. Source and setup are public.",
    },
    diagram: {
      title: "Run lifecycle: from canvas to persisted steps",
      width: 780,
      height: 360,
      nodes: [
        { id: "triggers", x: C[0], y: R[0], label: "Triggers", sub: "webhook · cron", kind: "external" },
        { id: "editor", x: C[0], y: R[1], label: "Workflow editor", sub: "Next.js · React Flow", kind: "client" },
        { id: "api", x: C[1], y: R[1], label: "FastAPI", sub: "JWT · Pydantic", kind: "service" },
        { id: "redis", x: C[2], y: R[0], label: "Redis", sub: "Celery broker", kind: "queue" },
        { id: "worker", x: C[2], y: R[1], label: "Celery worker", sub: "execute_graph()", kind: "service" },
        { id: "registry", x: C[3], y: R[1], label: "Node registry", sub: "HTTP · LLM · branch", kind: "service" },
        { id: "openai", x: C[3], y: R[2], label: "OpenAI", sub: "LLM node", kind: "external" },
        { id: "postgres", x: C[1], y: R[2], label: "PostgreSQL", sub: "runs · steps · audit", kind: "store" },
      ],
      edges: [
        { from: "editor", to: "api", label: "REST" },
        { from: "triggers", to: "api", fromSide: "r", toSide: "t" },
        { from: "api", to: "redis", label: "enqueue" },
        { from: "redis", to: "worker", fromSide: "b", toSide: "t" },
        { from: "worker", to: "registry" },
        { from: "registry", to: "openai", fromSide: "b", toSide: "t" },
        { from: "api", to: "postgres", fromSide: "b", toSide: "t", label: "publish" },
        { from: "worker", to: "postgres", fromSide: "b", toSide: "r", label: "persist steps", dashed: true },
      ],
      steps: [
        "A run starts from the React Flow editor, a webhook, or a cron schedule dispatched by Celery beat.",
        "FastAPI authenticates the request (JWT), validates the graph with Pydantic and records the run in PostgreSQL.",
        "The run is enqueued on Redis; a Celery worker picks it up and walks the graph.",
        "Each node resolves through the handler registry (HTTP, LLM, condition, delay, log), with timeouts, retries and cancellation checks.",
        "Every step's input, output, logs, error and duration is persisted for the run history.",
      ],
    },
  },
  {
    slug: "commerce-order-console",
    title: "Commerce Order Console",
    kicker: "Order management with backend-enforced rules",
    summary:
      "An operations console for store staff covering products, inventory and the full order lifecycle. Every business rule is enforced by the backend, never only by the UI.",
    problem:
      "Order tools fail quietly: two orders race for the last unit, stock goes negative, or an order jumps from placed to shipped. The rules have to hold no matter which client calls the API.",
    decisions: [
      "Order creation runs in a single BEGIN IMMEDIATE transaction: stock is validated and decremented atomically, or nothing is written.",
      "Stock can't go negative. Decrements use a guarded UPDATE … WHERE stock >= ? and abort the transaction if no row matches.",
      "Fulfilment is a strict state machine (placed → packed → shipped). Skipped or backward transitions are rejected by the API.",
      "Cancellation is only allowed from placed or packed and restores stock exactly once. Every error returns a structured { code, message, details } body.",
    ],
    facts: ["10 REST endpoints", "11 pytest tests, isolated temp DBs", "SQLite in WAL mode", "OpenAPI docs at /docs"],
    stack: ["React 19", "TypeScript", "Vite", "React Router", "FastAPI", "Pydantic", "SQLite (WAL)", "pytest"],
    github: "https://github.com/viveksharma-13/Commerce-Order-Console",
    demo: { url: "https://web-six-eta-31.vercel.app", label: "Interface preview" },
    status: {
      kind: "ui-only",
      label: "Interface preview · API offline",
      note: "The deployed frontend loads, but its API isn't publicly hosted yet, so data views show an error.",
    },
    diagram: {
      title: "Order creation: one transaction, guarded stock",
      width: 780,
      height: 480,
      groups: [{ x: C[2] - 14, y: R[0] - 28, w: 150 + (C[3] - C[2]) + 28, h: 60 + (R[1] - R[0]) + 42, label: "BEGIN IMMEDIATE · one transaction" }],
      nodes: [
        { id: "console", x: C[0], y: R[1], label: "Staff console", sub: "React 19 · Vite · TS", kind: "client" },
        { id: "api", x: C[1], y: R[1], label: "FastAPI", sub: "POST /api/orders", kind: "service" },
        { id: "validate", x: C[2], y: R[0], label: "Validate order", sub: "Pydantic · stock", kind: "service" },
        { id: "insert", x: C[3], y: R[0], label: "Insert order", sub: "order + line items", kind: "service" },
        { id: "guard", x: C[3], y: R[1], label: "Decrement stock", sub: "WHERE stock >= ?", kind: "service" },
        { id: "sqlite", x: C[3], y: R[2], label: "SQLite", sub: "commit · WAL mode", kind: "store" },
        { id: "placed", x: C[0], y: 390, h: 46, label: "placed", kind: "client" },
        { id: "packed", x: C[1], y: 390, h: 46, label: "packed", kind: "client" },
        { id: "shipped", x: C[2], y: 390, h: 46, label: "shipped", kind: "client" },
        { id: "cancelled", x: C[3], y: 390, h: 46, label: "cancelled", sub: "restock once", kind: "external" },
      ],
      edges: [
        { from: "console", to: "api", label: "REST" },
        { from: "api", to: "validate", fromSide: "t", toSide: "l", label: "create" },
        { from: "validate", to: "insert" },
        { from: "insert", to: "guard", fromSide: "b", toSide: "t" },
        { from: "guard", to: "sqlite", fromSide: "b", toSide: "t", label: "commit" },
        { from: "api", to: "placed", fromSide: "b", toSide: "t", label: "status" },
        { from: "placed", to: "packed" },
        { from: "packed", to: "shipped" },
        { from: "packed", to: "cancelled", fromSide: "b", toSide: "b", label: "cancel", dashed: true },
      ],
      steps: [
        "Staff build an order in the React console; it posts to FastAPI.",
        "The API opens a BEGIN IMMEDIATE transaction and validates every line item against current stock.",
        "The order and its line items are inserted inside that transaction.",
        "Each item's stock is decremented with a guarded UPDATE … WHERE stock >= ?; if any guard fails, everything rolls back, so a race can't oversell.",
        "Fulfilment moves only placed → packed → shipped; cancelling from placed or packed restores stock exactly once.",
      ],
    },
  },
  {
    slug: "ag-space",
    title: "AgSpace",
    kicker: "Persistent storage for AI agents",
    summary:
      "A file-system-like storage layer for AI agents. Each agent gets an isolated namespace whose paths route to the right backend, with semantic search over its memories.",
    problem:
      "Agents need durable memory that's both familiar to program against and searchable by meaning. Structured notes, logs and large binaries also belong in different stores.",
    decisions: [
      "Path-based routing: /memory, /skills and /log live in PostgreSQL, while /resources binaries go to S3-compatible MinIO, all behind one CombinedStorage interface.",
      "Semantic search runs on pgvector. Embeddings come from a pluggable Embedder interface (OpenAI text-embedding-3-small, with a mock embedder for offline tests).",
      "An async-first Python API (read, write, list, search, copy, move) is exposed over FastAPI under /api/v1/spaces/{agent_id}.",
      "Every agent gets an isolated namespace (agent://name), so many agents share infrastructure without sharing state.",
    ],
    facts: ["4 routed namespaces", "8 HTTP endpoints", "CI: lint + tests on GitHub Actions", "Docker Compose: Postgres + MinIO"],
    stack: ["Python", "FastAPI", "Pydantic", "SQLAlchemy (async)", "PostgreSQL", "pgvector", "MinIO", "OpenAI embeddings", "uv"],
    github: "https://github.com/viveksharma-13/Ag-Space",
    demo: null,
    status: {
      kind: "source",
      label: "Source available",
      note: "A library with an HTTP API. There's no hosted demo; run it locally with Docker Compose.",
    },
    diagram: {
      title: "Write and search path for an agent's space",
      width: 780,
      height: 360,
      nodes: [
        { id: "agent", x: C[0], y: R[1], label: "AI agent", sub: "agent://name", kind: "client" },
        { id: "api", x: C[1], y: R[1], label: "FastAPI", sub: "/api/v1/spaces/{id}", kind: "service" },
        { id: "embedder", x: C[2], y: R[0], label: "Embedder", sub: "OpenAI embeddings", kind: "external" },
        { id: "space", x: C[2], y: R[1], label: "Space", sub: "read · write · search", kind: "service" },
        { id: "combined", x: C[2], y: R[2], label: "CombinedStorage", sub: "route by path prefix", kind: "service" },
        { id: "pg", x: C[3], y: R[1], label: "Postgres + pgvector", sub: "/memory /skills /log", kind: "store" },
        { id: "minio", x: C[3], y: R[2], label: "MinIO · S3", sub: "/resources", kind: "store" },
      ],
      edges: [
        { from: "agent", to: "api", label: "HTTP" },
        { from: "api", to: "space" },
        { from: "space", to: "embedder", fromSide: "t", toSide: "b", label: "embed" },
        { from: "embedder", to: "pg", fromSide: "r", toSide: "t", label: "vectors" },
        { from: "space", to: "combined", fromSide: "b", toSide: "t" },
        { from: "combined", to: "pg", fromSide: "r", toSide: "l", label: "nodes" },
        { from: "combined", to: "minio", label: "blobs", dashed: true },
      ],
      steps: [
        "An agent calls the FastAPI layer for its own namespace: /api/v1/spaces/{agent_id}.",
        "The Space API handles file-system operations: read, write, list, copy, move and search.",
        "Text content is embedded through the pluggable Embedder and stored as vectors in pgvector.",
        "CombinedStorage routes by path: /memory, /skills and /log to PostgreSQL, /resources binaries to MinIO.",
        "Semantic search ranks an agent's memories by vector similarity.",
      ],
    },
  },
];

export const moreProjects: Project[] = [
  {
    slug: "amazon-price-competitor-analysis",
    title: "Amazon Price Competitor Analysis",
    kicker: "LLM pricing intelligence",
    summary:
      "Enter an ASIN and get scraped product data, automatically discovered competitors and an LLM-generated pricing strategy.",
    highlights: [
      "Oxylabs scraping across 7 Amazon marketplaces (.com, .ca, .co.uk, .de, .fr, .it, .ae) with postal-code geo-location.",
      "A LangChain chain (PromptTemplate → ChatOpenAI → PydanticOutputParser) returns structured, typed insights instead of free text.",
      "TinyDB keeps product and competitor history between sessions.",
    ],
    facts: ["7 marketplaces", "Structured LLM output"],
    stack: ["Python", "Streamlit", "Oxylabs API", "LangChain", "OpenAI", "Pydantic", "TinyDB"],
    github: "https://github.com/viveksharma-13/Amazon-Price-Competitor-Analysis-LLM",
    demo: { url: "https://amazon-price-competitor-analysis-llm-atkbtu9rdf2zdqz5chtsvd.streamlit.app/", label: "Live demo" },
    status: {
      kind: "sleeps",
      label: "Live · wakes on request",
      note: "Hosted on Streamlit Community Cloud. If it's been idle, click “get this app back up” and it starts in a moment.",
    },
  },
  {
    slug: "quickbite",
    title: "QuickBite",
    kicker: "Food ordering with Stripe Checkout",
    summary:
      "A three-part food ordering system: customer storefront, admin dashboard and an Express/MongoDB API with JWT auth and Stripe payments.",
    highlights: [
      "Each order opens a Stripe Checkout session; the success redirect hits a verify endpoint that marks the order paid.",
      "The admin dashboard handles menu CRUD with image uploads (multer) and order-status updates.",
      "JWT middleware protects cart and order routes; passwords are hashed with bcrypt.",
    ],
    facts: ["3 apps", "Stripe Checkout"],
    stack: ["React 18", "Vite", "Express", "MongoDB", "Mongoose", "JWT", "Stripe"],
    github: "https://github.com/viveksharma-13/QuickBite",
    demo: { url: "https://dist-ivory-sigma-rpytw0ey06.vercel.app", label: "Storefront preview" },
    status: {
      kind: "ui-only",
      label: "Storefront preview · API offline",
      note: "The storefront UI is deployed, but its Express API isn't publicly hosted, so the menu and checkout don't load.",
    },
  },
];
