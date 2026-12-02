// All the words and links on the page. Edit here; the components only lay it out.

import { youtubeUrl } from "./site";

/** Fill these in; a link is only shown once it has a value. */
export const contact = {
  email: "",
  bookingUrl: "",
  linkedin: "https://www.linkedin.com/in/irshit-mukherjee-693a99219/",
  x: "https://twitter.com/IrshitMukherjee",
  github: "https://github.com/IRSHIT033",
  youtube: "https://www.youtube.com/@irshitmukherjee7943",
};

export const stats: [value: string, text: string][] = [
  ["9×", "faster finance drill-down: 7 requests and 5.1 s became one ~550 ms call"],
  ["1,400+", "unit and API tests, written test-first"],
  ["70%", "faster API from Redis on hot reads and covering indexes"],
  ["40%", "less ingestion time with Step Functions and parallel Lambdas"],
];

export type Work = {
  short: string; cat: string; place: string; year: string; metric: string; metricLabel: string;
  sketch: string[]; blurb: string; tone: "raise" | "accent" | "contrast"; img?: string;
};

export const works: Work[] = [
  { short: "EV Telemetry", cat: "Data platform", place: "In production", year: "2026", metric: "56 → 7", metricLabel: "versioned tables pre-aggregated into data marts, so dashboards stop scanning raw telemetry", sketch: ["chargers", "Kafka", "Celery", "TimescaleDB"], blurb: "Raw EV-charger telemetry normalized into 56 temporally-versioned tables, then rolled up into 7 marts the dashboards actually read.", tone: "raise" },
  { short: "Drill-down 9×", cat: "Performance", place: "In production", year: "2026", metric: "9×", metricLabel: "7 requests and 5.1 s became one ~550 ms call, with a payload 11× smaller", sketch: ["7 requests", "one call", "covering index", "workers"], blurb: "A finance drill-down rebuilt from the query plans up: covering indexes, no N+1s, and PDF generation moved to background workers.", tone: "accent" },
  { short: "Text-to-SQL", cat: "LLM in production", place: "In production", year: "2026", metric: "348", metricLabel: "columns across 31 tables, every generated query validated before it runs", sketch: ["question", "schema", "validator", "stream"], blurb: "An agent that lets non-technical teams ask the data questions in plain English, with SQL validation and streamed answers.", tone: "contrast" },
  { short: "Repo Security", cat: "Security platform", place: "In production", year: "2026", metric: "12", metricLabel: "scope-gated tools behind bearer-token and OAuth auth", sketch: ["secrets", "CVEs", "SAST", "IaC"], blurb: "Scans every repository for secrets, dependency CVEs, SAST issues and IaC misconfiguration, exposed through scope-gated tools.", tone: "raise" },
  { short: "Retail Analytics", cat: "Multi-tenant SaaS", place: "In production", year: "2025", metric: "70%", metricLabel: "faster API on hot paths; ingestion time cut by 40%", sketch: ["64 endpoints", "23 tables", "Redis", "Fargate"], blurb: "Built and owned the multi-tenant backend for a retail sales and inventory analytics product, from auth to bulk ingestion.", tone: "accent" },
  { short: "LSM-db", cat: "Storage engine in Go", place: "Side project", year: "2025", metric: "WAL", metricLabel: "plus SSTables, compaction and concurrent reads and writes", sketch: ["MemTable", "WAL", "SSTables", "compaction"], blurb: "A persistent key-value store built from scratch on a log-structured merge tree, the design behind RocksDB and Cassandra.", tone: "contrast" },
  { short: "riftcut.pro", cat: "Solo product", place: "riftcut.pro", year: "2026", metric: "0 bytes", metricLabel: "uploaded: background removal, conversion and PDF editing all run in the browser", img: "/thumbs/5SACyNpBl9k.jpg", sketch: [], blurb: "A private file toolkit that never uploads your files: every tool runs client-side.", tone: "raise" },
];

export const caps = [
  { title: "AI engineering", line: "LLM features that survive production: grounded in real schemas, validated before they act, observable after.", tags: ["Text-to-SQL", "RAG", "LangGraph agents", "MCP servers", "pgvector"], note: "A text-to-SQL agent I shipped to production." },
  { title: "Inference engineering", line: "Making models smaller and faster: quantization, distillation, and how weights and KV cache actually hit the GPU.", tags: ["MXFP4 · FP8", "QLoRA → QAT", "Distillation", "vLLM", "KV cache"], note: "Bytes per weight at each precision I work with." },
  { title: "Backend & data", line: "Multi-tenant APIs and telemetry pipelines that stay fast as data grows. I read query plans for fun.", tags: ["Go · Python · TypeScript", "Kafka", "PostgreSQL · TimescaleDB", "Redis", "gRPC"], note: "From my video on scaling WebSockets." },
  { title: "Cloud & DevOps", line: "Shipping it safely: containers, Kubernetes, CI/CD and the dashboards that tell you it worked.", tags: ["AWS", "GKE · Kubernetes", "Terraform", "GitHub Actions", "Prometheus · Grafana"], note: "From my video on canary deployments on EKS." },
];

// idea to production as a graph that builds itself on scroll. "from" are the parents a node grows out of;
// "mini" nodes are the branches (options, tasks); "who" says how the work splits between me and AI
export type FlowNode = { id: string; row: number; title: string; who: string; body?: string; from: string[]; mini?: boolean; pick?: boolean; list?: [string, string][]; loop?: string };
export const flow: FlowNode[] = [
  { id: "ask", row: 0, title: "Understand the problem", who: "I lead · AI questions me", body: "Who has it, what hurts, and the metric that says it worked.", from: [] },
  { id: "spec", row: 1, title: "Write a short spec", who: "AI drafts · I edit hard", body: "Goal, out of scope, edge cases, done-criteria. The page every agent gets.", from: ["ask"] },
  { id: "design", row: 2, title: "Design", who: "AI proposes · I decide", body: "Data model, APIs and how it fails, before any code.", from: ["spec"] },
  { id: "a", row: 3, mini: true, title: "Approach A", who: "tradeoffs", from: ["design"] },
  { id: "b", row: 3, mini: true, pick: true, title: "Approach B", who: "picked · ADR written", from: ["design"] },
  { id: "c", row: 3, mini: true, title: "Approach C", who: "tradeoffs", from: ["design"] },
  { id: "slice", row: 4, title: "Break it down", who: "I slice", body: "Tasks that each fit in one pull request, each with done-criteria.", from: ["b"] },
  { id: "t1", row: 5, mini: true, title: "Task 1", who: "one PR", from: ["slice"] },
  { id: "t2", row: 5, mini: true, title: "Task 2", who: "one PR", from: ["slice"] },
  { id: "t3", row: 5, mini: true, title: "Task 3", who: "one PR", from: ["slice"] },
  { id: "build", row: 6, title: "Build with guardrails", who: "Agents build · I'm in the loop", from: ["t1", "t2", "t3"], list: [["Skills", "playbooks per job"], ["Workflows", "spec → tests → PR"], ["Guardrails", "rules, hooks, limits"], ["Human in the loop", "I read every diff"]], body: "Tests come first: 1,400+ of them." },
  { id: "ship", row: 7, title: "Ship and watch", who: "I approve · I watch", body: "Nothing merges or deploys without my sign-off. Then 5.1 s → 550 ms.", from: ["build"] },
  { id: "keep", row: 8, title: "Maintain and improve", who: "Mine, long after", body: "Fix what drifts, keep it easy to change, write down what I learned.", from: ["ship"], loop: "ask" },
];


export type Item = { title: string; date: string; kind: "Video" | "Short" | "Hashnode" | "Medium"; url: string };
const V = (id: string, title: string, date: string, short = false): Item => ({ title, date, kind: short ? "Short" : "Video", url: youtubeUrl(id, short) });
const H = (slug: string, title: string, date: string): Item => ({ title, date, kind: "Hashnode", url: "https://irshitmukherjee55.hashnode.dev/" + slug });
const M = (slug: string, title: string, date: string): Item => ({ title, date, kind: "Medium", url: "https://medium.com/@mukherjeeirshit50/" + slug });

export const series = [
  { title: "Into the Prod", color: "#E9897E", ink: "#3A1410", cover: "INTO\nTHE\nPROD", coverSub: "DAY 1 — DAY 2", coverFont: "var(--font-disp), sans-serif", coverStyle: "normal", coverSize: 66, about: "Production problems I actually hit, rebuilt on camera: what broke, why, and the fix.",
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
