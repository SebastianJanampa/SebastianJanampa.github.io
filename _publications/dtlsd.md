---
title: "DT-LSD: Deformable Transformer-based Line Segment Detection"
short: "DT-LSD"
authors: "Sebastian Janampa, Marios Pattichis"
collection: publications
permalink: /publication/dtlsd
date: 2025-02-28
venue: "IEEE/CVF Winter Conference on Applications of Computer Vision (WACV) 2025"
venue_short: "WACV 2025"
topic: "Line detection"
weight: 5
summary: "A line segment detector that speeds up training 34 times and outperforms CNN-based models."
paperurl: https://arxiv.org/abs/2411.13005
repo: DT-LSD
stars: 44
figures:
  - name: dtlsd-living-room
    w: 500
    h: 333
    alt: "A modern living room with the detected line segments and their endpoints drawn on top"
    caption: "Example photo from the project repository, processed with the released model."
  - name: dtlsd-kitchen
    w: 500
    h: 333
    alt: "A wooden kitchen with the detected line segments and their endpoints drawn on top"
    caption: "Example photo from the project repository, processed with the released model."
numbers:
  - value: "34×"
    label: "faster training with Line Contrastive DeNoising"
  - value: "71.7 sAP10"
    label: "on the Wireframe dataset"
  - value: "33.2 sAP10"
    label: "on the YorkUrban dataset"
bibtex: |
  @InProceedings{Janampa_2025_WACV,
    author    = {Janampa, Sebastian and Pattichis, Marios},
    title     = {DT-LSD: Deformable Transformer-Based Line Segment Detection},
    booktitle = {Proceedings of the Winter Conference on Applications of Computer Vision (WACV)},
    month     = {February},
    year      = {2025},
    pages     = {3477-3486}
  }
---

Line segment detection is a fundamental low-level task in computer vision, and improvements in this task can impact more advanced methods that depend on it. Most new methods developed for line segment detection are based on Convolutional Neural Networks (CNNs). Our paper seeks to address challenges that prevent the wider adoption of transformer-based methods for line segment detection. More specifically, we introduce a new model called Deformable Transformer-based Line Segment Detection (DT-LSD) that supports cross-scale interactions and can be trained quickly. This work proposes a novel Deformable Transformer-based Line Segment Detector (DT-LSD) that addresses LETR's drawbacks. For faster training, we introduce Line Contrastive DeNoising (LCDN), a technique that stabilizes the one-to-one matching process and speeds up training by 34×. We show that DT-LSD is faster and more accurate than its predecessor transformer-based model (LETR) and outperforms all CNN-based models in terms of accuracy. In the Wireframe dataset, DT-LSD achieves 71.7 for sAP10 and 73.9 for sAP15; while 33.2 for sAP10 and 35.1 for sAP15 in the YorkUrban dataset.
