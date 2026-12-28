# sebastianjanampa.github.io

Personal website, built with Jekyll and GitHub Pages.

| To change | Edit |
| --- | --- |
| A paper or project page | one file in `_publications/` |
| Tools without a paper | `_data/tools.yml` |
| News (the first item shows on the home page) | `_data/news.yml` |
| Teaching | `_teaching/` |
| Home, About and CV | `_pages/home.html`, `_pages/about.md`, `_pages/cv.md` |
| Photo | `images/profile_round.jpg` (square) |

To add a paper, copy a file in `_publications/`, for example `lrx-asd.md`, and change its fields.
It then appears in the publications list and the CV. Add `weight` (its position) to give it a card on
the Projects page. If the topic is new, add it to the filter list in `_pages/projects.html`.

GitHub stars refresh by themselves. The `stars` field is only the fallback.

The detections in `_includes/figures/` are outputs of the released LINEA, DT-LSD, SOFI and DETRPose models.
