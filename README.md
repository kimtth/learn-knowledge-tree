# Knowledge Tree

> 🌐 [Website](https://kimtth.github.io/learn-knowledge-tree/)🔹Part of [Cosmopedia](https://github.com/kimtth/learn-cosmopedia-dist), a multilingual concise encyclopedia project.

Knowledge Tree maps how ideas developed and thinkers influenced one another over time in one chart per subject, with related people, buildings, artworks, and Wikipedia links in multiple languages.

<div align="center">

[Watch or download the MP4 demo](screenshots/knowledge-tree-demo.mp4) · Browse the 38-subject dropdown, explore five periods of computing history, and preview four languages.

<table>
  <tr>
    <th align="center">English</th>
    <th align="center">Korean (한국어)</th>
    <th align="center">Japanese (日本語)</th>
    <th align="center">Simplified Chinese (简体中文)</th>
  </tr>
  <tr>
    <td align="center"><a href="screenshots/01-viewer-english.png"><img src="screenshots/01-viewer-english.png" alt="English viewer showing Ada Lovelace's details" width="262"></a></td>
    <td align="center"><a href="screenshots/02-viewer-korean.png"><img src="screenshots/02-viewer-korean.png" alt="Korean viewer showing Alan Turing's details" width="262"></a></td>
    <td align="center"><a href="screenshots/03-viewer-japanese.png"><img src="screenshots/03-viewer-japanese.png" alt="Japanese viewer showing Hayao Miyazaki's details in the Japanese cinema tree" width="262"></a></td>
    <td align="center"><a href="screenshots/04-viewer-chinese.png"><img src="screenshots/04-viewer-chinese.png" alt="Simplified Chinese viewer showing portraits and Confucius's details in the Chinese thought tree" width="262"></a></td>
  </tr>
</table>

<a href="screenshots/05-viewer-tree-depth.png">A full tree</a> can be deep. This one spans five periods, from Pascal to large language models.
</div>

## Explore a chart

For example, the computer science chart connects Jacquard's punched-card loom to Babbage's Analytical Engine, then to Ada Lovelace's notes on the machine. The timeline shows when each appeared. The links show how a technique from weaving became part of a design for a general-purpose computer.

Solid lines mark source-documented connections; dotted lines mark researched or inferred connections.

Hover over a person to highlight connections; select a person, building, or artwork for details and Wikipedia links. Switch languages without losing your place.

## Subjects & Sources

Academic Disciplines, Archaeology, Architecture, Art Styles, Biology, Buddhist Thought, Chemistry, Chinese Thought, Cinema, Computer Science, Cultural Anthropology, Economics, Educational Theory, Engineering, Geography, Historiography, Indian Philosophy, Islamic Philosophy, Japanese Cinema, Korean Thought, Legal Scholarship, Linguistics, Literature, Management Studies, Mathematics, Medicine, Modern and Contemporary Japanese Literature, Modern Biology, Music, Myth Studies, Photography, Physics, Political Science, Psychoanalysis, Psychology, Religious Studies, Statistics and Western Philosophy.

- **Inspiration:** The project was inspired by [*Botong-ui Gyoyang*](https://books.google.com/books?vid=ISBN9791155401170) (ISBN 9791155401170), [*Gakumon no Shikumi Jiten*](https://ci.nii.ac.jp/ncid/BB21129196) (ISBN 9784534053688), [*The Knowledge Web*](https://www.simonandschuster.com/books/The-Knowledge-Web/James-Burke/9780684859354) [(web-ui)](https://github.com/knowledge-web/kweb-ui) (ISBN 9780684859354).
- **Chart data:** Wikipedia and other cited references were used to revise and expand the charts and to develop seven additional charts: Buddhist Thought, Chinese Thought, Computer Science, Indian Philosophy, Islamic Philosophy, Korean Thought, and Modern Biology.
- **Images:** Portraits and artwork thumbnails come from Wikimedia Commons via Wikidata.

## Try it

If `viewer/img/` is missing, extract [`sources/img.zip`](sources/img.zip) into `viewer/`. Then open [`viewer/index.html`](viewer/index.html) in a browser. See the [viewer README](viewer/README.md) for setup details.

## Publish on GitHub Pages

Commit and push `main` with the extracted `viewer/img/` folder. In the repository's **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.

The root `index.html` redirects visitors to the viewer. `.nojekyll` keeps GitHub Pages from processing the site with Jekyll, so it serves `viewer/data/_index.js` as-is.

The viewer uses prebuilt data in `viewer/data/` and does not need `sources/` to deploy or run. The chart sources, correction records, and people metadata live in `sources/`.
