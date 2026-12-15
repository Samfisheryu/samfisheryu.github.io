---
title: 'R2CC: Reliable and Resilient Collective Communication for Distributed Learning'

authors:
  - Wei Wang
  - me
  - Sixian Xiong
  - Zaoxing Liu

date: '2027-04-01T00:00:00Z'
publishDate: '2025-12-01T00:00:00Z'

publication_types: ['paper-conference']
publication: 'In *Proceedings of the 24th USENIX Symposium on Networked Systems Design and Implementation (NSDI ''27)*'
publication_short: 'NSDI 2027'

abstract: |
  Modern ML training and inference now span tens to tens of thousands of GPUs,
  where network faults can waste 10–15% of GPU hours due to slow recovery. We
  present R2CC, a fault-tolerant communication library that provides lossless,
  low-overhead failover by exploiting multi-NIC hardware. R2CC performs rapid
  connection migration, bandwidth-aware load redistribution, and resilient
  collective algorithms to maintain progress under failures. Evaluated on a
  4×8 H100 InfiniBand cluster and large-scale ML simulators modeling up to
  1024 GPUs with diverse failure patterns, R2CC is highly robust to inter-node
  network failures, incurring less than 1.1% training and 3% inference
  overhead under active failure scenarios. Compared to existing fault-tolerant
  approaches, R2CC reduces failure-induced overhead by up to 92% for training
  and 98% for inference.

summary: 'A fault-tolerant, NCCL-compatible collective communication library that keeps LLM training and serving alive under NIC/link failures with <1.1% training / <3% inference overhead.'

tags:
  - Systems for ML
  - LLM
  - Distributed Systems

featured: true

figure:
  name: R2CC
  file: featured.png
  width: 4157
  height: 2122
  number: 3
  caption: Recovery from network failures
  alt: R2CC detects a network fault, migrates traffic to a healthy link, adapts the collective schedule and restores the original route after recovery.

links:
  - type: preprint
    provider: arxiv
    id: '2512.25059'
  - type: github
    url: https://github.com/r2cc-project/R-2CCL
---
