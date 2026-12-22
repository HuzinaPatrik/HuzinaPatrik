// Drawing kit: outlined text (GitHub's <img> sandbox blocks web fonts) and flat isometric boxes.
import opentype from 'opentype.js';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const load = (file) => opentype.loadSync(join(here, 'fonts', file));
const FONTS = { bold: load('FamiljenGrotesk-700.ttf'), text: load('FamiljenGrotesk-500.ttf') };

export const n = (v, d = 2) => +v.toFixed(d);
export const range = (k) => [...Array(k).keys()];
export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function shape(font, str, size, tracking = 0) {
  const f = FONTS[font], k = size / f.unitsPerEm, glyphs = [];
  let x = 0, prev = null;
  for (const ch of str) {
    const g = f.charToGlyph(ch);
    if (g.index === 0) throw new Error(`"${ch}" is missing from the ${font} font`);
    if (prev) x += f.getKerningValue(prev, g) * k + tracking;
    glyphs.push({ g, x });
    x += g.advanceWidth * k;
    prev = g;
  }
  return { glyphs, width: x };
}
export const measure = (font, str, size, tracking) => shape(font, str, size, tracking).width;

/** comma list wrapped so that a technology never breaks across two lines */
export function wrap(font, items, size, max) {
  const lines = [''];
  items.forEach((item, i) => {
    const piece = item + (i < items.length - 1 ? ',' : ''), cur = lines.at(-1), next = cur ? `${cur} ${piece}` : piece;
    if (cur && measure(font, next, size) > max) lines.push(piece); else lines[lines.length - 1] = next;
  });
  return lines;
}

/** One SVG file. Every glyph outline is stored once and reused. */
export class Doc {
  constructor(width, height) { Object.assign(this, { width, height, glyphs: new Map(), css: '', body: '' }); }
  /** outlined text; `ink` puts the visible edge of the first letter, not its side bearing, on x */
  text(font, str, x, y, size, { fill, tracking = 0, anchor = 'start', ink = false } = {}) {
    const s = shape(font, str, size, tracking);
    if (ink) x -= s.glyphs[0].g.getPath(0, 0, size).getBoundingBox().x1;
    if (anchor === 'end') x -= s.width;
    const uses = s.glyphs.map(({ g, x: gx }) => {
      const key = `${font} ${size} ${g.index}`;
      if (!this.glyphs.has(key)) this.glyphs.set(key, { id: 'g' + this.glyphs.size.toString(36), d: g.getPath(0, 0, size).toPathData(size > 40 ? 1 : 2) });
      const { id, d } = this.glyphs.get(key);
      return d ? `<use href="#${id}" x="${n(gx, 1)}"/>` : '';
    }).join('');
    return `<g transform="translate(${n(x)} ${n(y)})" fill="${fill}">${uses}</g>`;
  }
  toString() {
    const defs = [...this.glyphs.values()].filter((g) => g.d).map((g) => `<path id="${g.id}" d="${g.d}"/>`).join('');
    const css = this.css ? `<style>${this.css}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>` : '';
    const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${this.width} ${n(this.height)}" width="${this.width}" height="${n(this.height)}">${css}<defs>${defs}</defs>${this.body}</svg>`;
    if (/NaN|undefined/.test(out)) throw new Error('NaN or undefined in the generated SVG');
    return out;
  }
}

// ── isometric: x runs down to the right, y down to the left, z up ──
export const C = Math.cos(Math.PI / 6);
export const P = (x, y, z = 0) => `${n((x - y) * C, 1)} ${n((x + y) / 2 - z, 1)}`;
const face = (points, fill) => `<path d="M${points.join('L')}z" fill="${fill}"/>`;
/** a box with its near corner facing the viewer; `tone` = [top, left side, right side] */
export const box = (x, y, z, w, d, h, tone) =>
  face([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], tone[0]) +
  face([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], tone[1]) +
  face([P(x + w, y + d, z), P(x + w, y, z), P(x + w, y, z + h), P(x + w, y + d, z + h)], tone[2]);
