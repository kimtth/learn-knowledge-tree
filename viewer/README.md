# Knowledge Tree Viewer

A browser viewer for the [Knowledge Tree](../README.md) charts. Open `index.html` in a browser. No server is needed.

If `img/` is missing, unzip the portrait thumbnails from the repository root:

```powershell
Expand-Archive -LiteralPath sources\img.zip -DestinationPath viewer
```

## What you can do

- Pick a language (English, Korean, Japanese, or Simplified Chinese) and a subject. Switching the language keeps the same chart.
- Click a person, building or artwork. The side panel shows a short Wikipedia summary, the life years, and the image source and license.
- Use the diagram's horizontal and vertical scrollbars to move around. Zoom with the buttons or `Ctrl` + mouse wheel.
- Hover over a person to highlight the links.

## Where the data comes from

- Chart text: [`../sources/`](../sources).
- Simplified Chinese chart text is a prebuilt machine translation of the English charts. It uses the same dates, connections, images, and references, and does not require a translation service.
- Chinese node labels wrap between characters to avoid overlapping portraits.
- Generation inputs: [`date_corrections.json`](../sources/date_corrections.json), [`misprint_corrections.json`](../sources/misprint_corrections.json), and [`people.json`](../sources/people.json). The browser does not load these files.
- Portraits: Wikimedia Commons, linked through Wikidata. Only public-domain, CC0, CC BY and CC BY-SA images are used. `credits.html` lists the author and license of each image.
- In the source project, run `scripts/knowledge_tree/build_viewer.py` last when rebuilding the viewer data. This distribution uses the generated files in `data/` and does not need the lookup caches.

## Third-party code

Licenses are in `lib/`: Cytoscape.js and cytoscape-dagre (MIT), and elkjs (Eclipse Public License 2.0).
