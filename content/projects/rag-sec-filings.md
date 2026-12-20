---
start: 2026-02
end: 2026-06
approx: true
title: Hallucination-aware RAG
summary: Question answering over SEC 10-K filings that checks every generated claim against its sources with an NLI model.
status: shipped
featured: false
order: 7
areas: [inference, ml, backend]
stack: [OpenAI, Pinecone, DeBERTa, FastAPI, React, TypeScript]
figure: loupe
measures: []
links:
  github: https://github.com/GaganShivanna/rag-sec-filings
purpose: "Answers about a company's filings are only useful if they are true to the filing. A plain RAG pipeline cannot tell a grounded sentence from a fluent guess."
architecture: 
  - "Ingests 10-K filings from SEC EDGAR and splits them by semantic chunking"
  - "OpenAI embeddings in Pinecone, with ANN search and MMR reranking"
  - "GPT-4o-mini writes the answer"
  - "A DeBERTa NLI model scores each claim against the retrieved passages; FastAPI serves a React and TypeScript front end"
impact: 
  - "Unsupported statements are flagged before they reach the reader"
stackGroups: 
  "Retrieval": ["OpenAI embeddings", "Pinecone", "MMR reranking"]
  "Generation and checking": ["GPT-4o-mini", "DeBERTa NLI"]
  "App": ["FastAPI", "React", "TypeScript"]
---

<!-- Add: share of answers flagged, NLI precision on a labelled sample, latency added by verification. -->
