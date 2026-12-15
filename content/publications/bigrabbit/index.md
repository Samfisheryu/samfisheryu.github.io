---
title: 'BigRabbit: Concurrent Local MoE Serving with Dynamic Right-Sized Batching'
authors: [me, Peiqing Chen, Yuchen You, Sixian Xiong, Yibo Zhao, Lin Yang, Zaoxing Liu]
date: 2026-12-14
publication_short: arXiv
publication_types: [article]
abstract: |
  When a mixture-of-experts model is too large for a GPU, each additional request leaves less room to cache expert weights. BigRabbit learns how many requests to serve together as contexts grow and reallocates GPU memory without copying. Across three consumer GPUs and models from 35B to 320B parameters, it delivers up to 1.75× the decode throughput of Strata.
figure:
  name: BigRabbit
  file: architecture.svg
  width: 666
  height: 698
  number: 4
  caption: Dynamic batching and GPU memory
  alt: The scheduler pauses request 4 and moves its state to host memory, freeing GPU space for additional experts.

links:
  - {type: preprint, provider: arxiv, id: '2612.22935'}
---
