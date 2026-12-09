// TIS · unit backgrounds (identity.md §4). One per unit, each built from the cube's own planes.
// Chosen on 2026-12-08 (the studies are kept locally). A generator draws to the board's real pixel size.
//   Corporate: stacked blocks · IP: landscape · MRO: isometric lattice · Health: crosses
const C30 = Math.cos(Math.PI / 6);
const f = n => +n.toFixed(1);
const pts = a => a.map(p => `${f(p[0])},${f(p[1])}`).join(' ');
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const svg = (w, h, inner, cls = '') => `<svg class="bg ${cls}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${inner}</svg>`;

function blocks(w, h, kind) {
  // 'text' is the same drawing held to the upper right, for boards whose body copy fills the lower two thirds
  const s = { cover: 38, post: 112, text: 96 }[kind], a = s * C30, N = { cover: 16, post: 9, text: 5 }[kind], r = rng(5);
  const H0 = { cover: 5, post: 6, text: 3 }[kind];
  const ht = [];
  for (let i = 0; i < N; i++) { ht[i] = []; for (let j = 0; j < N; j++) {
    const cand = Math.max(0, Math.round(H0 - j * (kind === 'cover' ? .42 : .8) - i * .35 - r() * 1.3));
    ht[i][j] = Math.min(cand, i ? ht[i - 1][j] : 99, j ? ht[i][j - 1] : 99);
  } }
  const ox = { cover: w * .9, post: w * .9, text: w * .9 }[kind], oy = { cover: 96, post: 560, text: 60 }[kind];
  let out = '';
  for (let d = 0; d < 2 * N - 1; d++) for (let i = Math.max(0, d - N + 1); i <= Math.min(d, N - 1); i++) {
    const j = d - i, g = ht[i][j]; if (!g) continue;
    const T = [ox + (i - j) * a, oy + (i + j) * s / 2 - g * s];
    const L = [T[0] - a, T[1] + s / 2], R = [T[0] + a, T[1] + s / 2], F = [T[0], T[1] + s];
    out += `<polygon class="ft" points="${pts([T, R, F, L])}"/>`;
    const nl = g - (j + 1 < N ? ht[i][j + 1] : 0), nr = g - (i + 1 < N ? ht[i + 1][j] : 0);
    for (let k = 0; k < nl; k++) out += `<polygon class="fl" points="${pts([[L[0], L[1] + k * s], [F[0], F[1] + k * s], [F[0], F[1] + (k + 1) * s], [L[0], L[1] + (k + 1) * s]])}"/>`;
    for (let k = 0; k < nr; k++) out += `<polygon class="fr" points="${pts([[F[0], F[1] + k * s], [R[0], R[1] + k * s], [R[0], R[1] + (k + 1) * s], [F[0], F[1] + (k + 1) * s]])}"/>`;
  }
  return svg(w, h, `<g class="seam">${out}</g>`);
}


function lattice(w, h, kind) {
  const s = { cover: 32, post: 100, avatar: 40 }[kind], a = s * C30, r = rng(11), lx = w * .86, ly = h * .16, md = Math.hypot(w, h);
  let ln = '', cells = '';
  for (let row = -1; row * 1.5 * s < h + s; row++) for (let col = -1; col * 2 * a < w + 2 * a; col++) {
    const cx = col * 2 * a + (((row % 2) + 2) % 2 ? a : 0), cy = row * 1.5 * s;
    const T = [cx, cy - s], UR = [cx + a, cy - s / 2], LR = [cx + a, cy + s / 2], B = [cx, cy + s], LL = [cx - a, cy + s / 2], UL = [cx - a, cy - s / 2], C = [cx, cy];
    // three outline edges (the neighbours draw the other three) and the three inner edges
    ln += `M${pts([T, UR, LR, B]).replace(/ /g, 'L')}M${pts([UL, C, UR]).replace(/ /g, 'L')}M${pts([C, B]).replace(/ /g, 'L')}`;
    const near = Math.max(0, 1 - Math.hypot(cx - lx, cy - ly) / (md * .7)), right = Math.min(1, Math.max(0, (cx / w - .34) / .5));
    const p = .5 * near * right + .1 * right, v = r();
    if (v < p * .55) cells += `<polygon class="ft" points="${pts([T, UR, C, UL])}"/><polygon class="fl" points="${pts([UL, C, B, LL])}"/><polygon class="fr" points="${pts([C, UR, LR, B])}"/>`;
    else if (v < p) cells += `<polygon class="ft" points="${pts([T, UR, C, UL])}"/>`;
  }
  return svg(w, h, `${cells}<path class="ln2" d="${ln}"/>`, 'fade');
}

function crosses(w, h, kind) {
  const u = kind === 'cover' ? 17 : 50, r = rng(8), lx = w * .86, ly = h * .16, md = Math.hypot(w, h), q = u * .5, n = Math.ceil(Math.max(w, h) / u / 2) + 3;
  let ln = '', lit = '';
  for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
    const cx = w * .5 + u * (i + 2 * j), cy = h * .5 + u * (2 * i - j);
    if (cx < -2 * u || cx > w + 2 * u || cy < -2 * u || cy > h + 2 * u) continue;
    const P = [[-q, -3 * q], [q, -3 * q], [q, -q], [3 * q, -q], [3 * q, q], [q, q], [q, 3 * q], [-q, 3 * q], [-q, q], [-3 * q, q], [-3 * q, -q], [-q, -q]].map(p => [cx + p[0], cy + p[1]]);
    ln += `M${pts(P).replace(/ /g, 'L')}Z`;
    const near = Math.max(0, 1 - Math.hypot(cx - lx, cy - ly) / (md * .8)), right = Math.min(1, Math.max(0, (cx / w - .3) / .45)), e = near * right + r() * .5;
    const c = e > .95 ? 'ft' : e > .72 ? 'fr' : e > .55 ? 'fl2' : '';
    if (c) lit += `<polygon class="${c}" points="${pts(P)}"/>`;
  }
  return svg(w, h, `${lit}<path class="ln2" d="${ln}"/>`, 'fade soft');
}

// landscape (IP): a treemap, the way a patent field is mapped. Lit areas only.
const litClass = (cx, cy, w, h, r) => { const lx = w * .86, ly = h * .16, md = Math.hypot(w, h);
  const near = Math.max(0, 1 - Math.hypot(cx - lx, cy - ly) / (md * .74)), right = Math.min(1, Math.max(0, (cx / w - .34) / .5)), e = near * right + r() * .5;
  return e > .98 ? 'ft' : e > .76 ? 'fr' : e > .6 ? 'fl2' : r() < .05 * right ? 'fl' : ''; };
function landscape(w, h, kind) {
  const min = kind === 'cover' ? 34 : 96, r = rng(52), leaves = [];
  (function split(x, y, ww, hh, d) {
    const wide = ww >= hh, long = wide ? ww : hh;
    if (long < min * 2.2 || (d > 2 && r() < .16)) return leaves.push([x, y, ww, hh]);
    const t = .34 + r() * .32;
    wide ? (split(x, y, ww * t, hh, d + 1), split(x + ww * t, y, ww * (1 - t), hh, d + 1)) : (split(x, y, ww, hh * t, d + 1), split(x, y + hh * t, ww, hh * (1 - t), d + 1));
  })(0, 0, w, h, 0);
  let ln = '', lit = '';
  for (const [x, y, ww, hh] of leaves) { ln += `M${f(x)} ${f(y)}h${f(ww)}v${f(hh)}h${f(-ww)}Z`; const c = litClass(x + ww / 2, y + hh / 2, w, h, r); if (c && c !== 'fl') lit += `<rect class="${c}" x="${f(x)}" y="${f(y)}" width="${f(ww)}" height="${f(hh)}"${kind === 'cover' ? ` opacity="${Math.min(1, Math.max(.1, (x / w - .5) / .3)).toFixed(2)}"` : ''}/>`; }   // lit areas only: no darker tile. On the cover the lit areas come up gradually from mid-width, so the pattern has no start edge
  return svg(w, h, `${lit}<path class="ln2" d="${ln}"/>`, 'fade');
}

const OF = { corporate: blocks, ip: landscape, mro: lattice, health: crosses };
// kind: 'cover' for the 1128 x 191 banner, 'post' for a post, 'text' for a text-heavy post (only the blocks draw it differently)
export const background = (register, w, h, kind) => (OF[register] ? OF[register](w, h, kind === 'text' && register !== 'corporate' ? 'post' : kind) : '');
