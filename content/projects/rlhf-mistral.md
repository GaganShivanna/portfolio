---
start: 2026-03
end: 2026-05
approx: true
title: RLHF on Mistral 7B
summary: A PPO fine-tuning pipeline on Mistral 7B that beat its supervised baseline in 73% of comparisons.
status: shipped
featured: false
order: 10
areas: [ml, ai-infra]
stack: [PyTorch, PPO, Mistral 7B]
figure: branches
measures:
  - { value: "73", unit: "%", label: "Win rate of the PPO policy over the SFT baseline" }
links: {}
purpose: "Aligning a model's answers with what people prefer, beyond what supervised fine-tuning alone gets."
architecture: 
  - "Supervised fine-tuning of Mistral 7B"
  - "A reward model trained on preferences"
  - "PPO against the reward model"
impact: 
  - "The PPO policy beat the SFT baseline in 73% of comparisons"
stackGroups: 
  "Training": ["PyTorch", "PPO"]
  "Model": ["Mistral 7B"]
---

<!-- Add: the dataset, reward model, how win rate was judged, compute used, and the GitHub link. -->
