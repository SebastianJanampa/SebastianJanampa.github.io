---
title: "SOFI: Multi-Scale Deformable Transformer for Camera Calibration with Enhanced Line Queries"
short: "SOFI"
authors: "Sebastian Janampa, Marios Pattichis"
collection: publications
permalink: /publication/sofi
date: 2024-11-28
venue: "35th British Machine Vision Conference (BMVC) 2024"
venue_short: "BMVC 2024"
topic: "Camera calibration"
weight: 4
summary: "Works out how a camera was held from one image, by finding the horizon and the zenith vanishing point."
paperurl: https://bmvc2024.org/proceedings/528
colab: https://colab.research.google.com/github/SebastianJanampa/SOFI/blob/main/online_demo.ipynb
repo: SOFI
stars: 5
figures:
  - name: sofi-street
    w: 640
    h: 480
    alt: "A street corner with the estimated horizon line and vertical directions drawn on top"
    caption: "Red: the estimated horizon. Blue: vertical directions, pointing to the estimated zenith."
  - name: sofi-brick
    w: 640
    h: 480
    alt: "A brick building with the estimated horizon line and vertical directions drawn on top"
    caption: "Red: the estimated horizon. Blue: vertical directions, pointing to the estimated zenith."
numbers:
  - value: "87.87%"
    label: "AUC on Google Street View"
  - value: "82.96%"
    label: "AUC on Holicity, a dataset it was not trained on"
bibtex: |
  @inproceedings{janampa2024sofi,
    title     = {SOFI: Multi-Scale Deformable Transformer for Camera Calibration with Enhanced Line Queries},
    author    = {Janampa, Sebastian and Pattichis, Marios},
    booktitle = {35th British Machine Vision Conference (BMVC)},
    year      = {2024},
    url       = {https://bmvc2024.org/proceedings/528}
  }
---

Camera calibration consists of estimating camera parameters such as the zenith vanishing point and horizon line. Estimating the camera parameters allows other tasks like 3D rendering, artificial reality effects, and object insertion in an image. Transformer-based models have provided promising results; however, they lack cross-scale interaction. In this work, we introduce multi-Scale defOrmable transFormer for camera calibratIon with enhanced line queries, SOFI. SOFI improves the line queries used in CTRL-C and MSCC by using both line content and line geometric features. Moreover, SOFI’s line queries allow transformer models to adopt the multi-scale deformable attention mechanism to promote cross-scale interaction between the feature maps produced by the backbone. SOFI outperforms existing methods on the Google Street View, Horizon Line in the Wild, and Holicity datasets while keeping a competitive inference speed.
