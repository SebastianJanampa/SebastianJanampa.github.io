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
| Colours, type and spacing | the first block of `assets/site/site.css` |

To add a paper, copy a file in `_publications/`, for example `lrx-asd.md`, and change its fields.
It then appears in the publications list and the CV. Add `weight` (its position) to give it a card on
the Projects page. If the topic is new, add it to the filter list in `_pages/projects.html`.

## Input and output pictures

A project with `figures` gets the slider on its page (drag, click or use the arrow keys to compare the
photo with the model output) and the Input / Output switch on its card. Each figure needs:

- `name`, `w`, `h`, `alt`, `caption`
- the photo at `images/projects/<name>.jpg`
- the output, as one of:
  - a drawing at `_includes/figures/<name>.svg`: SVG shapes in the photo's pixel coordinates, without the
    outer `<svg>` tag. Shapes are drawn as blue lines. Wrap them in `<g class="pt">` for end points,
    `<g class="ps">` for poses or `<g class="vt">` for thin lines, or give a path `class="hz"` for the red
    horizon. Copying an existing file is the easiest start. Or
  - a second image at `images/projects/<name>-out.jpg`, with `out: "what it shows"` in the figure

With more than one figure, small photos under the slider switch between them.
Give all figures of one project the same proportion of `w` to `h`; the page is laid out for the first one.

A project without figures can show one `picture`, or nothing. For a picture add `picture_w` and `picture_h`
(its size in pixels, so the page does not move while it loads) and `picture_alt` (what it shows). A landscape
picture works best. For a diagram drawn on white add `picture_fit: contain`, as in `lrx-asd.md`.

Add `stars: <number>` to show a star count. The number refreshes by itself; yours is the fallback until
GitHub answers.

The detections in `_includes/figures/` are outputs of the released LINEA, DT-LSD, SOFI and DETRPose models.
