// Parser for the chart subset of Mermaid used in sources/consolidated/*.md.
const NODE = /^([A-Za-z][\w]*)\["((?:[^"\\]|\\.)*)"\]$/;
const EDGE = /\s*(<-->|<-\.->|<==>|-->|---|-\.->|-\.-|==>|===)\s*(?:\|"?((?:[^"|])*?)"?\|\s*)?/;

function unescape(label) {
  return label.replace(/<br\s*\/?>/gi, "\n").replace(/#(\d+);/g, (_, n) => String.fromCodePoint(+n));
}

function parseChart(text) {
  const body = text.replace(/\r\n/g, "\n").replace(/^```mermaid\n/, "").replace(/\n```\s*$/, "");
  const title = (body.match(/^---\ntitle:\s*(.+)\n---/) || [])[1];
  const comments = [], groups = [], nodes = [], edges = [];
  const ids = new Set();
  let group = null;
  for (const raw of body.split("\n")) {
    const line = raw.trim();
    if (!line || line === "---" || line.startsWith("title:") || /^flowchart\b/.test(line)) continue;
    if (line.startsWith("%%")) { comments.push(line.replace(/^%%\s?/, "")); continue; }
    const sub = line.match(/^subgraph\s+([A-Za-z]\w*)\["(.*)"\]$/);
    if (sub) {
      if (group) throw new Error(`nested subgraph ${sub[1]} is not supported`);
      group = { id: sub[1], label: unescape(sub[2]) };
      groups.push(group);
      continue;
    }
    if (line === "end") { group = null; continue; }
    const node = line.match(NODE);
    if (node) {
      if (ids.has(node[1])) throw new Error(`duplicate node ${node[1]}`);
      ids.add(node[1]);
      nodes.push({ id: node[1], label: unescape(node[2]), group: group && group.id });
      continue;
    }
    // A chain such as A --> B -->|"label"| C
    const parts = line.split(EDGE);
    if (parts.length < 4) throw new Error(`cannot parse line: ${line}`);
    // A & B --> C fans out to one edge per pair.
    const ends = (s) => s.split("&").map((x) => x.trim());
    for (let i = 0; i + 3 < parts.length; i += 3) {
      const [op, label] = [parts[i + 1], parts[i + 2]];
      for (const source of ends(parts[i])) {
        for (const target of ends(parts[i + 3])) {
          edges.push({
            source, target, label: label ? unescape(label.trim()) : "",
            dotted: op.includes("."), thick: op.includes("="),
            arrow: op.endsWith(">"), both: op.startsWith("<"),
          });
        }
      }
    }
  }
  for (const e of edges) {
    for (const id of [e.source, e.target]) if (!ids.has(id)) throw new Error(`edge refers to undefined node ${id}`);
  }
  return { title, comments, groups, nodes, edges };
}

module.exports = { parseChart };
