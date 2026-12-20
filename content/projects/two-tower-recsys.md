---
start: 2026-05
end: 2026-09
approx: true
title: Session-aware recommendation
summary: Two-tower retrieval with an MLP reranker over 62,000+ movies, served under 50 ms with FAISS and Redis.
status: shipped
featured: true
order: 3
areas: [inference, ml, backend]
stack: [PyTorch, FAISS, FastAPI, Redis, Docker]
figure: riffle
measures:
  - { value: "200 → <50", unit: "ms", label: "Serving latency, before and after caching and the ANN index" }
  - { value: "62,000+", label: "Movies in the candidate pool, from MovieLens 25M" }
links:
  github: https://github.com/GaganShivanna/two-tower-recommendation
purpose: "A recommender that reads the current session has to retrieve, rank and answer inside one request. Exact search over the whole catalogue is too slow for that budget."
architecture: 
  - "A two-tower model embeds the user with their session, and every movie, separately"
  - "Trained on MovieLens 25M with hard negative mining"
  - "A FAISS IVF-PQ index retrieves candidates and an MLP reranks the shortlist"
  - "Redis caches hot results, and FastAPI serves it in Docker"
impact: 
  - "End-to-end serving latency down from about 200 ms to under 50 ms"
  - "A candidate pool of 62,000+ movies"
stackGroups: 
  "Modeling": ["PyTorch"]
  "Retrieval": ["FAISS IVF-PQ"]
  "Serving": ["FastAPI", "Redis", "Docker"]
  "Data": ["MovieLens 25M"]
---

<!-- Add: recall@k or NDCG from your eval, index size, p95 vs p50 if you have them. -->
