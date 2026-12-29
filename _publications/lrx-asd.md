---
title: "Active Speaker Detection in Crowded Collaborative Classroom Environments"
short: "LRX-ASD"
authors: "Sebastian Janampa, Wenjing Shi, Sylvia Celedón-Pattichis, Marios Pattichis"
collection: publications
permalink: /publication/lrx-asd
date: 2026-12-03
venue: "Asilomar Conference on Signals, Systems, and Computers, 2026 (to appear)"
venue_short: "Asilomar 2026"
topic: "Speaker detection"
weight: 2
summary: "Works out who is speaking in a noisy classroom, with a very small model and a new dataset of real classrooms."
paperurl: https://arxiv.org/abs/2612.11818
repo: LRX-ASD
picture: /images/projects/lrx-asd.png
picture_fit: contain
picture_w: 1327
picture_h: 447
picture_alt: "Diagram of LRX-ASD: a video encoder and an audio encoder feed a fusion module, a detector and a classifier"
numbers:
  - value: "0.50 M"
    label: "parameters, 40% fewer than LR-ASD"
  - value: "1.8 M"
    label: "faces in the new CLASD classroom dataset"
  - value: "3 of 4"
    label: "classroom videos where it beats all compared methods"
bibtex: |
  @inproceedings{janampa2026lrxasd,
    title     = {Active Speaker Detection in Crowded Collaborative Classroom Environments},
    author    = {Janampa, Sebastian and Shi, Wenjing and Celedon-Pattichis, Sylvia and Pattichis, Marios},
    booktitle = {Asilomar Conference on Signals, Systems, and Computers},
    year      = {2026}
  }
---

Active speaker detection decides, for every video frame, whether a person is speaking. Real collaborative classrooms make this very hard: several small groups talk at once, so each microphone picks up 20 to 25 speakers, and most faces are partly hidden or not visible.

This paper introduces two things:

* **CLASD**, a dataset from real classrooms with 2.5 hours of ground truth and 1.8 M faces.
* **LRX-ASD**, a lightweight model with 0.50 M parameters. It uses 55% fewer operations than LR-ASD and stays competitive on the AVA-ActiveSpeaker and Columbia benchmarks.

The repository also includes the TalkNet, Light-ASD and LR-ASD baselines behind the same interface.
