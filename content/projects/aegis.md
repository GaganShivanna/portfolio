---
start: 2026-10
end: now
approx: false
title: Aegis
summary: A recovery controller that brings distributed PyTorch training back from a lost worker, from its last checkpoint.
year: 2026
status: in progress
featured: true
order: 1
areas: [ai-infra, distributed]
stack: [Python, PyTorch DDP, Go, Kubernetes]
figure: cabinet
measures: []
links:
  github: https://github.com/GaganShivanna/Aegis
purpose: "A data-parallel training job is only as alive as its least healthy worker. When one rank dies the run hangs, and without a controller watching it is lost back to the last manual save."
architecture: 
  - "Watches a PyTorch DDP job and every worker in it"
  - "Notices a worker that stops responding"
  - "Restarts the job from its most recent checkpoint, so training continues instead of starting over"
  - "v2: a Kubernetes-native Go controller that triages GPU faults, restarts with checkpoints in mind and reschedules by cluster topology"
impact: 
  - "v1 tested on two CPU workers: losing a worker no longer means losing the run"
  - "v2 in progress, extending the v1 repository and moving the tests onto GPUs"
stackGroups: 
  "Training": ["Python", "PyTorch DDP"]
  "Control plane (v2)": ["Go", "Kubernetes"]
---

<!-- Add: how failure is detected (heartbeats? NCCL timeouts?), how checkpoints are chosen, what you measured on the two-worker test. Real numbers only. -->

<!-- When v2 runs on GPUs, add its measures in the frontmatter, for example:
measures:
  - { value: "…", unit: "s", label: "Time from worker loss to training resumed" }
-->
