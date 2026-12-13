// TIS sites · one engine for the unit sites (tis-ip/, tis-health/). A page is a list of typed
// sections in content/<page>.json; what every page shares (the bar, the footer, small strings) is
// in content/site.json. English is the default and 繁體中文 is the second language.
//   ?lang=zh      繁體中文
//   ?public       the page as it would publish: no local photographs
//   ?still        no entrance motion (for screenshots)
//
// The shell says which site and page it is:  <html data-site="ip" data-page="services" data-root="../">
//
// Photographs are not public. A site that has them keeps them in its local/ folder, which git
// ignores, and they are read on this machine only. Without them a slot is an empty frame.

import { background } from '../../tis-brand/base/bg.js';

const root = document.documentElement;
const SITE = root.dataset.site, PAGE = root.dataset.page, ROOT = root.dataset.root || '';
const KEY = `tis-${SITE}-lang`;
const esc = (s = '') => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const q = () => new URLSearchParams(location.search);

let S, P, LANG;            // the site's shared content, this page's content, the language
const HAS = {};            // which device photographs exist on this machine

const t = v => (v && typeof v === 'object' ? v[LANG] ?? v.en : v) ?? '';
const T = v => esc(t(v));
// a heading: in Chinese each phrase holds together, so a line breaks after the comma
const H = v => (LANG === 'zh' ? t(v).split(/(?<=[，、：])/).map(x => `<span class="ph">${esc(x)}</span>`).join('') : T(v));
// a link inside the site is written from the site's root; the shell says how far up that is
const U = h => (/^(https?:|mailto:|#)/.test(h) ? h : (ROOT + h) || './');
const ext = h => (/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '');

// the TIS cube, as in tis-brand/base/kit.js
const FACES = [
  '638.46,455.19 638.64,455.19 776.68,364.9 777.05,364.67 639.63,273.74 502.39,182.97 638.69,92.59 639.05,92.36 501.84,2.62 501.68,2.53 87.46,273.37 87.09,273.63 227.16,365.22 227.32,365.34 364.81,274.18 501.7,364.72 638.36,455.14',
  '74.44,292.6 74.44,444.7 212.46,530.2 212.46,674.02 74.88,588.77 74.44,588.52 74.44,726.72 488.06,997.17 488.5,997.47 488.5,843.46 352.78,759.38 352.78,617.98 488.06,701.78 488.5,702.06 488.5,563.35 74.88,292.9',
  '925.42,443.57 925.56,443.48 925.56,292.6 511.64,563.26 511.5,563.35 511.5,795.06 718.53,667.3 718.53,715.98 511.64,845.21 511.5,845.3 511.5,997.47 925.42,726.81 925.56,726.72 925.56,493.26 720.83,619.62 720.83,571.38',
];
const cube = `<svg class="cube" viewBox="0 0 1000 1000" aria-hidden="true">${FACES.map(p => `<polygon points="${p}"/>`).join('')}</svg>`;

// Lucide, 1.5 stroke
const ico = d => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const UP = ico('<path d="M7 7h10v10"/><path d="M7 17 17 7"/>');          // arrow-up-right
const ARROW = ico('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>');      // arrow-right
const CHECK = ico('<path d="M20 6 9 17l-5-5"/>');                        // check

// the unit's own background from the LinkedIn kit (crosses for Health, the landscape for IP),
// drawn at a chosen size and cropped to whatever it fills
const field = (w, h, at = 'xMaxYMin') => background(S.register, w, h, 'post').replace('preserveAspectRatio="none"', `preserveAspectRatio="${at} slice"`);

// ── parts ──
// on a narrow phone a long unit name gives way to its short form (the full name is the link's label)
const lock = () => `<span class="lock" lang="en">${cube}<span><b>TIS</b> ${S.unit_short ? `<span class="lock-full">${esc(S.unit)}</span><span class="lock-short">${esc(S.unit_short)}</span>` : esc(S.unit)}</span></span>`;
const btn = (a, kind = 'solid', cls = '') => `<a class="btn btn-${kind} ${cls}" href="${esc(U(a.href))}"${ext(a.href)}><span>${T(a.label)}</span><i class="arr">${UP}</i></a>`;
const more = a => `<a class="more" href="${esc(U(a.href))}"${ext(a.href)}><span>${T(a.label)}</span>${ARROW}</a>`;
const chip = v => `<span class="chip">${T(v)}</span>`;
const R = (i = 0) => `data-reveal style="--i:${i}"`;
const actions = (a, i) => (a?.length ? `<div class="actions"${i == null ? '' : ' ' + R(i)}>${a.map((x, n) => (x.kind === 'link' ? more(x) : btn(x, x.kind || (n ? 'ghost' : 'solid')))).join('')}</div>` : '');
const points = l => (l?.length ? `<ul class="points">${l.map(x => `<li>${CHECK}<span>${T(x)}</span></li>`).join('')}</ul>` : '');
const dl = (l, cls = 'creds') => `<dl class="${cls}">${l.map(c => `<div><dt>${T(c.label)}</dt><dd${c.mono ? ' class="num"' : ''}>${c.href ? `<a href="${esc(U(c.href))}"${ext(c.href)}>${T(c.value)}</a>` : T(c.value)}</dd></div>`).join('')}</dl>`;
const sechead = (s, id, i = 0) => `<div class="sec-head" ${R(i)}>
    ${s.label ? `<p class="label">${T(s.label)}</p>` : ''}
    <h2 id="${id}">${H(s.heading)}</h2>
    ${s.lede ? `<p class="lede">${T(s.lede)}</p>` : ''}
  </div>`;

const head = () => `
  <header class="topnav">
    <div class="wrap topnav-in">
      <a class="nav-home" href="${esc(U(''))}" aria-label="${esc('TIS ' + S.unit)}"${PAGE === 'home' ? ' aria-current="page"' : ''}>${lock()}</a>
      <nav class="nav-links" id="menu" aria-label="${T(S.ui.primary_nav)}">
        <ul>${S.nav.map((n, i) => `<li style="--i:${i}"><a href="${esc(U(n.href))}"${n.page === PAGE ? ' aria-current="page"' : ''}>${T(n.label)}</a></li>`).join('')}</ul>
      </nav>
      <div class="nav-end">
        <div class="seg" role="group" aria-label="${T(S.ui.language)}">
          <button type="button" data-lang="en" lang="en" aria-pressed="${LANG === 'en'}">EN<span class="vh">glish</span></button>
          <button type="button" data-lang="zh" lang="zh-Hant" aria-pressed="${LANG === 'zh'}">中<span class="vh">文</span></button>
        </div>
        <a class="btn btn-solid btn-sm" href="${esc(U(S.nav_cta.href))}">${T(S.nav_cta.label)}</a>
        <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="menu" aria-label="${T(S.ui.menu)}"><i></i><i></i></button>
      </div>
    </div>
  </header>`;

// a device on the ground, its label beneath it. No photograph: a frame that names the model.
const device = (key, o = {}) => {
  const m = S.devices.find(x => x.key === key);
  const img = HAS[key]
    ? `<img src="${ROOT}local/${key}.png" width="1000" height="1000" alt="${esc(m.model)} ${T(S.ui.device_alt)}" decoding="async">`
    : `<div class="slot"><b lang="en">${esc(m.model)}</b><span>${T(S.ui.slot)}</span></div>`;
  return `<figure class="device device-${key}${HAS[key] ? '' : ' is-slot'}">
    <div class="device-img">${img}</div>
    ${o.label === false ? '' : `<figcaption><b class="model" lang="en">${esc(m.model)}</b>${chip(S.ui.pending)}</figcaption>`}
  </figure>`;
};

// a product tile: the silver edge, the slate face, two letters (brand/identity.md §6)
const ptile = (code, name) => (name
  ? `<span class="ptile" role="img" aria-label="${esc(name)}"><span aria-hidden="true">${esc(code)}</span></span>`
  : `<span class="ptile" aria-hidden="true"><span>${esc(code)}</span></span>`);

// what stands in a hero or a band: the devices (Health) or the product tiles (IP)
const stage = m => {
  if (!m) return '';
  if (m.kind === 'devices') return `<div class="stage stage-devices"><div class="glow" aria-hidden="true"></div>${m.keys.map(k => device(k, { label: m.labels !== false })).join('')}</div>`;
  if (m.kind === 'tiles') return `<div class="stage stage-tiles"><div class="glow" aria-hidden="true"></div>${S.products.map((p, i) => `<span class="st" style="--n:${i}">${ptile(p.code, p.name)}</span>`).join('')}</div>`;
  return '';
};

// ── sections ──
const SECTIONS = {
  // the home page's hero: as tall as the screen under the bar, words at the lower left
  hero: s => `
    <section class="hero${s.band ? ' band' : ''}" aria-labelledby="hero-h">
      ${field(1500, 900)}
      <div class="wrap hero-in">
        <div class="hero-copy">
          ${s.label ? `<p class="label" ${R(0)}>${T(s.label)}</p>` : ''}
          <h1 id="hero-h" ${R(1)}>${H(s.title)}</h1>
          <p class="lede" ${R(2)}>${T(s.lede)}</p>
          ${actions(s.actions, 3)}
        </div>
        ${s.media ? `<div class="hero-media" ${R(2)}>${stage(s.media)}</div>` : ''}
      </div>
    </section>`,

  // an inner page's hero: a breadcrumb rail, the headline beside its lede, then a wide band
  pageHero: s => `
    <section class="phero" aria-labelledby="hero-h">
      <nav class="crumbs" aria-label="${T(S.ui.breadcrumb)}"><div class="wrap"><ol>
        <li><a href="${esc(U(''))}">${T(S.ui.home)}</a></li>
        <li aria-current="page">${T(s.crumb)}</li>
      </ol></div></nav>
      <div class="wrap phero-in">
        <h1 id="hero-h" ${R(0)}>${H(s.title)}</h1>
        <div class="phero-side" ${R(1)}>
          <p class="lede">${T(s.lede)}</p>
          ${actions(s.actions)}
        </div>
      </div>
      ${s.band === false ? '' : `<div class="wrap"><div class="phero-band band" ${R(2)}>
        ${field(1400, 480, 'xMaxYMid')}
        ${s.statement ? `<p class="phero-line">${H(s.statement)}</p>` : ''}
        ${stage(s.media)}
      </div></div>`}
    </section>`,

  // a strip of columns divided by hairlines
  strip: (s, id) => `
    <section class="strip${s.heading && !s.hide_heading ? ' strip-headed' : ''}" aria-labelledby="${id}">
      <div class="wrap">
        ${s.hide_heading ? `<h2 class="vh" id="${id}">${T(s.heading)}</h2>` : sechead(s, id)}
        <div class="strip-in" style="--cols:${s.items.length}">
          ${s.items.map((a, i) => `<article class="strip-i" ${R(i)}>
            ${a.label ? `<p class="label">${T(a.label)}</p>` : ''}
            <h3>${T(a.title)}</h3><p>${T(a.body)}</p>${a.cta ? more(a.cta) : ''}
          </article>`).join('')}
        </div>
      </div>
    </section>`,

  // full-width trays, mirrored in turn: words on one side, a white tile on the other
  trays: (s, id) => `
    <section class="sec" aria-labelledby="${id}">
      <div class="wrap">
        ${sechead(s, id)}
        <div class="trays">
          ${s.items.map((m, i) => `
            <article class="tray${i % 2 ? ' tray-flip' : ''}"${m.id ? ` id="${esc(m.id)}"` : ''} ${R(0)}>
              <div class="tray-copy">
                <div class="tray-top">
                  ${m.chip ? chip(m.chip) : ''}
                  ${m.label ? `<p class="label">${m.code ? ptile(m.code) : ''}<span>${T(m.label)}</span></p>` : ''}
                  <h3 class="${m.big ? 'tray-name' : 'tray-line'}"${m.big ? ' lang="en"' : ''}>${m.big ? T(m.title) : H(m.title)}</h3>
                  ${m.body ? `<p class="copy">${T(m.body)}</p>` : ''}
                  ${points(m.points)}
                </div>
                ${m.cta ? more(m.cta) : ''}
              </div>
              <div class="tray-media tray-media-${m.media.kind}">${traymedia(m.media)}</div>
            </article>`).join('')}
        </div>
      </div>
    </section>`,

  // words on one side, a ruled list on the other
  split: (s, id) => `
    <section class="sec" aria-labelledby="${id}">
      <div class="wrap split">
        <div class="split-copy" ${R(0)}>
          ${s.label ? `<p class="label">${T(s.label)}</p>` : ''}
          <h2 id="${id}">${H(s.heading)}</h2>
          ${[].concat(s.body || []).map(p => `<p class="lede">${T(p)}</p>`).join('')}
          ${actions(s.actions)}
        </div>
        <div class="split-list" ${R(1)}>
          ${s.partner ? `<div class="partner"><img src="${esc(ROOT + s.partner.mark)}" alt="${esc(s.partner.name)}" width="${s.partner.w}" height="${s.partner.h}"><p>${T(s.partner.line)}</p></div>` : ''}
          ${s.list ? dl(s.list) : ''}
          ${s.note ? `<p class="note">${T(s.note)}</p>` : ''}
        </div>
      </div>
    </section>`,

  // numbered rows under one dark rule: a process, in order
  rows: (s, id) => `
    <section class="sec" aria-labelledby="${id}">
      <div class="wrap">
        ${sechead(s, id)}
        <ol class="rows">
          ${s.items.map((a, i) => `<li ${R(0)}>
            <span class="num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <h3>${T(a.title)}</h3>
            <div class="rows-body"><p>${T(a.body)}</p>${a.chip ? chip(a.chip) : ''}</div>
          </li>`).join('')}
        </ol>
      </div>
    </section>`,

  // a grid of cells with hairlines between them
  bento: (s, id) => `
    <section class="sec" aria-labelledby="${id}">
      <div class="wrap">
        ${sechead(s, id)}
        <div class="bento" style="--cols:${s.cols || s.items.length}" ${R(0)}>
          ${s.items.map((a, i) => `<article class="cell">
            <span class="num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <h3>${T(a.title)}</h3><p>${T(a.body)}</p>
          </article>`).join('')}
        </div>
      </div>
    </section>`,

  // the five Terrain products, one card each
  products: (s, id) => `
    <section class="sec" aria-labelledby="${id}">
      <div class="wrap">
        ${sechead(s, id)}
        <ul class="pgrid${s.detail ? ' pgrid-detail' : ''}">
          ${S.products.map((p, i) => `<li class="pcard" id="${esc(p.code.toLowerCase())}" ${R(i % 3)}>
            <div class="pcard-top">${ptile(p.code)}${chip(p.status)}</div>
            <h3><span lang="en">${esc(p.name)}</span>${LANG === 'zh' ? `<span class="pcard-zh">${esc(p.zh)}</span>` : ''}</h3>
            <p>${T(s.detail ? p.detail : p.line)}</p>
            ${s.detail ? `<p class="fine">${T(S.ui.delivered_by)} ${T(p.by)}</p>` : ''}
            ${s.detail && p.cta ? more(p.cta) : ''}
          </li>`).join('')}
        </ul>
        ${s.cta ? `<div class="sec-foot" ${R(0)}>${more(s.cta)}</div>` : ''}
      </div>
    </section>`,

  // one line, in the band
  statement: (s, id) => `
    <section class="sec" aria-labelledby="${id}">
      <div class="wrap"><div class="statement band" ${R(0)}>
        ${field(1400, 420, 'xMaxYMid')}
        ${s.label ? `<p class="label">${T(s.label)}</p>` : ''}
        <h2 id="${id}">${H(s.heading)}</h2>
        ${s.body ? `<p class="lede">${T(s.body)}</p>` : ''}
      </div></div>
    </section>`,

  // a plain notice: principles, limits, what is not promised
  notice: (s, id) => `
    <section class="sec" aria-labelledby="${id}">
      <div class="wrap split">
        <div class="split-copy" ${R(0)}>
          ${s.label ? `<p class="label">${T(s.label)}</p>` : ''}
          <h2 id="${id}">${H(s.heading)}</h2>
          ${s.lede ? `<p class="lede">${T(s.lede)}</p>` : ''}
        </div>
        <ul class="ruled" ${R(1)}>${s.items.map(a => `<li>${a.title ? `<h3>${T(a.title)}</h3>` : ''}<p>${T(a.body)}</p></li>`).join('')}</ul>
      </div>
    </section>`,

  // the inquiry form. It has no server: it opens the visitor's own email with the message written.
  form: (s, id) => `
    <section class="sec" aria-labelledby="${id}">
      <div class="wrap"><div class="contact" ${R(0)}>
        <div class="contact-side band">
          ${field(700, 900, 'xMaxYMin')}
          <h2 id="${id}">${H(s.heading)}</h2>
          ${s.lede ? `<p class="lede">${T(s.lede)}</p>` : ''}
          ${dl(S.facts, 'facts')}
        </div>
        <form class="contact-form" novalidate data-to="${esc(S.email)}" data-subject="${T(s.subject)}">
          ${s.fields.map(f => formfield(f)).join('')}
          ${s.consent ? `<label class="check"><input type="checkbox" name="consent" required><span>${T(s.consent)}</span></label>` : ''}
          <button type="submit" class="btn btn-solid btn-wide"><span>${T(s.submit)}</span><i class="arr">${UP}</i></button>
          <p class="form-status" role="status"></p>
          ${(s.notes || []).map(n => `<p class="fine">${T(n)}</p>`).join('')}
        </form>
      </div></div>
    </section>`,

  // the closing: the one thing on the page with the metal edge
  closing: (s, id) => `
    <section class="sec" aria-labelledby="${id}">
      <div class="wrap"><div class="lead" ${R(0)}><div class="closing">
        ${field(1400, 520, 'xMaxYMid')}
        <h2 id="${id}">${H(s.heading)}</h2>
        <p class="lede">${T(s.lede)}</p>
        ${actions(s.actions)}
      </div></div></div>
    </section>`,
};

function traymedia(m) {
  if (m.kind === 'device') return device(m.key, { label: false });
  if (m.kind === 'steps') return `${m.title ? `<p class="label">${T(m.title)}</p>` : ''}<ol class="steps">${m.items.map((a, i) => `<li><span class="num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><div><b>${T(a.title)}</b>${a.body ? `<p>${T(a.body)}</p>` : ''}</div></li>`).join('')}</ol>`;
  if (m.kind === 'spec') return `${m.title ? `<p class="label">${T(m.title)}</p>` : ''}${dl(m.items, 'spec')}${m.sample ? `<p class="sample"><span class="fine">${T(m.sample.label)}</span><b class="num">${T(m.sample.value)}</b></p>` : ''}`;
  return '';
}

function formfield(f) {
  const id = 'f-' + f.name, desc = ` aria-describedby="${f.placeholder ? `f-${f.name}-h ` : ''}f-${f.name}-e"`, req = f.required ? ' required aria-required="true"' : '';
  const opt = f.required ? '' : ` <span class="opt">${T(S.ui.optional)}</span>`;
  if (f.type === 'choice') return `<fieldset class="field"><legend>${T(f.label)}</legend><div class="chips">${f.options.map((o, i) => `<label class="pick"><input type="radio" name="${esc(f.name)}" value="${T(o)}"${i === 0 && f.required ? ' checked' : ''}><span>${T(o)}</span></label>`).join('')}</div></fieldset>`;
  const ctl = f.type === 'textarea'
    ? `<textarea id="${id}" name="${esc(f.name)}" rows="5"${req}${desc}></textarea>`
    : `<input id="${id}" name="${esc(f.name)}" type="${f.type || 'text'}"${f.auto ? ` autocomplete="${f.auto}"` : ''}${req}${desc}>`;
  return `<div class="field${f.half ? ' field-half' : ''}"><label for="${id}">${T(f.label)}${opt}</label>${ctl}${f.placeholder ? `<p class="hint" id="${id}-h">${T(f.placeholder)}</p>` : ''}<p class="err" id="${id}-e" hidden>${T(S.ui.required)}</p></div>`;
}

const foot = () => `
  <footer class="foot">
    <div class="wrap">
      <div class="foot-top">
        <div class="foot-brand">${lock()}<p>${T(S.footer.company)}</p><p class="fine">${T(S.footer.line)}</p></div>
        <nav class="foot-nav" aria-label="${T(S.ui.footer_nav)}">
          ${S.footer.columns.map(c => `<div><h2>${T(c.title)}</h2><ul>${c.links.map(n => `<li><a href="${esc(U(n.href))}"${ext(n.href)}>${T(n.label)}</a></li>`).join('')}</ul></div>`).join('')}
        </nav>
      </div>
      ${S.footer.partner ? `<p class="foot-partner"><span>${T(S.footer.partner.label)}</span><img src="${esc(ROOT + S.footer.partner.mark)}" alt="${esc(S.footer.partner.name)}" width="${S.footer.partner.w}" height="${S.footer.partner.h}"></p>` : ''}
      <div class="foot-end">
        <p class="fine foot-legal">${S.footer.details.map(d => `<span>${T(d)}</span>`).join('')}</p>
        <p class="fine">${T(S.footer.copyright)}</p>
      </div>
    </div>
  </footer>`;

// ── entrance: content is visible by default. It is hidden only once this script knows it can
//    bring it back, and a timer brings everything in if the observer never fires. ──
function reveal() {
  if (q().has('still') || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  root.classList.add('reveals');
  const all = [...document.querySelectorAll('[data-reveal]')];
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  all.forEach(el => io.observe(el));
  setTimeout(() => all.forEach(el => el.classList.add('in')), 3000);
}

function draw() {
  root.lang = LANG === 'zh' ? 'zh-Hant' : 'en';
  root.classList.remove('reveals', 'menu-open');
  document.title = PAGE === 'home' ? t(P.title) : `${t(P.title)} · TIS ${S.unit}`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', t(P.description));
  document.body.innerHTML = `<a class="skip" href="#main">${T(S.ui.skip)}</a>
    ${head()}
    <main id="main" tabindex="-1">${P.sections.map((s, i) => SECTIONS[s.type](s, s.id || `s${i}-h`)).join('')}</main>
    ${foot()}`;
}

const lang = () => (q().get('lang') || (() => { try { return localStorage.getItem(KEY); } catch { return null; } })()) === 'zh' ? 'zh' : 'en';

function setLang(l, push = true) {
  LANG = l;
  try { localStorage.setItem(KEY, l); } catch {}
  if (push) { const p = q(); p.set('lang', l); history.pushState(null, '', '?' + p + location.hash); }
  draw();
}

// the phone menu: the same list of links, opened as a sheet over the page
function menu(open) {
  const b = document.querySelector('.nav-toggle'); if (!b) return;
  const was = b.getAttribute('aria-expanded') === 'true';
  b.setAttribute('aria-expanded', open);
  b.setAttribute('aria-label', t(open ? S.ui.close : S.ui.menu));
  root.classList.toggle('menu-open', open);
  document.querySelectorAll('main, .foot').forEach(el => { el.inert = open; });
  if (open) document.querySelector('.nav-links a')?.focus({ preventScroll: true });
  else if (was) b.focus({ preventScroll: true });
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-lang],.nav-toggle,.nav-links a');
  if (!b) return;
  if (b.matches('.nav-toggle')) return menu(b.getAttribute('aria-expanded') !== 'true');
  if (b.matches('.nav-links a')) return menu(false);
  setLang(b.dataset.lang);
  document.querySelector(`[data-lang="${b.dataset.lang}"]`)?.focus();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
addEventListener('popstate', () => setLang(lang(), false));

// the form writes an email in the visitor's own mail program; nothing is sent from this page
document.addEventListener('submit', e => {
  const f = e.target.closest('.contact-form'); if (!f) return;
  e.preventDefault();
  let first = null;
  f.querySelectorAll('.field').forEach(w => {
    const c = w.querySelector('input:not([type=radio]),textarea'), err = w.querySelector('.err'); if (!c || !err) return;
    const bad = !c.checkValidity();
    err.hidden = !bad; c.setAttribute('aria-invalid', bad);
    if (bad) { err.textContent = t(c.validity.valueMissing ? S.ui.required : S.ui.invalid); first ??= c; }
  });
  const consent = f.querySelector('[name=consent]'), status = f.querySelector('.form-status');
  if (!first && consent && !consent.checked) first = consent;
  if (first) { status.textContent = t(first === consent ? S.ui.consent_needed : S.ui.fix); status.dataset.state = 'error'; return first.focus(); }
  const lines = [];
  f.querySelectorAll('fieldset.field, div.field').forEach(w => {
    const label = (w.querySelector('legend') || w.querySelector('label')).firstChild.textContent.trim();
    const v = w.matches('fieldset') ? w.querySelector('input:checked')?.value : w.querySelector('input,textarea').value.trim();
    if (v) lines.push(`${label}: ${v}`);
  });
  location.href = `mailto:${f.dataset.to}?subject=${encodeURIComponent(f.dataset.subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  status.dataset.state = 'ok';
  status.textContent = t(S.ui.sent);
});

const get = async f => (await fetch(`${ROOT}content/${f}.json`, { cache: 'no-store' })).json();
[S, P] = await Promise.all([get('site'), get(PAGE)]);
const LOCAL = ['127.0.0.1', 'localhost'].includes(location.hostname) && !q().has('public');
if (LOCAL && S.devices) await Promise.all(S.devices.map(async m => {
  const r = await fetch(`${ROOT}local/${m.key}.png`, { method: 'HEAD' }).catch(() => null);
  HAS[m.key] = !!r && r.ok;
}));
LANG = lang();
draw();
reveal();
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
await document.fonts.ready;
root.dataset.ready = '1';
