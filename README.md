# System Design Advisor

An AI-powered web application where engineers describe what they want to build and receive a live, interactive architecture diagram with tech stack recommendations, trade-off tables, and scaling strategies.

## How it works

1. Describe your system — the agent interviews you with targeted follow-up questions
2. Requirements gathered → ArchitectAgent retrieves real engineering patterns via RAG
3. A live drag-and-drop architecture diagram materializes in real-time
4. Refine interactively — the agent patches the diagram via JSON Patch

## Tech Stack

- **Next.js 15** (App Router) + TypeScript
- **Subframe** design system + Tailwind CSS
- **Claude claude-sonnet-4-6** — InterviewAgent + ArchitectAgent (streaming tool use)
- **Cohere** — embed-english-v3.0 (RAG embeddings) + rerank-english-v3.0
- **Supabase** pgvector — RAG knowledge base
- **Upstash Redis** — session state + distributed mutex
- **React Flow** — interactive diagram canvas
- **Zustand + Immer** — client state with JSON Patch support

## Agentic Architecture

- **AG-UI protocol** — SSE streaming between agents and browser (STATE_DELTA, HEARTBEAT, reconnection)
- **A2UI pattern** — agent-controlled UI rendering via structured component descriptors
- **A2A protocol** — Google's Agent-to-Agent spec for orchestrator ↔ sub-agent coordination
- **Orchestrator** → InterviewAgent → ArchitectAgent → DiagramRender (inline)

## Getting Started

```bash
cp .env.local.example .env.local
# fill in your API keys

npm install
npx @subframe/cli@latest init
npx @subframe/cli sync

npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Seed the Knowledge Base

```bash
cp ~/Downloads/ddia.pdf scripts/ingest/sources/
npm run ingest
```

## Design Document

See [DESIGN.md](./DESIGN.md) for the full technical design (v1.2).
