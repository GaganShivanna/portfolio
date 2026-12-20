---
title: Stride
summary: A proactive assistant that turns Gmail, Calendar, weather and tasks into scheduled Discord briefings, routing private data to a local model.
status: shipped
featured: false
order: 6
areas: [agents, inference, backend]
stack: [Node.js, Ollama, Gemma, SQLite, Docker, GCP, Tailscale]
figure: router
measures:
  - { value: "0.835", unit: "s", label: "Median latency across 124 successful model calls" }
links:
  demo: https://youtu.be/WydX_o5Ak68
purpose: "Daily updates and commitments are spread across mail, calendar and task lists, and some of that data should never leave your own machine."
architecture: 
  - "Pulls Gmail, Calendar, weather and tasks into one daily picture"
  - "Posts scheduled briefings and meeting reminders to Discord"
  - "Routes by privacy: personal data goes to Gemma on Ollama, the rest to NVIDIA-hosted models, reached over Tailscale"
  - "Keeps agent memory across restarts with SQLite snapshots and conditional Google Cloud Storage backups"
impact: 
  - "0.835 s median latency across 124 successful model calls"
stackGroups: 
  "Runtime": ["Node.js", "Docker"]
  "Models": ["Ollama", "Gemma", "NVIDIA"]
  "Data": ["SQLite", "Google Cloud Storage"]
  "Infra": ["GCP", "Tailscale"]
  "Integrations": ["Gmail", "Google Calendar", "Discord"]
---

