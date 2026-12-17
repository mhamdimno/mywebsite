# Mohamed Hamdino

**Forward Deployed Engineer · Solutions Engineer · Software Engineer**

Cairo, Egypt · +20 155 6666 389 · +966 53 845 7121 · mohumed.hamdino@gmail.com
[LinkedIn](https://www.linkedin.com/in/mohamed-hamdino-252979165/) · [GitHub](https://github.com/mhamdimno) · [Portfolio](https://mhamdimno.github.io/mywebsite/) · [Udemy](https://www.udemy.com/user/mhamdino/)

**Open to relocation:** Riyadh / Saudi Arabia / GCC · **Arabic** native · **English** professional · KSA client experience

---

## Summary

**Forward Deployed Engineer and software engineer with 7+ years and 80+ published apps.** I embed with customer teams, map how the work is really done, integrate the systems they already run, and ship AI-assisted products end-to-end — discovery → prototype → production — with evaluation, guardrails and human-in-the-loop controls. Strong mobile (Flutter, native iOS) and backend (Laravel, Node.js, Python) background, plus n8n workflow automation and MLOps fundamentals. KSA market experience with Saudi clients; open to relocation.

## Core Capabilities

- Forward Deployed Engineering, Solutions Engineering, Customer Engineering, Integration Engineering
- Customer discovery, technical discovery, PoC, solution architecture, implementation, customer enablement
- Legacy integration: REST APIs, SQL, CSV exports, e-mail/PDF ingestion, webhooks
- AI/LLM integration: structured extraction, prompt engineering, evaluation, guardrails, HITL
- Automation: n8n workflows, Node.js functions, API orchestration, approvals, audit logging
- Delivery: production rollout, observability, stakeholder management, Agile/Scrum, pre-sales support

## Selected FDE Projects

### Atlas AI — Enterprise Knowledge Assistant

*Independent FDE portfolio project · Saudi enterprise simulation (Sadeem Group) · 2026*

Built a bilingual Arabic/English RAG workspace for a fictional Riyadh enterprise: employees ask HR, remote-work, security/PDPL and travel-policy questions and receive cited answers, while sensitive requests go to a human approval queue.

**Architecture:** FastAPI + LangGraph (guard → retrieve → generate → validate) over Amazon Bedrock Nova Lite and Titan Embeddings V2, with ACL-filtered Qdrant search, S3 presigned uploads and PostgreSQL audit/memory. Deterministic EN/AR guardrails block prompt injection and secret extraction; no-evidence queries return a safe fallback.
**Result:** 5 synthetic Saudi policies ingested; bilingual cited answers verified in English and Arabic; approvals, audit trail and a 72s live demo captured.

**Stack:** Python, FastAPI, LangGraph, Amazon Bedrock, Amazon S3, Qdrant, PostgreSQL, Docker, GitHub Actions, Playwright, ffmpeg.
**Case study:** [mhamdimno.github.io/mywebsite/projects/atlas/](https://mhamdimno.github.io/mywebsite/projects/atlas/)

### Tawseem — AI Claims Reconciliation

*Independent FDE portfolio project · Saudi healthcare simulation · 2026*

Built an end-to-end AI reconciliation system for a simulated Saudi hospital network: reads payer remittances (letters, tables, PDFs), matches every line to a claim, quantifies recoverable deductions, and posts only after human approval.

**Architecture:** the LLM extracts language with source quotes and confidence; deterministic code computes every amount and decision; a human approval gate writes to the HIMS with a full audit trail.
**Result:** 21 payer letters → 30 claims read, matched and classified in minutes; 100% financial correctness on the synthetic evaluation set; SAR 143,010 of potential recovery surfaced.

**Stack:** Python, Flask, SQLite, pandas, pydantic-ai, DeepSeek V4.1 Flash, vanilla JavaScript, Playwright, ffmpeg.
**Case study:** [mhamdimno.github.io/mywebsite/projects/tawseem/](https://mhamdimno.github.io/mywebsite/projects/tawseem/)

### Najm Cold Chain — Agentic Operations Copilot

*Independent FDE portfolio project · Saudi cold-chain simulation · 2026*

Built an agentic operations copilot on top of a legacy SQL Server for a simulated Saudi refrigerated-logistics operator — without rewriting the legacy system. A sanitized read-only view and a least-privilege login expose only what the agent needs; SOPs are embedded in Qdrant; a LangGraph agent composes three live tools (SQL telemetry, weather API, policy search) and cites the policy it uses.

**Architecture:** the LLM chooses and chains tools and writes prose; the data comes from the database and the SOP. Deterministic access control keeps the model inside a read-only view, and every tool call and answer is audited.
**Result:** 32,065 synthetic shipments exposed safely; grounded, cited answers; correct escalation and honest "no rule found" behaviour.

**Stack:** Python, LangGraph, LangChain, Qdrant, Microsoft SQL Server, Streamlit, DeepSeek V4.1 Flash, Docker, GitHub Actions.
**Case study:** [mhamdimno.github.io/mywebsite/projects/najm-cold-chain/](https://mhamdimno.github.io/mywebsite/projects/najm-cold-chain/)

### ANMG HR Policy Copilot — Agentic RAG for a Saudi Hospital Network

*Independent FDE portfolio project · Saudi healthcare HR simulation · 2026*

Built an Agentic RAG copilot for the HR function of a simulated three-branch Saudi hospital network: routes employee questions, retrieves from a private Qdrant knowledge base of Saudi HR policy (leave, Eid and public holidays, GOSI, end-of-service benefits, Iqama, Nitaqat, PDPL), grades its own evidence, and falls back to web search only when internal knowledge is weak.

**Security:** a dependency-free guardrail layer blocks prompt injection and secret extraction, redacts PII before it reaches a third-party LLM, screens documents at ingestion and audits every decision.
**Result:** 14/14 synthetic evaluation cases with zero PII leaks, plus an 8/8 guardrail test suite.

**Stack:** Python, LangGraph, FastAPI, Qdrant, Groq (gpt-oss-20b), HuggingFace all-MiniLM-L6-v2, Tavily, SQLite, Docker.
**Case study:** [mhamdimno.github.io/mywebsite/projects/anmg-hr-copilot/](https://mhamdimno.github.io/mywebsite/projects/anmg-hr-copilot/)

### Ridha — AI Customer Support

*Independent FDE portfolio project · Saudi retail simulation · 2026*

Built an AI customer-support console for a simulated Saudi online store: a LangGraph multi-agent workflow answers order, policy and refund requests grounded in the company's own data, with a human approval gate before any refund is posted.

**Architecture:** a supervisor routes each message to an order (PostgreSQL), policy (Qdrant retrieval) or refund agent; deterministic guardrails block prompt injection; DeepSeek V4.1 Flash drafts replies; refunds interrupt the graph for human approval and every write is audited.
**Result:** grounded, cited answers in SAR with 15% VAT; refunds never move without a human; no-cloud RAG via local embeddings.

**Stack:** Python, FastAPI, LangGraph, PostgreSQL, Qdrant (FastEmbed), DeepSeek V4.1 Flash, NeMo Guardrails, Docker.
**Case study:** [mhamdimno.github.io/mywebsite/projects/ridha-nakhla/](https://mhamdimno.github.io/mywebsite/projects/ridha-nakhla/)

## Selected Projects — Laravel, Automation & MLOps

- **Laravel — Consulting Idea (Healthcare Consultation Platform).** API + admin for appointment scheduling, video calls, full chat and payments; role-based access and CI/CD.
- **Laravel — Shpino E-commerce (Multi-vendor Commerce Backend).** Catalog, cart, orders, payments, shipping and admin; REST API consumed by a Flutter storefront.
- **Laravel — Team Pro (Services Marketplace Backend).** Provider/client roles, time-slot booking, payments, notifications and admin reporting.
- **n8n + Node.js — AI Document Intake Automation.** Webhook/email trigger → PDF parsing → LLM extraction → validation → Google Sheets/CRM → Slack approval; retries, error handling and audit logging.
- **MLOps — LLM Evaluation Harness (Tawseem).** Python evaluation dataset, extraction and financial-correctness metrics, confidence/source-quote checks, and regression gates in CI.
- **MLOps — Model Serving & Monitoring Lab.** Dockerized FastAPI/Flask model endpoint, CI/CD deployment, request logging, latency/error metrics, drift checks and alerting — foundational MLOps portfolio.

## Experience

### LockerSuites — USA (Remote)
**Mobile Developer · Flutter + Native iOS** | Feb 2022 – Present

- Build and maintain Flutter + native iOS apps for a US startup: Flutter web, QR scanner, CallKit, clean architecture; led the mobile team and shared base code.
- Own two apps from scratch (Cubit, Mason, GetX, maps) and work directly with founders in English from discovery to App Store / Google Play release, QA and post-launch.

### Awamer Alshabaka — Saudi Arabia
**iOS Developer** | Jul 2020 – Jul 2022

- Led iOS development for 20+ native Swift apps from scratch across e-commerce, chat and real estate; supported and enhanced 15 existing apps.
- Delivered large-scale features with MVVM, VIPER, modular architecture, unit tests, CI/CD and App Store release.

### Albawariq — Saudi Arabia (Remote)
**Flutter Developer & Trainer** | Jan 2021 – Jun 2025

- Delivered 8+ Flutter apps across sectors, including payments, maps, background tasks and custom UI.
- Trained junior Flutter developers, reviewed code and raised team delivery quality.

### Freelance — Mobile, Laravel & Node.js
**Mobile / Backend Developer · Project Manager** | 2018 – Present

- Delivered 40+ mobile apps and Laravel/Node.js backends for clients across the GCC and Egypt; handled Agile delivery, client communication and project management.
- Built REST APIs, payments, chat, maps, notifications and admin panels; integrated third-party services and led release cycles end-to-end.

### Bremix — Mansoura, Egypt
**iOS Developer** | Jul 2018 – Jun 2020

- Fixed production bugs and optimized performance for 4+ apps, improving stability and user experience.
- Built features with Firebase, chat, REST APIs, multipart uploads, maps, localization, notifications and responsive Auto Layout.

## Technical Skills

- **FDE & Delivery:** Forward Deployed Engineering, Solutions Engineering, Customer Engineering, Integration Engineering, Technical Discovery, Customer Discovery, Proof of Concept (PoC), Solution Architecture, Implementation, Production Rollout, Customer Enablement, Stakeholder Management, Executive Communication, Pre-Sales Support, Agile, Scrum.
- **Agentic AI & LLM:** LLMs, prompt engineering, RAG, embeddings, vector search, vector databases (pgvector, Chroma, Pinecone), structured outputs, tool/function calling, AI agents, multi-agent orchestration, ReAct, Plan-and-Execute, agent state & memory, LangChain, LangGraph, LlamaIndex, CrewAI, Google ADK, OpenAI Agents SDK, MCP (Model Context Protocol), model integration, guardrails, AI evaluation, AI observability.
- **AI Dev Tools:** Cursor, Claude Code, Codex, GitHub Copilot, Vertex AI, OpenAI / Claude / Gemini APIs.
- **Languages:** Python, TypeScript, JavaScript, SQL, Swift, Objective-C, Dart, PHP, Bash; Java & Go (working knowledge).
- **Backend & APIs:** FastAPI, Flask, Pydantic, Node.js, Laravel, REST APIs, WebSockets, Webhooks, authentication, retries, rate limits, data pipelines, MySQL, SQLite, PostgreSQL, payments (Stripe, Apple Pay, Google Pay), PDF/e-mail parsing, admin panels.
- **Mobile:** iOS, SwiftUI, UIKit, Flutter, Bloc, Cubit, GetX, Provider, Riverpod, Clean Architecture, MVVM, VIPER, TDD, Fastlane, Codemagic, GitHub Actions, Flutter Web, QR scanning, CallKit, maps, in-app purchases.
- **Automation:** n8n, Node.js functions, cron, webhooks, Google Sheets, Slack, email automation, workflow orchestration, human approval, retries, audit logging.
- **Data & MLOps:** SQL, PostgreSQL, pandas, ETL, data validation, data quality, Snowflake, Databricks, Palantir Foundry, MLflow, model monitoring, drift checks, Docker, CI/CD, observability, cost optimization.
- **Cloud & DevOps:** AWS, Azure, GCP, Vertex AI, Docker, Kubernetes, Linux, Git, GitHub Actions, CI/CD, logging, monitoring.
- **Domain:** healthcare, finance, telecom, government, enterprise data platforms.

## Leadership & Teaching

- **Udemy Instructor** — 9,000+ students; created and delivered mobile development courses.
- **Tech Lead & Project Manager** — led mobile teams, owned delivery quality, timelines and stakeholder communication.
- **Technical trainer** — mentored developers and ran hands-on Flutter/iOS training.

## Education

**BSc, Electrical Engineering** — Electrical & Communication
Mansoura University, Mansoura, Egypt · 2013–2018

## Languages

- **Arabic** — Native
- **English** — Professional

---

Portfolio and case study: [mhamdimno.github.io/mywebsite](https://mhamdimno.github.io/mywebsite/) · Code: [github.com/mhamdimno](https://github.com/mhamdimno)
Open to forward-deployed, solutions, integration and AI engineering roles in Saudi Arabia and the GCC.
