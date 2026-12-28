---
title: "LINEA: Fast and Accurate Line Detection Using Scalable Transformers"
short: "LINEA"
authors: "Sebastian Janampa, Marios Pattichis"
collection: publications
permalink: /publication/linea
date: 2025-09-14
venue: "IEEE International Conference on Image Processing (ICIP) 2025"
venue_short: "ICIP 2025"
topic: "Line detection"
weight: 3
summary: "Fast line detection with a new attention mechanism, and no attention pretraining on large datasets."
paperurl: https://arxiv.org/abs/2505.16264
demo: https://huggingface.co/spaces/SebasJanampa/LINEA
colab: https://colab.research.google.com/github/SebastianJanampa/LINEA/blob/master/LINEA_tutorial.ipynb
repo: LINEA
stars: 93
figures:
  - name: linea-hall
    w: 640
    h: 480
    alt: "A glass-walled hallway with the detected line segments drawn on top"
    caption: "Example photo from the project repository, processed with the released model."
  - name: linea-building
    w: 640
    h: 480
    alt: "An office building with the detected line segments drawn on top"
    caption: "Example photo from the project repository, processed with the released model."
numbers:
  - value: "2.5 ms"
    label: "per image (LINEA-N, RTX A5500)"
  - value: "3.9 M"
    label: "parameters in the smallest model"
  - value: "67.9 sAP10"
    label: "on Wireframe (LINEA-L)"
bibtex: |
  @misc{janampa2025linea,
    title={LINEA: Fast and Accurate Line Detection Using Scalable Transformers},
    author={Sebastian Janampa and Marios Pattichis},
    year={2025},
    eprint={2505.16264},
    archivePrefix={arXiv},
    primaryClass={cs.CV},
    url={https://arxiv.org/abs/2505.16264}
  }
---

Line detection is a basic digital image processing operation used by higher-level processing methods. 
Recently, transformer-based methods for line detection have proven to be more accurate than methods based on CNNs, at the expense of significantly lower inference speeds. 
As a result, video analysis methods that require low latencies cannot benefit from current transformer-based methods for line detection. 
In addition, current transformer-based models require pretraining attention mechanisms on large datasets (e.g., COCO or Object360). 
This paper develops a new transformer-based method that is significantly faster without requiring pretraining the attention mechanism on large datasets. 
We eliminate the need to pre-train the attention mechanism using a new mechanism, Deformable Line Attention (DLA). 
We use the term LINEA to refer to our new transformer-based method based on DLA. 
Extensive experiments show that LINEA is significantly faster and outperforms previous models on sAP in out-of-distribution dataset testing.
