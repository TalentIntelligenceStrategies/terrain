#!/usr/bin/env node
// Export every board of every unit, in both languages, at LinkedIn's true pixel size.
//   node tools/export.mjs                    all four units, English and 中文
//   node tools/export.mjs ip                 one unit
//   node tools/export.mjs ip zh              one unit, one language
//   node tools/export.mjs ip zh ip-cover     one board
// PNG for single boards, PDF for carousels, into local/exports/<unit>/<en|zh>/ (ignored by git).
// Run on this machine it includes what local/<unit>.json adds.
// Avatars and covers carry no words, so they are written once, into local/exports/<unit>/.
// Needs the local server:  python3 -m http.server 8765 --bind 127.0.0.1   (from the repository root)
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = process.env.KIT_URL || 'http://127.0.0.1:8765/tis-brand';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FORMATS = { avatar: [400, 400], 'avatar-sm': [300, 300], cover: [1128, 191], square: [1200, 1200], portrait: [1080, 1350], landscape: [1200, 627] };

const [onlyUnit, onlyLang, onlyBoard] = process.argv.slice(2);
const chrome = args => execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--virtual-time-budget=9000', ...args], { stdio: 'ignore' });

let n = 0, bad = 0;
for (const unit of ['corporate', 'ip', 'mro', 'health']) {
  if (onlyUnit && unit !== onlyUnit) continue;
  const kit = JSON.parse(readFileSync(join(ROOT, 'content', unit + '.json'), 'utf8'));
  for (const lang of ['en', 'zh']) {
    if (onlyLang && lang !== onlyLang) continue;
    for (const b of kit.boards) {
      if (onlyBoard && b.id !== onlyBoard) continue;
      const neutral = b.template === 'avatar' || b.template === 'cover';
      if (neutral && lang === 'zh' && !onlyLang) continue;
      const out = join(ROOT, 'local', 'exports', unit, neutral ? '' : lang);
      mkdirSync(out, { recursive: true });
      const url = `${BASE}/?unit=${unit}&lang=${lang}&board=${b.id}`;
      const f = join(out, b.id + (b.template === 'carousel' ? '.pdf' : '.png'));
      if (b.template === 'carousel') chrome(['--no-pdf-header-footer', `--print-to-pdf=${f}`, url + '&print=1']);
      else { const [w, h] = FORMATS[b.template === 'cover' ? 'cover' : b.format]; chrome([`--window-size=${w},${h}`, `--screenshot=${f}`, url]); }
      const ok = existsSync(f); if (!ok) bad++;
      console.log(ok ? 'ok  ' : 'FAIL', f.slice(ROOT.length + 1));
      n++;
    }
  }
}
console.log(`${n} exported${bad ? `, ${bad} failed` : ''}`);
process.exit(bad ? 1 : 0);
