---
title: SearchRank
summary: A multi-agent documentation assistant that answers across Kafka, PostgreSQL and Redis docs with citations and an inspectable trace.
status: shipped
featured: true
order: 2
areas: [agents, inference, backend]
stack: [Python, LangGraph, LangChain, Pinecone, FastAPI, Docker, GCP Cloud Run]
figure: relay
measures:
  - { value: "4,696", label: "Chunks under hybrid retrieval and reranking, from 171 documents" }
links:
  demo: https://searchrank-691575841273.us-central1.run.app/
purpose: "Answers that span Kafka, PostgreSQL and Redis documentation need more than one retrieval pass, and a reader has to be able to check where every claim came from."
architecture: 
  - "A LangGraph supervisor routes each question to one of three specialized agents"
  - "Agents route between OpenAI and NVIDIA models, and use Tavily search over MCP when the docs are not enough"
  - "Hybrid retrieval with reranking over 171 documents split into 4,696 chunks"
  - "FastAPI streams the cited answer over server-sent events, showing worker transitions, sources and routing rationale"
impact: 
  - "Evaluated with RAGAS and abstention checks, so it declines rather than guesses"
  - "Live on GCP Cloud Run, with inspectable traces and a downloadable JSON record of every run"
stackGroups: 
  "Agents": ["LangGraph", "LangChain", "MCP", "Tavily"]
  "Models": ["OpenAI", "NVIDIA"]
  "Retrieval and evaluation": ["Pinecone", "Hybrid search", "Reranking", "RAGAS"]
  "Serving": ["Python", "FastAPI", "Server-sent events", "Docker", "GCP Cloud Run"]
---

