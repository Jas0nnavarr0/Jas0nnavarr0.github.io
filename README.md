# Jas0nnavarr0.github.io

Personal portfolio site for Jason T. Navarro. Open `index.html` in a browser to view the homepage; it is a static site and has no build step.

## File guide

- `index.html` is the current self-contained homepage. It includes the page markup, styles, portfolio data, and JavaScript for rendering projects, experience, education, and the project-detail view.
- `styles.css` is a separate stylesheet for a split-file version of the site. The current `index.html` does not load it.
- `data.js` contains project, experience, and education data for the split-file version. The current `index.html` has its own copy of this data inline.
- `script.js` contains shared rendering and interaction code for the split-file version. It expects a `project-ledger` element, while the current homepage uses `projects-list`, and the current `index.html` does not load this script.
- `project.html` and `project (1).html` are identical project-detail page templates. They reference `../styles.css`, `../data.js`, and `project.js`, which do not match the files and folders currently present at the repository root.
- `project (1).js` contains the project-detail rendering logic for the split-file version. It expects to live at `projects/project.js` beside `projects/project.html`; that folder is not present in this checkout, and the templates do not load this filename.
- `.nojekyll` tells GitHub Pages not to apply Jekyll processing.

## Where to edit content

For the page that currently runs, edit the content and behavior embedded in `index.html`. The separate `data.js`, `script.js`, stylesheet, and project templates are not wired into that homepage in their current locations.
