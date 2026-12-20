---
title: CrisisBridge
summary: An agentic workflow that investigates disaster aid requests, reconciling incomplete reports and corrections with a human approving every commitment.
status: shipped
featured: true
order: 5
areas: [agents, backend]
stack: [Python, LangGraph, LangChain, MCP, SQLite, SQLAlchemy, Pydantic, Slack]
figure: settle
measures:
  - { value: "9", label: "MCP tools wired in, from Google Sheets inventory to Tavily search" }
links:
  demo: https://youtu.be/gQmyZFj-u54
purpose: "During a disaster, requests for help arrive incomplete, contradict each other and get corrected later. CrisisBridge investigates a request before anyone commits supplies to it."
architecture: 
  - "A LangGraph workflow retrieves evidence in rounds and revises its findings when a reviewer pushes back"
  - "Model and tool calls are bounded, and state is checkpointed to SQLite so an investigation can resume"
  - "Slack and nine MCP tools connect it to Google Sheets, Tavily search and a read-only inventory lookup"
  - "Map-based community dashboards show requests, approved commitments, partial receipts and corrections"
impact: 
  - "A person approves every commitment before it is made"
  - "Every correction stays on the record, so outcomes can be audited afterwards"
stackGroups: 
  "Agents": ["LangGraph", "LangChain", "MCP"]
  "Integrations": ["Slack", "Google Sheets", "Tavily"]
  "Data": ["SQLite", "SQLAlchemy", "Pydantic"]
  "Language": ["Python"]
---

