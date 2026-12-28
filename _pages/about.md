---
layout: site
title: "About"
permalink: /about/
description: "Sebastian Janampa is a PhD student in computer engineering at the University of New Mexico who works on transformers for computer vision."
redirect_from:
  - /about.html
---
<div class="wrap about">
  <div class="intro">
    <img src="{{ '/images/profile_round.jpg' | relative_url }}" width="240" height="240" alt="Sebastian Janampa">
    <div>
      <h1>About me</h1>
      <p class="lead">I am a PhD student in computer engineering at the University of New Mexico, supervised by <a href="https://scholar.google.com/citations?user=QjpKRaAAAAAJ&hl=en">Dr. Marios Pattichis</a>.</p>
      <p>My research looks at videos of students working together in real classrooms: where each student is in 3D, and who is speaking. To get there I build fast transformer models that detect lines, calibrate cameras and estimate human poses. I enjoy reading new papers and the code behind them.</p>
      <p>Outside the lab I swim, which taught me discipline and consistency, and I dance salsa, which taught me not to be nervous.</p>
    </div>
  </div>
  <h2>From Lima to Albuquerque</h2>
  <ol class="path">{% for p in site.data.path %}<li><b>{{ p.place }}</b>{{ p.what }}<span>{{ p.when }}</span></li>{% endfor %}</ol>
  <h2 id="news">News</h2>
  <dl class="news">{% for n in site.data.news %}<dt>{{ n.date }}</dt><dd><a href="{% if n.url contains '://' %}{{ n.url }}{% else %}{{ n.url | relative_url }}{% endif %}">{{ n.text }}</a></dd>{% endfor %}</dl>
</div>
