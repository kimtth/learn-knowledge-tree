# Knowledge Tree

> 🌐 [Website](https://kimtth.github.io/learn-knowledge-tree-anything/)🔹Part of [Cosmopedia](https://github.com/kimtth/learn-cosmopedia-dist), a multilingual concise encyclopedia project.

Knowledge Tree maps how ideas developed and thinkers influenced one another over time in one chart per subject, with related people, buildings, artworks, and Wikipedia links in multiple languages.

<div align="center">

[Watch or download the MP4 demo](screenshots/knowledge-tree-demo.mp4) · Browse the 56-subject dropdown, explore five periods of computing history, and preview four languages.

<table>
  <tr>
    <th align="center"><div align="center">English</div></th>
    <th align="center"><div align="center">Korean<br>(한국어)</div></th>
    <th align="center"><div align="center">Japanese<br>(日本語)</div></th>
    <th align="center"><div align="center">Simplified Chinese<br>(简体中文)</div></th>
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

1\) Academic Disciplines, 2) Archaeology, 3) Architecture, 4) Art Styles, 5) Biology, 6) Buddhist Thought, 7) Chemistry, 8) Chinese Thought, 9) Cinema, 10) Computer Science, 11) Cultural Anthropology, 12) Economics, 13) Educational Theory, 14) Engineering, 15) Geography, 16) Historiography, 17) Indian Philosophy, 18) Islamic Philosophy, 19) Japanese Cinema, 20) Korean Thought, 21) Legal Scholarship, 22) Linguistics, 23) Literature, 24) Management Studies, 25) Mathematics, 26) Medicine, 27) Modern and Contemporary Japanese Literature, 28) Modern Biology, 29) Music, 30) Myth Studies, 31) Photography, 32) Physics, 33) Political Science, 34) Psychoanalysis, 35) Psychology, 36) Religious Studies, 37) Statistics, 38) Western Philosophy, 39) Bible, 40) Greek and Roman Mythology, 41) Sociology, 42) Theatre, 43) Astronomy, 44) Dance, 45) Geology, 46) Geologic Time Scale, 47) Logic, 48) Philosophy of Science, 49) Military Strategy, 50) International Relations, 51) Art History, 52) Christian Theology, 53) Language Families, 54) Tree of Life, 55) Christian Denominations, 56) Chinese Dynasties, 57) Neuroscience, 58) Engineering Mathematics, 59) World History.

- **Inspiration:** The project was inspired by [*Botong-ui Gyoyang*](https://books.google.com/books?vid=ISBN9791155401170) (ISBN 9791155401170), [*Gakumon no Shikumi Jiten*](https://ci.nii.ac.jp/ncid/BB21129196) (ISBN 9784534053688), [*The Knowledge Web*](https://www.simonandschuster.com/books/The-Knowledge-Web/James-Burke/9780684859354) [(web-ui)](https://github.com/knowledge-web/kweb-ui) (ISBN 9780684859354).
- **Chart data:** Wikipedia and other cited references were used to revise and expand the charts and to develop nine additional charts: Bible, Buddhist Thought, Chinese Thought, Computer Science, Greek and Roman Mythology, Indian Philosophy, Islamic Philosophy, Korean Thought, and Modern Biology.
- **Images:** Portraits and artwork thumbnails come from Wikimedia Commons via Wikidata.

## Try it

If `viewer/img/` is missing, extract [`sources/img.zip`](sources/img.zip) into `viewer/`. Then open [`viewer/index.html`](viewer/index.html) in a browser. See the [viewer README](viewer/README.md) for setup details.

## Publish on GitHub Pages

Commit and push `main` with the extracted `viewer/img/` folder. In the repository's **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.

The root `index.html` redirects visitors to the viewer. `.nojekyll` keeps GitHub Pages from processing the site with Jekyll, so it serves `viewer/data/_index.js` as-is.

The viewer uses prebuilt data in `viewer/data/` and does not need `sources/` to deploy or run. The chart sources, correction records, and people metadata live in `sources/`.

## Contributing

To add a new tree, use the [`generate-knowledge-tree`](.github/skills/generate-knowledge-tree/SKILL.md) agent skill with GitHub Copilot or another agent that supports skills. For example:

> Use the generate-knowledge-tree skill to add a knowledge tree of astronomy.

The skill researches the subject on Wikipedia and writes the chart as Mermaid in `sources/consolidated/<locale>/` in English, Korean, Japanese, and Simplified Chinese. It links people and works to Wikidata, adds freely licensed thumbnails to `sources/img.zip` and `viewer/credits.html`, and builds the viewer data. Its scripts need only Node.js 18 or later. Before you open a pull request, check the new chart in the viewer in each language.
