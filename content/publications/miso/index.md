---
title: Multi-Signal Internal-State Online Quality Monitoring for LLM Serving
authors: [Yibo Zhao, me, Sixian Xiong, Yunze Zhao, Zaoxing Liu]
date: 2026-12-02
publication_short: arXiv
publication_types: [article]
abstract: |
  Different monitors often need the same activation from the same layer and token. MISO captures each requested activation once and shares it across monitors while preserving CUDA graph replay. In the default vLLM configuration, monitoring adds at most 0.4% to median time per output token.
links:
  - {type: preprint, provider: arxiv, id: '2612.03021'}
---
