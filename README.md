# aidenzhao.github.io

Source of Yuming Zhao's homepage, <https://aidenzhao.github.io>.

It is a plain static site with no build step. GitHub Pages serves the files as they are (the empty `.nojekyll` file turns Jekyll off), so a change is live about a minute after it reaches `master`.

## Editing

- `index.html` holds all the content. The comments above the Experience, News and Publications sections explain how to add an entry.
- `assets/css/style.css` holds the styles, for both the light and the dark theme.
- `assets/js/main.js` handles the dark-mode switch and the fade-in on scroll. The page reads fine without it.
- `assets/img/` holds the images the page uses: paper thumbnails in `papers/` (JPG, about 1280px wide), company logos in `logos/`, company tags in `tags/`.

To preview locally, run `python3 -m http.server 4173` in this folder and open <http://localhost:4173>.

## Older files

`images/`, `files/` and `paper/` are left from the previous version of the site, a Jekyll site based on academicpages (last commit `18af821`). The page no longer uses them. They stay so that existing links to those files keep working.
