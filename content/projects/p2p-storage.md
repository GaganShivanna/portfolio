---
start: 2025-10
end: 2026-03
approx: true
title: Fault-tolerant distributed storage
summary: A peer-to-peer file store in Go with 3× replication, streaming I/O and chaos-tested recovery.
status: shipped
featured: true
order: 4
areas: [distributed, backend]
stack: [Go, gRPC, Kubernetes, Prometheus, Grafana]
figure: hub
measures:
  - { value: "19", unit: "s", label: "Chaos recovery back to a replication factor of 3" }
  - { value: "734 → 0.03", unit: "MiB", label: "Memory per transfer after switching to io.Pipe streaming" }
  - { value: "22", unit: "MiB/s", label: "Sustained storage throughput" }
links:
  github: https://github.com/GaganShivanna/p2p-storage
purpose: "Storage spread across peers has to keep every file readable while peers come and go, and move large files without holding them in memory."
architecture: 
  - "Files are split and placed on peers at a replication factor of 3, inspired by GFS and IPFS"
  - "Peers talk to each other over gRPC"
  - "Transfers stream through io.Pipe instead of buffering whole files"
  - "Chaos tests kill peers on purpose while Prometheus and Grafana watch the replicas recover"
impact: 
  - "Back to three replicas 19 seconds after a peer is killed"
  - "Memory per transfer cut from 734 MiB to 0.03 MiB"
  - "22 MiB/s sustained throughput"
stackGroups: 
  "Language": ["Go"]
  "Networking": ["gRPC"]
  "Platform": ["Kubernetes"]
  "Observability": ["Prometheus", "Grafana"]
---

