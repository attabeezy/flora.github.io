# Flora: plants of Ghana in photographs

A static website of plants common in Ghana. The home page shows one photo per plant; clicking it opens that plant's collection.

No build step. Open `index.html`, or publish the repository root with GitHub Pages.

- `js/plants.js`: the plant list, texts and photo credits. Edit this to add or change plants.
- `images/<plant id>/`: `cover.webp` (4:5 home page crop), then `01.webp` and `01-thumb.webp`, `02.webp` and so on.
- `index.html` and `js/home.js`: home page, search and filters.
- `plant.html` and `js/plant.js`: collection page and full-screen viewer.

## Photo rights

All photos were taken in Ghana and come from the [iNaturalist open data set](https://github.com/inaturalist/inaturalist-open-data). They have been resized and some cropped. Each keeps its photographer's Creative Commons licence, shown on the plant page. Most are CC BY-NC, so **they may not be used commercially**; keep the credits in place.
