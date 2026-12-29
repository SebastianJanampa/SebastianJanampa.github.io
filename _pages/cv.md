---
layout: site
title: "CV"
permalink: /cv/
description: "Curriculum vitae of Sebastian Janampa, PhD student in computer engineering at the University of New Mexico."
redirect_from:
  - /resume
---
<div class="wrap cv rows" markdown="1">
<div class="cvhead"><h1>Curriculum vitae</h1><button class="btn line" type="button" data-print>Print or save as PDF</button></div>
<p class="meta">{{ site.author.location }} | <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a> | <a href="{{ site.url }}">sebastianjanampa.github.io</a> | <a href="https://github.com/{{ site.author.github }}">github.com/{{ site.author.github }}</a></p>

## Education

* **PhD, Computer Engineering.** The University of New Mexico (USA). 2023 to present
* **MSc, Computer Engineering.** The University of New Mexico (USA). 2021 to 2023
* **Exchange program, Electrical Engineering.** Instituto Tecnológico de Buenos Aires (Argentina). 2021
* **BSc, Bioengineering.** Universidad de Ingeniería y Tecnología (Peru). 2017 to 2021

## Work experience

* **Intern, Lerner Research Institute, Cleveland Clinic.** March to August 2020. Segmented magnetic resonance images of the leg with Slicer3D and used Python to identify the moment the femur hits the tibia.
* **Technical editor, CHECK (Peruvian start-up).** January to March 2020. Checked and created the theory and exercises for math lessons.

## Publications

{% assign papers = site.publications | sort: "date" | reverse %}
{% include site/publist.html papers=papers %}

## Open-source software

<ul>{% assign soft = papers | where_exp: "p", "p.repo" %}{% for p in soft %}<li><a href="https://github.com/SebastianJanampa/{{ p.repo }}">{{ p.short }}</a>: {{ p.summary }}</li>{% endfor %}{% for t in site.data.tools %}<li><a href="https://github.com/SebastianJanampa/{{ t.repo }}">{{ t.short }}</a>: {{ t.summary }}</li>{% endfor %}</ul>

## Teaching and mentoring

<ul>{% assign courses = site.teaching | sort: "date" | reverse %}{% for c in courses %}<li><b>{{ c.title }}.</b> {{ c.venue }}. {{ c.period }}</li>{% endfor %}</ul>

## Skills

* **Programming:** Python (PyTorch, TensorFlow, Keras, OpenCV), MATLAB, C
* **Languages:** Spanish and English

## Honors

* NSF ESTRELLA project to integrate Python coding with middle-school mathematics
* International Amigo Scholarship, USA, 2021
* 1st place in DemoDay UTEC, Best Scientific Initiation, Peru, 2019
* UTEC Scholarship, Peru, 2018
</div>
