---
start: 2026-06
end: 2026-08
approx: true
title: Content integrity classifier
summary: Multi-label toxic comment detection on the Jigsaw dataset with DistilBERT and RoBERTa.
status: shipped
featured: false
order: 11
areas: [ml]
stack: [PyTorch, DistilBERT, RoBERTa]
figure: sieve
measures: []
links: {}
purpose: "Flag toxic comments across several kinds of harm at once, where the rarest kinds matter most."
architecture: 
  - "Six binary labels per comment from the Jigsaw Toxic Comment dataset"
  - "Fine-tuned DistilBERT and RoBERTa classifiers"
  - "BCEWithLogitsLoss with per-label pos_weight to handle the rare classes"
impact: []
stackGroups: 
  "Modeling": ["PyTorch", "DistilBERT", "RoBERTa"]
---

<!-- Add: per-label AUC or F1, serving setup, and the GitHub link. -->
