---
name: generate-knowledge-tree
description: Research a subject and add a Wikipedia-grounded knowledge tree to this repository's viewer, written as Mermaid in English, Korean, Japanese and Simplified Chinese, with Wikidata-linked portraits and credits. Use when asked to add, create or expand a knowledge tree or subject chart.
---

# Add a knowledge tree

A tree is one Mermaid file per language in `sources/consolidated/<locale>/`, built into
`viewer/data/`. Follow the existing charts exactly; do not invent new formats or folders.
Model new charts on `sources/consolidated/en-US/Buddhist Thought.md` and `Bible.md`.

## 1. Scope

- Check `viewer/data/_index.js` for an existing subject first; extend rather than duplicate.
- Plan 4–6 groups (periods, regions or phases) and about 25–45 nodes. Prefer people and
  works with Wikipedia articles; use text nodes for movements, schools, texts and events.

## 2. Research and grounding

- Read the actual Wikipedia articles (overview, "History of …", and each important node);
  search results and memory are not evidence. The Wikipedia REST summary
  (`https://en.wikipedia.org/api/rest_v1/page/summary/<Title>`) or
  `action=query&prop=extracts&exintro` is a quick way to check a specific claim.
- Every date, attribution and edge must be supported by a source you read. Use a solid
  line only for relations the sources describe. Use a dotted line for relations added from
  context, and never for a guess. Leave out anything unsupported.
- Mark uncertainty the way existing charts do: `?`, `c.`, centuries, "(debated)",
  "traditionally attributed".
- Myth, scripture and legend: keep narrative order separate from historical chronology.
  Give narrative figures no life dates, and say so in a comment. Represent religious
  traditions neutrally, and note canon differences.

## 3. Write the English chart

`sources/consolidated/en-US/<Name>.md`:

````
```mermaid
---
title: History of <Name> (Complete)
---
%% source: en.wikipedia "<Article>"; en.wikipedia "<Article>"
%% Reference: https://en.wikipedia.org/wiki/<Article>
%% The chart is grouped into N parts. Solid lines are relations described in the sources. Dotted lines are not described directly in the sources. They were added from context and research.
flowchart TB
    subgraph P1["<Group label> (<period>)"]
        NodeId["<First line: name (dates)><br/>key idea · work · fact"]
    end

    A --> B -->|"label"| C
    A & B -.->|"label"| D
```
````

- The `%% source:` line identifies the chart across languages; it must be identical in
  every translation. Add one `%% Reference:` line per article used.
- Node IDs: ASCII letters, digits and `_`. Every node belongs to one subgraph (no nesting).
- First label line = the name the viewer searches on Wikipedia, e.g. `Ovid` or
  `Jerome (347–420)`. English dates use `–`; Korean and Japanese use `~` and `BC 700?`.
- Edges: `-->`, `---`, `-.->`, `-.-`, `==>`, optional `|"label"|`, `&` lists and chains.
- Keep labels short; existing cards are 270–320 px wide.

## 4. Translate

Create `ko-KR/<Korean name>.md`, `ja-JP/<Japanese name>.md` and `zh-CN/<Chinese name>.md`
with the **same node IDs, groups, edges and `%% source:` line**. Translate the title in the
existing style (`<X>의 흐름 (전체)`, `<X>の歴史 (全体)`, `<X>史（完整脉络）`) and the comment
prefixes (`참고:`, `参考:`, `参考资料：`). The file name is the subject name in the dropdown.
Reuse existing localized names: search `sources/people.json` `lines` for a person's QID.

## 5. People, works and images

Images come only from Wikidata/Commons under public domain, CC0, CC BY or CC BY-SA.
`sources/people.json` maps each node's first label line to a Wikidata QID (`lines`),
stores metadata (`people`), and lists QIDs that are buildings or artworks (`works`).

1. For each person or work node, find the QID whose English Wikipedia sitelink is the
   intended article (`wbgetentities&sites=enwiki&titles=<Title>`). Check that the entity
   is right; do not guess. Reuse an existing first line from `lines` when the person is
   already mapped, so the existing portrait is reused.
2. Write a map file (outside the repo) and run the fetcher on the English chart:

   ```json
   { "lines": { "Ovid": "Q7198", "The Birth of Venus (mid-1480s)": "Q151047" }, "works": ["Q151047"] }
   ```

   ```powershell
   node .github\skills\generate-knowledge-tree\scripts\fetch-people.cjs --map <map.json> "sources\consolidated\en-US\<Name>.md"
   ```

   It appends the mappings and new `people` records, downloads 120 px JPEG thumbnails
   to `viewer/img/`, and adds them to `sources/img.zip`. Items with no free image remain
   text nodes. Translated charts fall back to the English node's QID by node ID, so only
   English lines need mapping. If `viewer/img/` is missing, extract `sources/img.zip` first.

## 6. Build

```powershell
node .github\skills\generate-knowledge-tree\scripts\build-viewer-data.cjs `
  "sources\consolidated\en-US\<Name>.md" "sources\consolidated\ko-KR\<…>.md" `
  "sources\consolidated\ja-JP\<…>.md" "sources\consolidated\zh-CN\<…>.md"
```

This writes `viewer/data/consolidated_<locale>_<Name>.js` (fixed ELK layout; the zh-CN slug
uses the English name). It adds entries to `_index.js` / `_index_zh_CN.js`, adds
`KT_PEOPLE` records, and adds `credits.html` rows. Re-run it after any edit to a chart
or `people.json`. The scripts need only Node.js 18 or later.

## 7. Verify and finish

- Open `viewer/index.html#d=<slug>` for every language. Check that no cards or groups
  overlap, labels stay inside their cards, and portraits load. Switching language should
  keep the same chart. Click a few nodes to check the Wikipedia link and the image license.
- Re-read the chart against the sources for dates, directions of arrows and solid versus
  dotted lines.
- Append the subject to the numbered list in `README.md`. Do not add other commentary.
- Commit the Mermaid sources, `people.json`, `img.zip`, `credits.html` and `viewer/data/`.
