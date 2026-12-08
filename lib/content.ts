// All the words and links on the page. Edit here; the components only lay it out.

import { youtubeUrl } from "./site";

/** Fill these in; a link is only shown once it has a value. */
export const contact = {
  email: "",
  bookingUrl: "https://cal.com/irshit-mukherjee-nfl7ph/30min",
  linkedin: "https://www.linkedin.com/in/irshit-mukherjee-693a99219/",
  x: "https://twitter.com/IrshitMukherjee",
  github: "https://github.com/IRSHIT033",
  youtube: "https://www.youtube.com/@irshitmukherjee7943",
};


export type Work = {
  short: string; cat: string; place: string; year: string; metric: string; metricLabel: string;
  sketch: string[]; blurb: string; tone: "raise" | "accent" | "contrast"; img?: string;
  /** "owner/name" on GitHub: the card becomes a repo card and the details link to it */
  repo?: string; lang?: string;
};

export const works: Work[] = [
  { short: "Analytics platform", cat: "Built end to end", place: "In production", year: "2026", metric: "56 → 7", metricLabel: "versioned tables pre-aggregated into data marts, so dashboards stop scanning raw telemetry", sketch: ["Postgres", "+ TimescaleDB", "Kafka", "Celery"], blurb: "An analytics platform for EV-charger telemetry, built end to end: Postgres turned time-series by adding TimescaleDB as an extension, then 56 versioned tables rolled up into the 7 marts the dashboards read.", tone: "raise" },
  { short: "Drill-down 9×", cat: "Performance", place: "In production", year: "2026", metric: "9×", metricLabel: "7 requests and 5.1 s became one ~550 ms call, with a payload 11× smaller", sketch: ["7 requests", "one call", "covering index", "workers"], blurb: "A finance drill-down rebuilt from the query plans up: covering indexes, no N+1s, and PDF generation moved to background workers.", tone: "accent" },
  { short: "Text-to-SQL", cat: "LLM in production", place: "In production", year: "2026", metric: "348", metricLabel: "columns across 31 tables, every generated query validated before it runs", sketch: ["question", "schema", "validator", "stream"], blurb: "An agent that lets non-technical teams ask the data questions in plain English, with SQL validation and streamed answers.", tone: "contrast" },
  { short: "Edge filter", cat: "Computer vision on the edge", place: "In production", year: "2026", metric: "50%", metricLabel: "lower cost for an LLM-heavy QA pipeline, by dropping unusable data before it gets there", sketch: ["edge device", "YOLO", "filter", "LLM QA"], blurb: "A YOLO model I trained and optimized to run on an edge device, catching unusable data before it ever reaches the LLM-heavy QA pipeline.", tone: "accent" },
  { short: "Repo Security", cat: "Security platform", place: "In production", year: "2026", metric: "12", metricLabel: "scope-gated tools behind bearer-token and OAuth auth", sketch: ["secrets", "CVEs", "SAST", "IaC"], blurb: "Scans every repository for secrets, dependency CVEs, SAST issues and IaC misconfiguration, exposed through scope-gated tools.", tone: "raise" },
  { short: "Retail Analytics", cat: "Multi-tenant SaaS", place: "In production", year: "2025", metric: "70%", metricLabel: "faster API on hot paths; ingestion time cut by 40%", sketch: ["64 endpoints", "23 tables", "Redis", "Fargate"], blurb: "Built and owned the multi-tenant backend for a retail sales and inventory analytics product, from auth to bulk ingestion.", tone: "accent" },
  { short: "LSM-db", cat: "Storage engine in Go", place: "Side project", year: "2025", metric: "WAL", metricLabel: "plus SSTables, compaction and concurrent reads and writes", sketch: ["MemTable", "WAL", "SSTables", "compaction"], blurb: "A persistent key-value store built from scratch on a log-structured merge tree, the design behind RocksDB and Cassandra.", tone: "contrast", repo: "IRSHIT033/LSM-db", lang: "Go" },
  { short: "Atlas", cat: "Load balancer in Go", place: "Side project", year: "2023", metric: "3", metricLabel: "balancing algorithms: round robin, weighted round robin and least connections", sketch: ["reverse proxy", "goroutines", "retries", "zap logs"], blurb: "Built out of curiosity to sit in front of my own microservices: a reverse proxy that spreads requests across backends, retries the ones that fail, and logs what matters.", tone: "accent", repo: "IRSHIT033/Atlas", lang: "Go" },
  { short: "Decent Mail", cat: "Decentralised email", place: "Hacking Heist 2.0", year: "2022", metric: "P2P", metricLabel: "mail sent as smart contracts on Polygon, attachments kept on Filecoin", sketch: ["Solidity", "Polygon", "Filecoin", "React"], blurb: "A blockchain-based email service built with a team of four at a hackathon: every email is a smart contract, so users own their data.", tone: "raise", repo: "IRSHIT033/Hacking-Heist-2.0__Decent_mail", lang: "Solidity" },
  { short: "riftcut.pro", cat: "Solo product", place: "riftcut.pro", year: "2026", metric: "0 servers", metricLabel: "WebAssembly only: background removal, conversion and PDF editing all run in your browser", sketch: ["your device", "WebAssembly", "background removal", "PDF editing", "your device"], blurb: "A private file toolkit that never uploads your files: every tool runs client-side.", tone: "raise" },
];

export const caps = [
  { title: "AI engineering", line: "LLM features that survive production: grounded in real schemas, validated before they act, observable after.", tags: ["Text-to-SQL", "RAG", "LangGraph agents", "MCP servers", "pgvector"], note: "A text-to-SQL agent I shipped to production." },
  { title: "Inference engineering", line: "Making models smaller and faster: quantization, distillation, and how weights and KV cache actually hit the GPU.", tags: ["MXFP4 · FP8", "QLoRA → QAT", "Distillation", "vLLM", "KV cache"], note: "Bytes per weight at each precision I work with." },
  { title: "Backend & data", line: "Multi-tenant APIs and telemetry pipelines that stay fast as data grows. I read query plans for fun.", tags: ["Go · Python · TypeScript", "Kafka", "PostgreSQL · TimescaleDB", "Redis", "gRPC"], note: "From my video on scaling WebSockets." },
  { title: "Cloud & DevOps", line: "Shipping it safely: containers, Kubernetes, CI/CD and the dashboards that tell you it worked.", tags: ["AWS", "GKE · Kubernetes", "Terraform", "GitHub Actions", "Prometheus · Grafana"], note: "From my video on canary deployments on EKS." },
];

// how a messy problem becomes owned, shipped work: a graph that builds itself on scroll. "from" are the parents a
// node grows out of; "mini" nodes are the branches; "who" says how the work splits between me and AI (for minis, a
// one-line note); "self" draws a loop on the node; "loop" sends a dashed line back to an earlier node
export type FlowNode = {
  id: string; row: number; icon: string; title: string; who: string; body?: string; from: string[];
  mini?: boolean; pick?: boolean; list?: [string, string][]; self?: string; loop?: string; loopNote?: string;
  /** smaller containers held inside this one */
  items?: { icon: string; title: string; who: string }[];
};
export const flow: FlowNode[] = [
  { id: "mess", row: 0, icon: "inbox", title: "A messy problem lands", who: "vague ask · real pain", body: "A ticket, a Slack thread, a \"this feels slow\". Nothing is scoped yet.", from: [] },
  {
    id: "kb", row: 1, icon: "db", title: "Knowledge base", who: "I pull context · AI searches it", from: ["mess"],
    items: [
      { icon: "graph", title: "Context graphs", who: "the ontology of services, data and owners" },
      { icon: "log", title: "Decision logs", who: "ADRs: what we chose, and why" },
      { icon: "notes", title: "Meeting notes", who: "AI-captured decisions and open questions" },
    ],
  },
  { id: "ask", row: 2, icon: "target", title: "Understand the problem", who: "I lead · AI questions me", body: "Who has it, what hurts, and the one metric that says it's fixed.", from: ["kb"] },
  { id: "storm", row: 3, icon: "bulb", title: "Brainstorm with AI", who: "AI proposes · I decide", body: "Two or three approaches, each with its tradeoff, argued out loud.", from: ["ask"] },
  { id: "a", row: 4, mini: true, icon: "option", title: "Approach A", who: "tradeoffs", from: ["storm"] },
  { id: "b", row: 4, mini: true, pick: true, icon: "option", title: "Approach B", who: "picked · ADR written", from: ["storm"] },
  { id: "c", row: 4, mini: true, icon: "option", title: "Approach C", who: "tradeoffs", from: ["storm"] },
  { id: "scope", row: 5, icon: "scope", title: "Scope it", who: "I draw the line", body: "A one-page spec.md: the goal, what's out, edge cases, done-criteria. Then tasks that each fit one PR.", from: ["b"] },
  { id: "t1", row: 6, mini: true, icon: "pr", title: "Task 1", who: "one PR · its own spec", from: ["scope"] },
  { id: "t2", row: 6, mini: true, icon: "pr", title: "Task 2", who: "one PR · its own spec", from: ["scope"] },
  { id: "t3", row: 6, mini: true, icon: "pr", title: "Task 3", who: "one PR · its own spec", from: ["scope"] },
  {
    id: "build", row: 7, icon: "loop", title: "Build in the loop", who: "Agents build · I'm in the loop", from: ["t1", "t2", "t3"], self: "plan → act → check, until green",
    list: [["CLAUDE.md", "project rules and context"], ["AGENTS.md", "how agents work in this repo"], ["skills/*.md", "my playbooks, one per kind of job"], ["Guardrails", "no terraform apply, nothing destructive"], ["Human in the loop", "I review the architecture and the critical diffs"]],
    body: "Tests come first: 1,400+ of them.",
  },
  { id: "ship", row: 8, icon: "rocket", title: "Ship and watch", who: "I approve · I watch", body: "Nothing merges or deploys without my sign-off. Then 5.1 s → 550 ms.", from: ["build"] },
  { id: "keep", row: 9, icon: "wrench", title: "Maintain and improve", who: "Mine, long after", body: "Fix what drifts, keep it easy to change. What I learn goes back into the knowledge base.", from: ["ship"], loop: "kb", loopNote: "what I learn → back into the knowledge base" },
];



export type Item = { title: string; date: string; kind: "Video" | "Short" | "Hashnode" | "Medium"; url: string };
const V = (id: string, title: string, date: string, short = false): Item => ({ title, date, kind: short ? "Short" : "Video", url: youtubeUrl(id, short) });
const H = (slug: string, title: string, date: string): Item => ({ title, date, kind: "Hashnode", url: "https://irshitmukherjee55.hashnode.dev/" + slug });
const M = (slug: string, title: string, date: string): Item => ({ title, date, kind: "Medium", url: "https://medium.com/@mukherjeeirshit50/" + slug });

export const series = [
  { title: "Into the Prod", color: "#E9897E", ink: "#3A1410", cover: "INTO\nTHE\nPROD", coverSub: "DAY 1 → DAY 2", coverFont: "var(--font-disp), sans-serif", coverStyle: "normal", coverSize: 66, about: "Production problems I actually hit, rebuilt on camera: what broke, why, and the fix.",
    items: [V("y-JGVRJatLs", "Day 1: a token-bucket rate limiter for external APIs", "May 2025"), V("8_yaiQje7Oo", "Day 2: fixing event-driven systems with the outbox pattern", "Sep 2025"), H("rate-limiting-using-redis-golang-token-bucket-algorithm", "Rate limiting with Redis + Go (token bucket)", "May 2023")] },
  { title: "Go, from scratch", color: "#8FB3E8", ink: "#0E2350", cover: "Go,\nfrom\nscratch", coverSub: "GOROUTINES · gRPC", coverFont: "var(--font-serif), serif", coverStyle: "italic", coverSize: 72, about: "Concurrency, networking and storage in Go, each built from the ground up.",
    items: [H("", "Into the threads with Go: readers-writers", "Dec 2022"), H("grpc-communication-with-golang", "gRPC communication with Go", "Feb 2023"), H("loadbalancing-with-nginx-docker-and-golang", "Load balancing with NGINX, Docker and Go", "Mar 2023"), H("introduction-to-apache-kafka-and-how-to-implement-it-with-golang", "Apache Kafka with Go", "Apr 2023"), V("U66vVS5hPNE", "The ultimate guide to concurrency", "Nov 2024")] },
  { title: "Databases, deep", color: "#2FA3A0", ink: "#062B2A", cover: "DATA\nBASES", coverSub: "POSTGRES · REPLICAS", coverFont: "var(--font-disp), sans-serif", coverStyle: "normal", coverSize: 68, about: "Making databases fast and durable: materialized views, tree-shaped data, replication.",
    items: [M("materialized-views-in-postgresql-773395b63d46", "Materialized views in PostgreSQL", "Jun 2024"), V("4glN-FAQpw8", "PostgreSQL materialized views for slow analytics", "Nov 2025"), M("how-we-managed-hierarchical-data-without-losing-our-minds-224996cbd5ef", "Hierarchical data without losing our minds", "Feb 2026"), V("M7_CJcLaXTY", "Database replication: everything you need to know", "Mar 2025")] },
  { title: "System design Shorts", color: "#F2C94C", ink: "#3A2A00", cover: "Shorts", coverSub: "60 SEC · SYSTEMS", coverFont: "var(--font-serif), serif", coverStyle: "italic", coverSize: 86, about: "One big idea per minute: how real systems keep state, files and documents safe.",
    items: [V("vWZcNQauDYc", "Cloudflare Durable Objects: state without a database", "Jun 2026", true), V("cR1q9JoNPpE", "How Dropbox & S3 never lose your files", "Jun 2026", true), V("zSOoL7wsrx8", "Notion: a system design short", "Jun 2026", true)] },
  { title: "Infra & DevOps", color: "#A3AE80", ink: "#1B2210", cover: "INFRA\n& OPS", coverSub: "DOCKER · K8S · AWS", coverFont: "var(--font-mono), monospace", coverStyle: "normal", coverSize: 50, about: "From your first Dockerfile to canary deploys on EKS and Terraformed VPCs.",
    items: [V("OTIJbMO98C8", "What is Docker? Episode 1", "Aug 2024"), V("CHZlo68LGK4", "Writing Dockerfiles: multi-stage builds", "Aug 2024"), V("0RfZkwm3mTM", "Canary deployments with NGINX on AWS EKS", "Oct 2024"), H("a-tale-of-deploying-mongodb-in-k8s-statefulsetsheadless-service", "MongoDB in K8s: StatefulSets, headless services", "Aug 2023"), H("deploy-three-tier-application-with-terraform-aws", "A three-tier app with Terraform & AWS", "Jul 2024"), H("securely-accessing-private-subnets-in-aws-using-a-bastion-host-a-step-by-step-guide", "Private subnets in AWS with a bastion host", "Feb 2025")] },
  { title: "Auth & real-time", color: "#E7DCCB", ink: "#2B2116", cover: "AUTH\n× REAL\nTIME", coverSub: "JWT · WEBSOCKETS", coverFont: "var(--font-disp), sans-serif", coverStyle: "normal", coverSize: 54, about: "Who you are, what you can do, and how to push updates to thousands of sockets.",
    items: [V("bLG2KmBHokE", "Auth in microservices: NGINX, JWT, Docker", "Sep 2024"), V("g7tocilJi-A", "Build your own OTP verification: Redis + NestJS", "Jan 2025"), V("dcroxRr8uJc", "Scaling WebSockets horizontally", "Mar 2025"), H("authorization-and-authentication-are-you-doing-it-right-the-way", "Authorization and authentication, done right?", "Jul 2023"), H("getting-into-microservices-the-beginning", "Getting into microservices: the beginning", "Jan 2023")] },
];

/** Posts you want to comment on. The section and its nav link stay hidden while this is empty. */
export const signals: { when: string; who: string; head: string; take: string; url: string }[] = [];

export const videos: { id: string; title: string; short?: boolean }[] = [
  { id: "dcroxRr8uJc", title: "Scaling WebSockets horizontally" },
  { id: "bLG2KmBHokE", title: "Auth in microservices" },
  { id: "g7tocilJi-A", title: "Build your own OTP verification" },
  { id: "vWZcNQauDYc", title: "Cloudflare Durable Objects (Short)", short: true },
  { id: "0RfZkwm3mTM", title: "Canary deployments on EKS" },
  { id: "y-JGVRJatLs", title: "Into the Prod, Day 1" },
  { id: "OTIJbMO98C8", title: "What is Docker?" },
  { id: "cR1q9JoNPpE", title: "How Dropbox and S3 never lose files (Short)", short: true },
  { id: "U66vVS5hPNE", title: "The ultimate guide to concurrency" },
  { id: "8_yaiQje7Oo", title: "Into the Prod, Day 2" },
  { id: "M7_CJcLaXTY", title: "Database replication" },
  { id: "CHZlo68LGK4", title: "Writing Dockerfiles" },
  { id: "zSOoL7wsrx8", title: "Notion system design (Short)", short: true },
  { id: "4glN-FAQpw8", title: "PostgreSQL materialized views" },
  { id: "5SACyNpBl9k", title: "Riftcut launch" },
];
