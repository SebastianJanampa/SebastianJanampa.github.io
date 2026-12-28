---
title: "DETRPose: Real-Time End-to-End Multi-Person Pose Estimation via Modified Transformer Decoder and Novel Denoising Keypoints"
short: "DETRPose"
authors: "Sebastian Janampa, Marios Pattichis"
collection: publications
permalink: /publication/detrpose
date: 2026-09-17
venue: "European Conference on Computer Vision (ECCV) 2026"
venue_short: "ECCV 2026"
topic: "Human pose"
weight: 1
summary: "Finds the pose of everyone in an image, in real time. The first real-time end-to-end transformer for this task."
paperurl: https://arxiv.org/abs/2506.13027
demo: https://huggingface.co/spaces/SebasJanampa/DETRPose
colab: https://colab.research.google.com/github/SebastianJanampa/DETRPose/blob/main/DETRPose_tutorial.ipynb
repo: DETRPose
stars: 119
figures:
  - name: detrpose-baseball
    w: 640
    h: 480
    alt: "A baseball batter, catcher, umpire and pitcher with their estimated skeletons drawn on top"
    caption: "Example photo from the project repository, processed with the released model."
numbers:
  - value: "72.5 AP"
    label: "on COCO val2017 (DETRPose-L)"
  - value: "9.5 ms"
    label: "per image (DETRPose-L)"
  - value: "2.8 ms"
    label: "per image (DETRPose-N, 4.1 M parameters)"
bibtex: |
  @misc{janampa2026detrpose,
    title={DETRPose: Real-Time End-to-End Multi-Person Pose Estimation via Modified Transformer Decoder and Novel Denoising Keypoints},
    author={Sebastian Janampa and Marios Pattichis},
    year={2026},
    eprint={2506.13027},
    archivePrefix={arXiv},
    primaryClass={cs.CV},
    url={https://arxiv.org/abs/2506.13027}
  }
---

DETRPose is the first real-time end-to-end transformer model for multi-person pose estimation, tested on the COCO and CrowdPose datasets.

It introduces a denoising technique designed for poses, which uses the Object Keypoint Similarity (OKS) metric to create positive and negative queries. It also adds a new classification head and classification loss, which are variations of the LQE head and the varifocal loss used in D-FINE.

There are five model sizes, from 4.1 M to 73.3 M parameters. All are available on GitHub and Hugging Face.
