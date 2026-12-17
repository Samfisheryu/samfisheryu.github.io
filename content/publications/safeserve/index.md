---
title: 'SafeServe: Securing LLM Agents via Introspective Serving'
authors: [Yibo Zhao, Yunze Zhao, me, Sixian Xiong, Zaoxing Liu]
date: 2026-12-15
publication_short: arXiv
publication_types: [article]
abstract: |
  An LLM agent can mistake instructions embedded in a tool result for a request from the user. SafeServe uses hidden states to flag suspicious passages and attention to trace proposed tool calls back to those passages. The model then checks the relevant text in isolation before the call runs. On Agent Security Bench, SafeServe reduced attack success rates from 82.5% to 6.3% on a 27B model and from 43.1% to 5.0% on a 125B model.
figure:
  name: SafeServe
  file: architecture.svg
  width: 1575
  height: 492
  number: 2
  caption: Runtime architecture and an indirect prompt injection policy
  alt: The GPU captures hidden states and attention. The CPU checks those signals against a policy that can allow a tool call or restart generation from a clean prefix.
links:
  - {type: preprint, provider: arxiv, id: '2612.25579'}
---
