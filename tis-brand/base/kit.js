// TIS · kit renderer. One page draws every board of every unit, in English or 繁體中文,
// from content/<unit>.json.
//   /?unit=ip&lang=zh                     the kit page for one unit and language
//   /?unit=ip&lang=zh&board=<id>          one board alone at true size (what tools/export.mjs captures)
//   /?unit=ip&lang=zh&board=<id>&print=1  every page of a carousel, one per printed page (PDF)

import { background } from './bg.js?v=20261210';

const UNITS = [['corporate', 'Corporate'], ['ip', 'IP'], ['mro', 'MRO'], ['health', 'Health']];
const LANGS = [['en', 'EN', 'English'], ['zh', '中文', '繁體中文']];

const esc = (s = '') => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const zh = s => /[㐀-鿿]/.test(s || '');
const lang = s => (zh(s) ? ' lang="zh-Hant"' : ' lang="en"');
const br = s => esc(s).replace(/\n/g, '<br>');

// a text field is a plain string, or { en, zh }; loc() picks the language through a whole kit
const isPair = v => v && typeof v === 'object' && !Array.isArray(v) && 'en' in v && Object.keys(v).every(k => k === 'en' || k === 'zh');
const loc = (v, l) => (isPair(v) ? loc(v[l] ?? v.en, l) : Array.isArray(v) ? v.map(x => loc(x, l)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, loc(x, l)])) : v);

// the fixed words of the templates and of the page
const STR = {
  en: {
    caseLabel: 'Case study', steps: ['Challenge', 'Analysis', 'Insight', 'Outcome'], means: 'What it means', swipe: 'Swipe', slot: 'Product screen',
    brand: 'brand', skip: 'Skip to the kit', unit: 'Business unit', language: 'Language', kit: 'LinkedIn kit',
    why: 'Why it looks like this', colour: 'Colour', bgWord: 'Background', fit: 'Fit',
    ground: 'Ground', edge: 'Edge', none: 'none',
    sw: ['Base', 'Mid', 'Light', 'Panel', 'Sheet'],
    edges: { corporate: 'Graphite', ip: 'Silver', mro: 'Steel', health: 'Copper' },
    bgs: { corporate: 'Stacked blocks', ip: 'Landscape', mro: 'Isometric lattice', health: 'Crosses' },
    family: 'The family', familyLede: 'One structure, four registers. Each is built the same way: a ground, a metal edge, a background cut from the cube, the content.',
    groups: { identity: ['Page identity', 'Avatar, cover and key visual.'], campaign: ['Campaign', '巨人不倒 × True Giants: one theme, a line for each unit.'], template: ['Post templates', 'Filled from the unit’s content file. Change the words there and export again.'] },
    sample: 'sample copy', open: 'open at true size', pages: 'pages',
    brief: 'What the brief asks for', briefLede: 'The deliverables the brief lists for this page, each linked to the board that fulfils it.',
    notBrief: 'The LinkedIn brief covers Corporate, IP and Health. MRO is built to the same system so the family is complete, and is not one of the brief’s deliverables.',
    rules: 'Rules', tokens: 'tokens', familyDoc: 'family',
  },
  zh: {
    caseLabel: '案例研究', steps: ['挑戰', '分析', '洞察', '結果'], means: '商業意涵', swipe: '滑動', slot: '產品畫面',
    brand: '品牌', skip: '跳至套件內容', unit: '事業單位', language: '語言', kit: 'LinkedIn 套件',
    why: '為什麼是這個樣子', colour: '色彩', bgWord: '背景', fit: '適切性',
    ground: '底色', edge: '金屬邊', none: '無',
    sw: ['基底', '中間', '亮部', '面板', '紙面'],
    edges: { corporate: '石墨', ip: '銀', mro: '鋼', health: '銅' },
    bgs: { corporate: '堆疊方塊', ip: '地景圖', mro: '等角格線', health: '十字' },
    family: '品牌家族', familyLede: '一套結構，四種樣貌。每一個都以相同方式構成：底色、金屬邊、取自立方體的背景，以及內容。',
    groups: { identity: ['頁面識別', '頭像、封面與主視覺。'], campaign: ['Campaign', '巨人不倒 × 真正的巨人：一個主題，每個事業各有一句。'], template: ['貼文模板', '內容來自各事業的內容檔。修改文字後重新輸出即可。'] },
    sample: '範例文案 · 待母語審閱', open: '以實際尺寸開啟', pages: '頁',
    brief: 'Brief 要求的項目', briefLede: 'Brief 為此頁面列出的交付項目，各自連到對應的圖卡。',
    notBrief: 'LinkedIn Brief 涵蓋 Corporate、IP 與 Health。MRO 以同一套系統製作，讓品牌家族完整，但不屬於 Brief 的交付項目。',
    rules: '規範', tokens: 'tokens', familyDoc: '家族架構',
  },
};

const FACES = {
  top: '638.46,455.19 638.64,455.19 776.68,364.9 777.05,364.67 639.63,273.74 502.39,182.97 638.69,92.59 639.05,92.36 501.84,2.62 501.68,2.53 87.46,273.37 87.09,273.63 227.16,365.22 227.32,365.34 364.81,274.18 501.7,364.72 638.36,455.14',
  left: '74.44,292.6 74.44,444.7 212.46,530.2 212.46,674.02 74.88,588.77 74.44,588.52 74.44,726.72 488.06,997.17 488.5,997.47 488.5,843.46 352.78,759.38 352.78,617.98 488.06,701.78 488.5,702.06 488.5,563.35 74.88,292.9',
  right: '925.42,443.57 925.56,443.48 925.56,292.6 511.64,563.26 511.5,563.35 511.5,795.06 718.53,667.3 718.53,715.98 511.64,845.21 511.5,845.3 511.5,997.47 925.42,726.81 925.56,726.72 925.56,493.26 720.83,619.62 720.83,571.38',
};
const faces = `<polygon class="ft" points="${FACES.top}"/><polygon class="fl" points="${FACES.left}"/><polygon class="fr" points="${FACES.right}"/>`;
const mark = cls => `<svg class="${cls}" viewBox="0 0 1000 1000" aria-hidden="true">${faces}</svg>`;
const arrow = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`; // Lucide arrow-right
const check = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;               // Lucide check

const FORMATS = {
  avatar: [400, 400], 'avatar-sm': [300, 300], cover: [1128, 191],
  square: [1200, 1200], portrait: [1080, 1350], landscape: [1200, 627],
};

let KIT, LANG, S; // the unit's kit in the chosen language, the language, its fixed words
const RAW = {};   // content/<unit>.json as loaded

const lock = () => `<div class="lock" lang="en">${mark('')}<span><b>TIS</b>${KIT.unit ? ' ' + esc(KIT.unit) : ''}</span></div>`;
// The eyebrow is the small mono label above a headline. Turned off 2026-12-09, on trial.
// To roll back: set EYEBROW to true (or add &eyebrow=1 to the address to compare without changing anything).
const EYEBROW = false || new URLSearchParams(location.search).has('eyebrow');
const eyebrow = t => (EYEBROW ? label(t) : '');
const label = t => (t ? `<div class="label"${lang(t)}>${esc(t)}</div>` : '');
// the lockup already names the page, so a foot appears only for a source line or a page number
const foot = b => (b.source || b.pg ? `<div class="foot">${label(b.source || KIT.handle)}${b.pg ? `<span class="pg">${esc(b.pg)}</span>` : ''}</div>` : '');
const bl = () => (LANG === 'zh' ? 'zh-Hant' : 'en');
// text-heavy templates ask for the 'text' background, which keeps Corporate's blocks clear of body copy
const wrap = (b, tpl, inner, extra = '', kind = 'post') =>
  `<div class="board post t-${tpl} f-${b.format}${extra}" data-register="${KIT.register}" lang="${bl()}">${background(KIT.register, ...FORMATS[b.format], kind)}${inner}</div>`;

const T = {
  avatar: b => `<div class="board t-avatar f-${b.format}" data-register="${KIT.register}">${mark('mark')}</div>`,

  cover: b => `<div class="board t-cover f-cover" data-register="${KIT.register}" lang="${bl()}">${background(KIT.register, 1128, 191, 'cover')}
    ${b.tiles ? `<div class="tiles">${b.tiles.map(t => `<img src="brand/tiles/${t}.svg?v=slate" alt="${t}">`).join('')}</div>` : ''}</div>`,

  campaign: b => wrap(b, 'campaign', `<div class="in">${lock()}<div class="push"></div>${eyebrow(b.label)}
    <div class="line${zh(b.line) && Math.max(...b.line.split('\n').map(l => l.length)) > 5 ? ' long' : ''}"${lang(b.line)}>${br(b.line)}</div>${b.body ? `<div class="body"${lang(b.body)}>${esc(b.body)}</div>` : ''}${foot(b)}</div>`),

  insight: b => wrap(b, 'insight', `<div class="in">${lock()}<div class="push"></div>${eyebrow(b.label)}
    <div class="hl">${br(b.headline)}</div>${b.body ? `<div class="lead"><div class="lead-in"><div class="body">${esc(b.body)}</div></div></div>` : ''}${foot(b)}</div>`),

  data: b => wrap(b, 'data', `<div class="in">${lock()}<div class="push" style="flex:.5"></div>${eyebrow(b.label)}
    <div class="fig" lang="en">${esc(b.figure)}${b.unit ? `<small>${esc(b.unit)}</small>` : ''}</div>
    <div class="cap">${esc(b.caption)}</div>
    <div class="means"><div class="lead"><div class="lead-in">${label(b.meansLabel || S.means)}<div class="body">${esc(b.means)}</div></div></div></div>${foot(b)}</div>`, '', 'text'),

  case: b => wrap(b, 'case', `<div class="in">${lock()}<div class="push" style="flex:.25"></div>${eyebrow(b.label || S.caseLabel)}
    <div class="title">${br(b.heading)}</div>
    <div class="steps">${['challenge', 'analysis', 'insight', 'outcome'].map((k, i) =>
      `<div class="step">${label(`0${i + 1} ${S.steps[i]}`)}<p>${esc(b[k])}</p></div>`).join('')}</div>${foot(b)}</div>`, '', 'text'),

  analysis: b => {
    const max = Math.max(...b.rows.map(r => r.value));
    return wrap(b, 'analysis', `<div class="in">${lock()}<div class="push" style="flex:.3"></div>${eyebrow(b.label)}
      <div class="title">${br(b.heading)}</div>
      <div class="bars">${b.rows.map((r, i) => `<div class="bar${i === 0 ? ' first' : ''}"><span class="name">${esc(r.name)}</span>
        <span class="track"><span class="fill" style="display:block;width:${(r.value / max * 100).toFixed(1)}%"></span></span><span class="val">${esc(r.value)}</span></div>`).join('')}</div>${foot(b)}</div>`, '', 'text');
  },

  product: b => wrap(b, 'product', `${b.device ? `<div class="stage"><img src="${esc(b.device)}" alt=""></div>` : `<div class="shot"><div class="slot">${b.image ? `<img src="${esc(b.image)}" alt="">` : `<span>${esc(b.slot || S.slot)}</span>`}</div></div>`}
    <div class="in">${lock()}<div class="push"></div>${eyebrow(b.label)}<div class="hl">${br(b.headline)}</div>
    ${b.body ? `<div class="body">${esc(b.body)}</div>` : ''}
    ${b.approval ? `<div class="foot"><span class="approval">${esc(b.approval)}</span></div>` : foot(b)}</div>`, b.device ? ' has-device' : ''),

  // one page of a carousel
  page: (b, p, i, n) => {
    const pg = `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
    const f = { ...b, format: 'portrait', pg };
    if (p.type === 'cover') return wrap(f, 'page', `<div class="in">${lock()}<div class="push"></div>${eyebrow(p.label)}
      <div class="hl">${br(p.headline)}</div><div class="next">${S.swipe} ${arrow}</div>${foot(f)}</div>`);
    if (p.type === 'close') return wrap(f, 'page', `<div class="in">${lock()}<div class="push"></div>${eyebrow(p.label)}
      <div class="hl">${br(p.headline)}</div>${p.body ? `<div class="body">${esc(p.body)}</div>` : ''}${foot(f)}</div>`);
    return wrap(f, 'page', `<div class="in">${lock()}<div class="idx" lang="en">${esc(p.index)}</div><div class="push"></div>
      <div class="title">${br(p.title)}</div><div class="body">${esc(p.body)}</div>${foot(f)}</div>`, '', 'text');
  },
};

const draw = b => (b.template === 'carousel'
  ? b.pages.map((p, i) => T.page(b, p, i, b.pages.length))
  : [T[b.template](b)]);
const size = b => FORMATS[b.template === 'carousel' ? 'portrait' : b.template === 'cover' ? 'cover' : b.format];
const neutral = b => b.template === 'avatar' || b.template === 'cover'; // no words: the same file in both languages

// ── fit: scale a true-size board to the width of its frame ──
function fit() {
  document.querySelectorAll('.frame').forEach(f => {
    const b = f.firstElementChild; if (!b) return;
    const w = parseFloat(getComputedStyle(b).getPropertyValue('--w'));
    b.style.zoom = f.clientWidth / w;
  });
}

// ── the kit page ──
const SW = {
  corporate: ['#16191C', '#1E2227', '#2C3238', '#1C2025', '#ECEEF0'],
  ip: ['#2D3A43', '#3A4750', '#59656D', '#1F2C34', '#EDF1F3'],
  mro: ['#CCD4DA', '#DAE1E5', '#EDF1F3', '#F4F7F9', '#2D3A43'],
  health: ['#DBD1C3', '#E7DED3', '#F4EFE9', '#F9F6F2', '#3C342A'],
};
const COLS = { cover: 'c-full', square: 'c-3', landscape: 'c-2', portrait: 'c-4', avatar: 'c-4', 'avatar-sm': 'c-4' };
const href = (o = {}) => '?' + new URLSearchParams({ unit: KIT.register, lang: LANG, ...o });

function tile(b) {
  const [w, h] = size(b);
  const boards = draw(b), car = b.template === 'carousel';
  const col = car ? 'c-full' : COLS[b.template === 'cover' ? 'cover' : b.format];
  const dir = `local/exports/${KIT.register}/${neutral(b) ? '' : LANG + '/'}`;
  const files = car ? `${b.id}.pdf · ${boards.length} ${S.pages}` : `${b.id}.png`;
  const body = car
    ? `<div class="strip">${boards.map(x => `<div class="frame">${x}</div>`).join('')}</div>`
    : `<div class="frame">${boards[0]}</div>`;
  return `<figure class="tile ${col}" id="${b.id}">${body}<figcaption><b>${esc(b.title)}</b>${b.sample ? `<em>${S.sample}</em>` : ''}
    <span>${w} × ${h} · <a href="${href(car ? { board: b.id, print: 1 } : { board: b.id })}">${S.open}</a> · ${dir}${files}</span></figcaption></figure>`;
}

function main() {
  const k = KIT, r = k.register, cover = k.boards.find(b => b.template === 'cover'), av = k.boards.find(b => b.template === 'avatar');
  document.title = `${k.page.name} · ${S.kit}`;
  document.documentElement.lang = bl();
  document.querySelector('main').innerHTML = `
    <section class="li" aria-labelledby="page-name">
      <div class="frame">${T.cover(cover)}</div>
      <div class="li-body"><div class="li-av frame">${T.avatar(av)}</div>
        <h1 id="page-name" lang="en">${esc(k.page.name)}</h1><p class="tag">${esc(k.page.tagline)}</p>
        <div class="about">${k.page.about.map(p => `<p${lang(p)}>${esc(p)}</p>`).join('')}</div></div>
    </section>

    <section class="why"><h2>${S.why}</h2>
      <div class="why-grid">
        <dl class="why-text">${[['colour', S.colour], ['background', S.bgWord], ['fit', S.fit]].map(([key, t]) => `<div><dt>${t}</dt><dd>${esc(k.why[key])}</dd></div>`).join('')}</dl>
        <div class="why-show" data-register="${r}">
          <div class="frame"><div class="board post f-landscape" data-register="${r}">${background(r, 1200, 627, 'post')}<div class="in">${lock()}</div></div></div>
          <ul class="spec">
            <li><span>${S.ground}</span><div class="sw">${SW[r].map((h, i) => `<i style="background:${h}" title="${S.sw[i]} ${h}"></i>`).join('')}</div><code>${SW[r][0]}</code></li>
            <li><span>${S.edge}</span><i class="edge"></i><b>${S.edges[r]}</b></li>
            <li><span>${S.bgWord}</span><b>${S.bgs[r]}</b></li>
          </ul>
        </div>
      </div>
      <p class="note">${S.rules}: <a href="brand/identity.md">brand/identity.md</a>${r === 'corporate' ? '' : ` · <a href="brand/${r}.md">brand/${r}.md</a>`} · ${S.familyDoc}: <a href="family/architecture.md">family/architecture.md</a> · ${S.tokens}: <a href="brand/tokens.css">brand/tokens.css</a></p>
    </section>

    ${k.family ? `<section><h2>${S.family}</h2><p class="lede">${S.familyLede}</p>
      <div class="grid">${k.family.map(f => `<figure class="tile c-4"><a class="frame" href="?unit=${f.register}&lang=${LANG}" data-unit="${f.register}"><div class="board post f-square" data-register="${f.register}">${background(f.register, 1200, 1200, 'post')}<div class="t-avatar" style="position:absolute;inset:0">${mark('mark')}</div></div></a>
      <figcaption><b lang="en">${esc(f.name)}</b><span>${esc(f.note)}</span></figcaption></figure>`).join('')}</div></section>` : ''}

    ${['identity', 'campaign', 'template'].map(g => { const bs = k.boards.filter(b => b.group === g).sort((a, b) => (a.template === 'cover') - (b.template === 'cover')), [t, d] = S.groups[g]; return bs.length ? `<section><h2>${t}</h2><p class="lede">${d}</p><div class="grid">${bs.map(tile).join('')}</div></section>` : ''; }).join('')}

    <section><h2>${S.brief}</h2>${k.brief
      ? `<p class="lede">${S.briefLede}</p><ul class="brief">${k.brief.map(x => { const b = k.boards.find(y => y.id === x.board); return `<li>${check}<span>${esc(x.item)}</span><a href="#${x.board}">${esc(b.title)}</a></li>`; }).join('')}</ul>`
      : `<p class="lede">${S.notBrief}</p>`}</section>`;
  document.querySelectorAll('[data-set-unit]').forEach(b => b.setAttribute('aria-pressed', b.dataset.setUnit === r));
  document.querySelectorAll('[data-set-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.setLang === LANG));
  document.querySelector('.skip').textContent = S.skip;
  document.querySelector('.home span').innerHTML = `<b>TIS</b> ${S.brand}`;
  document.querySelector('[data-group="unit"]').setAttribute('aria-label', S.unit);
  document.querySelector('[data-group="lang"]').setAttribute('aria-label', S.language);
  fit();
}

function use(unit, l) {
  LANG = l; S = STR[l]; KIT = loc(RAW[unit], l);
}

function go(unit, l, push = true) {
  use(unit, l);
  if (push) history.pushState(null, '', href());
  main();
}

function site() {
  document.body.innerHTML = `
  <a class="skip" href="#kit"></a>
  <header class="top">
    <a class="home" href="./" lang="en">${mark('')}<span></span></a>
    <div class="switches">
      <div class="seg" role="group" data-group="unit">${UNITS.map(([u, n]) => `<button type="button" data-set-unit="${u}" lang="en">${n}</button>`).join('')}</div>
      <div class="seg" role="group" data-group="lang">${LANGS.map(([l, n, full]) => `<button type="button" data-set-lang="${l}" lang="${l === 'zh' ? 'zh-Hant' : 'en'}" aria-label="${full}">${n}</button>`).join('')}</div>
    </div>
  </header>
  <main id="kit" tabindex="-1"></main>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-set-unit],[data-set-lang],[data-unit]'); if (!b) return;
    e.preventDefault();
    go(b.dataset.setUnit || b.dataset.unit || KIT.register, b.dataset.setLang || LANG);
    if (b.dataset.unit) scrollTo({ top: 0 });
  });
  addEventListener('popstate', () => { const [u, l] = state(); go(u, l, false); });
  addEventListener('resize', fit);
  main();
}

// ── one board alone, for export ──
function solo(id, print) {
  const b = KIT.boards.find(x => x.id === id);
  const [w, h] = size(b);
  document.documentElement.classList.add('solo');
  const s = document.createElement('style');
  s.textContent = `@page{size:${w}px ${h}px;margin:0} html.solo,html.solo body{margin:0;padding:0;background:none} html.solo .board{break-after:page;display:block}`;
  document.head.append(s);
  const q = new URLSearchParams(location.search), boards = draw(b), page = +q.get('page') || 0;
  if (q.has('notext')) s.textContent += ' .board .in{visibility:hidden}'; // the ground and pattern alone, for measuring contrast
  document.body.innerHTML = print ? boards.join('') : boards[page];
}

function state() {
  const q = new URLSearchParams(location.search);
  const u = UNITS.some(x => x[0] === q.get('unit')) ? q.get('unit') : 'corporate';
  return [u, q.get('lang') === 'zh' ? 'zh' : 'en'];
}

// What is not public (internal notes, an unconfirmed figure, a device photograph) lives in
// local/<unit>.json, which git ignores and the publisher never ships. It is read on this
// machine only, and laid over the public content board by board.
const LOCAL = ['127.0.0.1', 'localhost'].includes(location.hostname) && !new URLSearchParams(location.search).has('public');
await Promise.all(UNITS.map(async ([u]) => {
  RAW[u] = await (await fetch(`content/${u}.json`, { cache: 'no-store' })).json();
  if (!LOCAL) return;
  const r = await fetch(`local/${u}.json`, { cache: 'no-store' }).catch(() => null);
  if (!r || !r.ok) return;
  const over = await r.json();
  for (const b of RAW[u].boards) if (over.boards?.[b.id]) { Object.assign(b, over.boards[b.id]); for (const k of Object.keys(b)) if (b[k] === null) delete b[k]; }
}));
const q = new URLSearchParams(location.search);
use(...state());
q.get('board') ? solo(q.get('board'), q.has('print')) : site();
await document.fonts.ready;
document.documentElement.dataset.ready = '1';
