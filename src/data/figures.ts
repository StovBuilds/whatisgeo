// Diagrams placed on a guide's PAGE, next to one of its headings. They are not lines of the served .md, so they get no
// line number (src/lib/linefile.ts renders them as an unnumbered row and fails the build if the heading is missing).
// Rules: inline SVG on theme tokens (styles in src/styles/linefile.css, "figures"); words come from the guide's own
// text; no numbers that are not in the guide. A diagram never replaces text: the guide reads complete without it.
import type { Figure } from '../lib/linefile';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = (md: string) => md.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[`*_]/g, '').trim();

/** The guide's own "## Step N: …" headings as a five-node flow. Each node links to its heading's line. */
function stepFlow(lines: string[]) {
  const steps = lines.flatMap((l, i) => { const m = /^## Step (\d+): (.*)$/.exec(l.trim()); return m ? [{ n: m[1], text: plain(m[2]), line: i + 1 }] : []; });
  if (steps.length < 2) throw new Error('stepFlow: the guide has no "## Step N: …" headings');
  const items = steps.map((s, i) => `<li class="lf-flow__step"><span class="lf-flow__track" aria-hidden="true"><svg class="lf-flow__node" viewBox="0 0 36 36" width="36" height="36" focusable="false"><circle cx="18" cy="18" r="16.5"/><text x="18" y="18" text-anchor="middle" dominant-baseline="central">${esc(s.n)}</text></svg>${i < steps.length - 1 ? '<span class="lf-flow__line"></span><svg class="lf-flow__head" viewBox="0 0 8 10" width="8" height="10" focusable="false"><path d="M1 1l6 4-6 4"/></svg>' : ''}</span><a class="lf-flow__t" href="#L${s.line}"><span class="ds-sr-only">Step ${esc(s.n)}: </span>${esc(s.text)}</a></li>`).join('');
  return `<ol class="lf-flow" aria-label="The ${steps.length} steps in order">${items}</ol><figcaption class="lf-fig__cap">The ${steps.length === 5 ? 'five' : steps.length} steps below, in order. Each one links to its section.</figcaption>`;
}

const results = [0, 1, 2, 3, 4, 5].map(i => { const y = 62 + i * 33, w = [168, 196, 150, 184, 160, 176][i], mine = i === 2;
  return `${mine ? `<rect class="fg-hl" x="12" y="${y - 9}" width="336" height="31" rx="6"/>` : ''}<rect class="${mine ? 'fg-link fg-link--on' : 'fg-link'}" x="20" y="${y}" width="${w}" height="7" rx="3.5"/><rect class="fg-line" x="20" y="${y + 13}" width="${mine ? 190 : 268}" height="5" rx="2.5"/>${mine ? `<text class="fg-on" x="338" y="${y + 11}" text-anchor="end">your page</text>` : ''}`; }).join('');
const bar = '<rect class="fg-frame" x="1" y="1" width="358" height="268" rx="10"/><rect class="fg-bar" x="20" y="18" width="320" height="26" rx="13"/><circle class="fg-glass" cx="36" cy="30" r="4.5"/><path class="fg-glass" d="M39.5 33.5l3.5 3.5"/><rect class="fg-line" x="52" y="27" width="120" height="6" rx="3"/>';
const answerLines = [[32, 92, 280], [32, 106, 250], [32, 120, 292], [32, 134, 214], [32, 148, 268], [32, 162, 120]].map(([x, y, w]) => `<rect class="fg-line" x="${x}" y="${y}" width="${w}" height="5" rx="2.5"/>`).join('');

/** SEO's ranked list beside GEO's one written answer. Concept only: no figures, words from the guide's section. */
function listVsAnswer() {
  const seo = `<svg class="lf-vs__svg" viewBox="0 0 360 270" role="img" focusable="false" aria-label="A search results page: a query at the top and a list of results below it. One result in the list is marked as your page.">${bar}${results}</svg>`;
  const geo = `<svg class="lf-vs__svg" viewBox="0 0 360 270" role="img" focusable="false" aria-label="An AI answer: a query at the top, then one written answer with a short row of sources under it. One source is marked as your page. A page drawn with a dashed outline is left out of the answer.">${bar}
<rect class="fg-card" x="20" y="58" width="320" height="122" rx="8"/><text class="fg-mute" x="32" y="79">one written answer</text>${answerLines}
<rect class="fg-chip fg-chip--on" x="288" y="103.5" width="18" height="10" rx="5"/><rect class="fg-chip" x="252" y="131.5" width="18" height="10" rx="5"/>
<rect class="fg-src" x="20" y="192" width="100" height="26" rx="6"/><rect class="fg-line" x="32" y="202.5" width="64" height="5" rx="2.5"/>
<rect class="fg-hl" x="130" y="192" width="100" height="26" rx="6"/><text class="fg-on" x="180" y="209.5" text-anchor="middle">your page</text>
<rect class="fg-src" x="240" y="192" width="100" height="26" rx="6"/><rect class="fg-line" x="252" y="202.5" width="56" height="5" rx="2.5"/>
<rect class="fg-out" x="20" y="230" width="100" height="26" rx="6"/><text class="fg-mute" x="70" y="247.5" text-anchor="middle">left out</text><text class="fg-mute" x="132" y="247.5">a page the answer does not include</text></svg>`;
  return `<div class="lf-vs"><div class="lf-vs__p"><p class="lf-vs__h">SEO aims at ranking</p>${seo}<p class="lf-vs__s">The engine shows a list, and the reader chooses.</p></div><div class="lf-vs__p"><p class="lf-vs__h">GEO aims at inclusion</p>${geo}<p class="lf-vs__s">The engine gathers sources and writes an answer. It does more of the choosing.</p></div></div><figcaption class="lf-fig__cap">A sketch of the two goals, not a screenshot of any product. Underneath both sit mostly the same foundations.</figcaption>`;
}

export const figures: Record<string, Figure[]> = {
  'how-to-measure-ai-visibility': [{ heading: 'Step 1: Build a fixed prompt set from real buyer questions', where: 'before', label: 'Diagram: the five steps', render: stepFlow }],
  'geo-vs-seo': [{ heading: 'What SEO aims at, and what GEO aims at', where: 'after', label: 'Diagram: a ranked list beside one written answer', render: listVsAnswer }],
};
