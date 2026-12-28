---
title: "Inverting Neural Networks: New Methods to Generate Neural Network Inputs from Prescribed Outputs"
short: "Inverting neural networks"
authors: "Rebecca Pattichis, Sebastian Janampa, Constantinos S. Pattichis, Marios S. Pattichis"
collection: publications
permalink: /publication/inverting-networks
date: 2026-03-20
venue: "IEEE Southwest Symposium on Image Analysis and Interpretation (SSIAI) 2026"
venue_short: "SSIAI 2026"
topic: "Explainable AI"
weight: 6
summary: "Which images make a network give a chosen answer? These methods find inputs that look like noise but score almost perfectly."
paperurl: https://arxiv.org/abs/2603.20461
bibtex: |
  @misc{pattichis2026inverting,
    title={Inverting Neural Networks: New Methods to Generate Neural Network Inputs from Prescribed Outputs},
    author={Rebecca Pattichis and Sebastian Janampa and Constantinos S. Pattichis and Marios S. Pattichis},
    year={2026},
    eprint={2603.20461},
    archivePrefix={arXiv},
    url={https://arxiv.org/abs/2603.20461}
  }
---

This paper studies the inverse problem for neural networks: given a class, find the input images that the network assigns to it.

It presents two general methods. One of them works backwards through the network, inverting one layer at a time and adding random vectors from the null space of each linear layer. The methods apply to transformers and to sequential networks built from linear layers.

The images they produce look random but receive near-perfect classification scores, which exposes vulnerabilities in the networks.
