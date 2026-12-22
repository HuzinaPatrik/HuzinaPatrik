// Builds every SVG in ../assets and refreshes the generated blocks of ../README.md. Usage: npm run build
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assetBase, disciplines, profile, themes } from './content.mjs';
import { C, Doc, P, box, esc, measure, n, range, wrap } from './svg.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const W = 846; // the README column of a profile on a desktop
const CARD = 375; // two of these sit side by side from a 1200px window up, below that they stack
const PHONE = '@media (max-width:560px)'; // measured on the rendered image, not on the window

// ───────────────────────────── motion ─────────────────────────────

const inOut = 'cubic-bezier(.45,0,.55,1)';
const MOTION = {
  bob: `@keyframes bob{50%{transform:translateY(-14px)}}.bob{animation:bob 4.5s ${inOut} infinite}`,
  wave: `@keyframes wave{0%,100%{transform:translateY(12px)}50%{transform:translateY(-14px)}}.wave{animation:wave 3.6s ${inOut} infinite}`,
  led: '@keyframes led{0%,55%{opacity:1}60%,95%{opacity:.15}}.led{animation:led 1.4s linear infinite}',
  flow: '@keyframes flow{to{stroke-dashoffset:-60}}.flow{animation:flow 2s linear infinite}',
};
const motion = (...names) => names.map((k) => MOTION[k]).join('');
const moving = (name, delay, content) => `<g class="${name}" style="animation-delay:${n(-delay)}s">${content}</g>`;
const led = (from, to, colour, delay, duration, opacity = 1) =>
  `<path class="led" style="animation-delay:${n(-delay)}s;animation-duration:${n(duration)}s" d="M${from}L${to}" stroke="${colour}"${opacity < 1 ? ` stroke-opacity="${opacity}"` : ''} stroke-width="3"/>`;

// ───────────────────────────── hero: the stack ─────────────────────────────

const SLAB = 196;

function layers(t) {
  const wire = `M${P(28, 28)}L${P(28, 98)}L${P(98, 98)}L${P(98, 28)}L${P(168, 28)}M${P(98, 98)}L${P(98, 168)}L${P(28, 168)}M${P(98, 98)}L${P(168, 98)}L${P(168, 168)}`;
  const heights = [14, 26, 18, 34, 22, 12, 30, 16, 28, 20, 14, 24, 16, 30, 20, 26];
  return [
    ['Hardware', [16, 62, 108, 154].map((x, i) => box(x, 22, 0, 30, 152, 36, t.item)
      + range(3).map((k) => led(P(x + 5, 174, 27 - k * 9), P(x + 21, 174, 27 - k * 9), t.led, i * 0.37 + k * 0.51, 1 + ((i * 3 + k) % 5) * 0.27)).join('')).join('')],
    ['Network', `<path d="${wire}" fill="none" stroke="${t.line}" stroke-width="3"/><path class="flow" d="${wire}" fill="none" stroke="${t.accent[0]}" stroke-width="3" stroke-dasharray="14 46"/>`
      + [[28, 28], [168, 28], [28, 168], [98, 98], [168, 168]].map(([x, y], i) => (i === 3 ? box(x - 17, y - 17, 0, 34, 34, 18, t.accent) : box(x - 11, y - 11, 0, 22, 22, 12, t.item))).join('')],
    ['Data', [[22, 22], [108, 22], [22, 108], [108, 108]].map(([x, y], i) => range(3).map((k) => box(x, y, k * 13, 64, 64, 9, i === 3 && k === 2 ? t.accent : t.item)).join('')).join('')],
    ['Backend', heights.map((h, i) => { const r = i >> 2, c = i % 4; return moving('bob', (r + c) * 0.42, box(16 + c * 43, 16 + r * 43, 0, 33, 33, h, i === 5 || i === 12 ? t.accent : t.item)); }).join('')],
    ['Frontend', box(14, 14, 0, 168, 20, 8, t.strong) + moving('bob', 0.4, box(14, 46, 0, 104, 76, 12, t.accent)) + moving('bob', 1.3, box(130, 46, 0, 52, 34, 12, t.item))
      + moving('bob', 1.9, box(130, 88, 0, 52, 34, 12, t.item)) + range(3).map((i) => moving('bob', 2.4 + i * 0.5, box(14 + i * 58, 134, 0, 50, 46, 10, t.item))).join('')],
  ];
}

function hero(t) {
  const H = 570, doc = new Doc(W, H), cx = 574, middle = 292, open = 82, closed = 40;
  const ease = 'animation-timing-function:cubic-bezier(.7,0,.2,1)', edge = SLAB * C;
  doc.css = motion('bob', 'led', 'flow') + `.phone{display:none}${PHONE}{.phone{display:inline}.wide{display:none}.stack{transform:translateX(${n(W - cx - edge)}px)}}`;
  const stack = layers(t).map(([name, items], i) => {
    const y = middle + (2 - i) * open, lift = (2 - i) * (closed - open);
    doc.css += `@keyframes l${i}{0%,6%{transform:translateY(0);${ease}}24%,40%{transform:translateY(${lift}px);${ease}}60%,100%{transform:translateY(0)}}.l${i}{animation:l${i} 12s linear ${n(1.2 + i * 0.09)}s infinite}`;
    const slab = box(0, 0, -14, SLAB, SLAB, 14, t.slab) + `<path d="M${P(0, SLAB)}L${P(SLAB, SLAB)}L${P(SLAB, 0)}" fill="none" stroke="${t.edge}" stroke-width="1.2"/>`;
    const right = W - cx, tick = Math.min(edge + 24, right - measure('text', name, 17) - 8);
    const tag = `<g class="wide"><path d="M${n(edge + 6)} ${SLAB / 2}H${n(tick)}" stroke="${t.line}" stroke-width="1.5"/>${doc.text('text', name, right, SLAB / 2 + 6, 17, { fill: t.ink, anchor: 'end' })}</g>`;
    return `<g transform="translate(${cx} ${y - SLAB / 2})"><g class="l${i}">${slab}${items}${tag}</g></g>`;
  }).join('');
  const lockup = (size, lines, role, roleTop, roleStep) =>
    profile.name.split(' ').map((w, i) => doc.text('bold', w, 0, lines[i], size, { fill: t.ink, tracking: size * -0.034, ink: true })).join('')
    + profile.roles.map((r, i) => doc.text('text', r, 0, roleTop + i * roleStep, role, { fill: t.ink, ink: true })).join('');
  doc.body = `<g class="stack">${stack}</g><g class="wide">${lockup(118, [92, 194], 21, H - 84, 32)}</g><g class="phone">${lockup(158, [122, 260], 41, H - 124, 54)}</g>`;
  return doc;
}

// ───────────────────────────── section headings ─────────────────────────────

// each scene reports its footprint (w, d) and the height of its tallest part
const scenes = {
  // a page layout, extruded
  build: (t) => ({ w: 278, d: 132, top: 26, motion: ['bob'], body: box(-8, -8, -8, 286, 140, 8, t.slab) + box(0, 0, 0, 270, 18, 8, t.strong)
    + [[0, 28, 52, 96, 10], [62, 28, 128, 56, 16], [200, 28, 70, 56, 12], [62, 94, 60, 30, 10], [132, 94, 60, 30, 10], [200, 94, 70, 30, 10]]
      .map(([x, y, w, d, h], i) => moving('bob', 0.5 + i * 0.55, box(x, y, 0, w, d, h, i === 1 ? t.accent : t.item))).join('') }),
  // a row of servers
  run: (t) => ({ w: 266, d: 100, top: 74, motion: ['led'], body: box(-8, -8, -8, 278, 112, 8, t.slab) + range(7).map((i) => box(i * 38, 0, 0, 28, 94, 74, t.item)
    + range(6).map((k) => { const s = (i * 7 + k * 5) % 13, z = 65 - k * 11, on = k === i % 6; return led(P(i * 38 + 5, 94, z), P(i * 38 + 21, 94, z), on ? t.accent[0] : t.led, s * 0.15, 0.8 + ((s * 5) % 13) * 0.12, on ? 1 : 0.55); }).join('')).join('') }),
  // a field of cells with a wave running through it
  ai: (t) => ({ w: 273, d: 126, top: 30, motion: ['wave'], body: range(13).map((x) => range(6).map((y) =>
    moving('wave', Math.hypot(x - 3, (y - 2) * 1.4) * 0.33, box(x * 21, y * 21, 0, 17, 17, 16, (x * 5 + y * 3) % 11 === 0 ? t.accent : t.item))).join('')).join('') }),
};

function heading(t, d) {
  const s = scenes[d.id](t), top = 48, base = n(top + s.top + (s.w + s.d) / 2), doc = new Doc(W, base + 48);
  const lines = d.title.length > 16 ? d.title.split(/ (?=\S+$)/) : [d.title];
  const title = (size, y = base) => lines.map((l, i) => doc.text('bold', l, 0, y - (lines.length - 1 - i) * size * 0.935, size, { fill: t.ink, tracking: size * -0.026, ink: true })).join('');
  doc.css = motion(...s.motion) + `.phone{display:none}${PHONE}{.phone{display:inline}.wide{display:none}}`;
  doc.body = `<g transform="translate(${n(W - s.w * C)} ${top + s.top})">${s.body}</g><g class="wide">${title(62)}</g><g class="phone">${title(84, base - 24)}</g>`;
  return doc;
}

// ───────────────────────────── cards and contact ─────────────────────────────

function card(t, c) {
  const lines = wrap('text', c.chips, 17, CARD - 24), doc = new Doc(CARD, 44 + (lines.length - 1) * 23 + 34);
  doc.body = doc.text('bold', c.title, 0, 16, 21, { fill: t.ink, ink: true }) + lines.map((l, i) => doc.text('text', l, 0, 44 + i * 23, 17, { fill: t.sub, ink: true })).join('');
  return doc;
}

function contact(t) {
  const doc = new Doc(W, 150);
  doc.css = motion('bob');
  const envelope = box(0, 0, 0, 92, 62, 10, t.accent) + `<path d="M${P(0, 0, 10)}L${P(46, 38, 10)}L${P(92, 0, 10)}" fill="none" stroke="#fff" stroke-width="4"/>`;
  doc.body = doc.text('bold', profile.email, 0, 110, 62, { fill: t.ink, tracking: -1.6, ink: true }) + `<g transform="translate(${n(W - 92 * C)} 44)">${moving('bob', 0, envelope)}</g>`;
  return doc;
}

// ───────────────────────────── files ─────────────────────────────

let bytes = 0;
for (const [theme, t] of Object.entries(themes)) {
  const dir = join(root, 'assets', theme);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const files = { hero: hero(t), contact: contact(t) };
  for (const d of disciplines) {
    files[`heading-${d.id}`] = heading(t, d);
    for (const c of d.cards) files[`card-${c.id}`] = card(t, c);
  }
  for (const [name, doc] of Object.entries(files)) { const svg = String(doc); bytes += svg.length; writeFileSync(join(dir, `${name}.svg`), svg); }
}

// Dark is the <img> fallback, light is the one <source>. No width conditions here: GitHub drops them
// for viewers who force a theme (see README.md in this folder).
const picture = (file, width, alt) => `<picture><source media="(prefers-color-scheme: light)" srcset="${assetBase}/light/${file}.svg"><img src="${assetBase}/dark/${file}.svg" width="${width}" align="top" alt="${esc(alt)}"></picture>`;
const cardAlt = (c) => `${c.title}: ${c.chips.join(', ')}`;
const blocks = {
  hero: `<p>\n${picture('hero', W, profile.alt)}\n</p>`,
  // no whitespace between two cards of a row, or they would not fit next to each other
  stack: disciplines.map((d) => `<p>\n${picture(`heading-${d.id}`, W, d.title)}\n${range(Math.ceil(d.cards.length / 2)).map((r) => `<br>${d.cards.slice(r * 2, r * 2 + 2).map((c) => picture(`card-${c.id}`, CARD, cardAlt(c))).join('')}`).join('\n')}\n</p>`).join('\n\n'),
  contact: `<p>\n<a href="mailto:${profile.email}">${picture('contact', W, `Email: ${profile.email}`)}</a>\n</p>`,
  plain: disciplines.map((d) => `**${d.title}**\n\n| Area | What I use |\n| :-- | :-- |\n${d.cards.map((c) => `| ${c.title} | ${c.chips.join(', ')} |`).join('\n')}`).join('\n\n'),
};
const readmePath = join(root, 'README.md');
let readme = readFileSync(readmePath, 'utf8').replace(/\r\n/g, '\n');
for (const [id, content] of Object.entries(blocks)) {
  const block = new RegExp(`(<!-- ${id}:start -->\\n)[\\s\\S]*?(\\n<!-- ${id}:end -->)`);
  if (!block.test(readme)) throw new Error(`README.md has no ${id} block`);
  readme = readme.replace(block, (_, a, b) => a + content + b);
}
writeFileSync(readmePath, readme);
console.log(`assets and README.md written, ${Math.round(bytes / 2048)} KB per theme`);
