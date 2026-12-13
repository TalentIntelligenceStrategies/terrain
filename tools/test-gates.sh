#!/usr/bin/env bash
# Proves every gate actually fires -- check-app.py and sync-tokens.py over the
# SOURCE tree, each watched refusing a violation planted on purpose.
#
# ONE SCRIPT, and not one per checker. The whole argument of this file is that
# every gate is in one place, each watched failing; a second script is the
# first step to a gate nobody runs.
#
# This exists because the first version of these checks was shell, and three of
# them silently did not run -- grep -P is absent on macOS, node --check never
# fired, and a subshell exit could not stop the publish. All three REPORTED
# CLEAN. The only way to trust a check is to watch it fail on purpose.
#
# IT TAKES NO ARGUMENT NOW. It used to want a path to a clean BUILD, because
# half of it planted violations into the generated gh-pages tree. Terrain
# publishes nothing, so check-publish.py, publish-prototype.sh and the fifteen
# plants that fed them are gone, along with the eight arithmetic plants that
# read the frozen prototype's landscape figures. What remains gates the source,
# which is the tree anybody now changes.
set -uo pipefail
cd "$(dirname "$0")/.."

pass=0; fail=0

# ══════════════════════════════════════════════════════════════════════════
# The SOURCE tree. check-app.py and sync-tokens.py.
# ══════════════════════════════════════════════════════════════════════════

# A source mirror: everything the two source checkers read, and nothing else.
mirror() {
  local d=$1
  mkdir -p "$d/products/search" "$d/brand"
  cp -R tools "$d"/
  cp brand/tokens.css brand/identity.md "$d/brand/"
  [ -d products/search/app ]  && cp -R products/search/app  "$d/products/search/"
  [ -d products/search/demo ] && cp -R products/search/demo "$d/products/search/"
  cp products/search/loading-lab.html "$d/products/search/" 2>/dev/null
}

runsrc() { # runsrc <name> <expected-substring> <checker-args> <setup-fn>
  local name=$1 want=$2 checker=$3 fn=$4
  local d; d=$(mktemp -d); mirror "$d"
  local tmp=$d                      # kept apart from d, which a setup function could reassign
  $fn "$tmp"
  local out; out=$(cd "$tmp" && python3 $checker 2>&1); local rc=$?
  case $tmp in /*) rm -rf "$tmp" ;; esac   # only ever an absolute temp path
  if [ $rc -ne 0 ] && grep -qi -- "$want" <<<"$out"; then
    printf '  PASS  %-34s (refused: %s)\n' "$name" "$want"; pass=$((pass+1))
  else
    printf '  FAIL  %-34s (rc=%s, wanted %q)\n' "$name" "$rc" "$want"
    sed 's/^/          /' <<<"$out" | head -4; fail=$((fail+1))
  fi
}

TOK=brand/tokens.css

# ── sync · the region must match tokens.css BYTE for byte ──
# THE VIOLATION GOES WHERE THE GATE LOOKS, which is sync-tokens.py's TARGETS
# and nothing else. These three planted into the PROTOTYPE, which stopped being
# a target when the analysis layer left — so for two commits they planted a
# violation in a file the gate does not read, and reported FAIL on a gate that
# was working perfectly. A test that fails for the wrong reason costs the same
# attention as one that passes for the wrong reason and buys less.
s_value()    { sed -i.bak 's|--border:#3A4148|--border:#3A4149|' "$1/products/search/loading-lab.html"; rm -f "$1"/products/search/*.bak; }
s_comment()  { sed -i.bak 's|even in L\*|even in L star|' "$1/products/search/loading-lab.html"; rm -f "$1"/products/search/*.bak; }
s_sentinel() { sed -i.bak 's|/\* ══ end tokens ══ \*/||' "$1/products/search/loading-lab.html"; rm -f "$1"/products/search/*.bak; }

# ── A · a component reading a primitive, a raw hex, or an inline alpha ──
a_prim()  { printf '.probe{color:var(--n-7)}\n'          > "$1/products/search/app/styles/90-probe.css"; }
a_hex()   { printf '.probe{color:#BADA55}\n'             > "$1/products/search/app/styles/90-probe.css"; }
a_alpha() { printf '.probe{color:rgba(0,0,0,.4)}\n'      > "$1/products/search/app/styles/90-probe.css"; }
# ── A · a raw hex in a MODULE. The gate read app/styles only, and main.mjs's
#    boot banner carried three Tailwind reds in an inline style the whole time.
a_hexjs() { printf 'export const probe = `<i style="color:#BADA55"></i>`;\n' \
                                                     > "$1/products/search/app/js/probe.mjs"; }
# ── B · a var() set by nothing, with no fallback. THE --rest SHAPE ──
b_novar() { printf '.probe{opacity:var(--rest)}\n'       > "$1/products/search/app/styles/90-probe.css"; }
# ── C · a custom property on :root outside tokens.css ──
c_root()  { printf ':root{--probe:#fff}\n'               > "$1/products/search/app/styles/90-probe.css"; }
# ── D · a token added to light and forgotten in dark ──
d_drift() { python3 - "$1/$TOK" <<'PY'
import io,sys
p=sys.argv[1]; s=io.open(p,encoding='utf-8').read()
s=s.replace('  --text-1:var(--n-10); --text-2:var(--n-8);\n',
            '  --probe:var(--n-1);\n  --text-1:var(--n-10); --text-2:var(--n-8);\n',1)
io.open(p,'w',encoding='utf-8').write(s)
PY
}
# ── E · a theme selector reaching into a component ──
e_theme() { printf ':root[data-theme="dark"] .probe{color:var(--text-1)}\n' > "$1/products/search/app/styles/90-probe.css"; }
# ── F · a base rule inside a hover gate. THE .pg-back SHAPE ──
f_base()  { printf '@media (hover:hover) and (pointer:fine){\n  .probe{display:inline-flex;height:30px}\n  .probe:hover{color:var(--text-1)}\n}\n' > "$1/products/search/app/styles/90-probe.css"; }
# ── a mirror class for a state ARIA already has a word for ──
m_mirror(){ printf '.probe.is-selected{color:var(--text-1)}\n' > "$1/products/search/app/styles/90-probe.css"; }
# ── H · a comment that closes early, orphaning its own '*/' ──
# THE 35-record.css SHAPE, and the reason this gate exists. The braces still
# balance, so the depth scanner passes; the prose between the two closers is
# consumed as a selector prelude and takes the ENTIRE rule after it down. Two
# plants, because the two halves fail differently: a stray closer mid-file and
# an opener that never closes at all.
h_orphan(){ printf '/* one */\n   two */\n.probe{color:var(--text-1)}\n' > "$1/products/search/app/styles/90-probe.css"; }
h_unterm(){ printf '.probe{color:var(--text-1)}\n/* never closed\n' > "$1/products/search/app/styles/90-probe.css"; }
# ── G · a printed token count that disagrees with tokens.css ──
# The one gate here whose subject is a DOCUMENT rather than code. It exists
# because the sentence it replaced asked three files to stay equal by memory
# and they did not.
# THE PLANT DOES NOT NAME THE REAL COUNT, and that is the point of the gate
# turned on its own test. It read `s|**31 semantic tokens**|**30...**|` and
# broke the day tokens.css went to 32 -- a test that has to be edited whenever
# the thing it guards changes is a second copy of the number it exists to stop
# anyone keeping. Any digits in, an impossible number out.
i_type() { printf '.probe{font-size:17px}\n'               > "$1/products/search/app/styles/90-probe.css"; }
# ── I · the same size written in the font shorthand, which the gate once missed ──
i_font() { printf ".probe{font:600 17px/1.3 'Urbanist',sans-serif}\\n" > "$1/products/search/app/styles/90-probe.css"; }
g_count() { sed -i.bak -E 's|[0-9]+ semantic tokens|999 semantic tokens|' "$1/brand/identity.md"; rm -f "$1"/brand/*.bak; }
# ── a second demo/ import outside main.mjs ──
x_demo()  { mkdir -p "$1/products/search/app/js" "$1/products/search/demo"; printf 'export const x=1\n' > "$1/products/search/demo/engine.mjs";
            printf "import {x} from '../../demo/engine.mjs'\nexport const y=x\n" > "$1/products/search/app/js/probe.mjs"; }

echo
echo "planting violations against the source tree:"
runsrc "token region · value edited"   "byte for byte"   "tools/sync-tokens.py --check" s_value
runsrc "token region · comment edited" "byte for byte"   "tools/sync-tokens.py --check" s_comment
runsrc "token region · sentinel gone"  "sentinel"        "tools/sync-tokens.py --check" s_sentinel
runsrc "A · component reads --n-*"     "primitive"       "tools/check-app.py"           a_prim
runsrc "A · raw hex in a component"    "raw hex"         "tools/check-app.py"           a_hex
runsrc "A · inline alpha"              "inline rgba"     "tools/check-app.py"           a_alpha
runsrc "A · raw hex in a module"       "in a module"     "tools/check-app.py"           a_hexjs
runsrc "B · var() set by nothing"      "declared nowhere" "tools/check-app.py"          b_novar
runsrc "C · :root outside tokens.css"  "custom property on" "tools/check-app.py"        c_root
runsrc "D · token added to light only" "stays light"     "tools/check-app.py"           d_drift
runsrc "E · theme selector on a class" "token swap"      "tools/check-app.py"           e_theme
runsrc "F · base rule in a hover gate" "base rule inside" "tools/check-app.py"          f_base
runsrc "mirror class for an ARIA state" "mirrors an ARIA" "tools/check-app.py"          m_mirror
runsrc "a second demo/ import"         "imported exactly once" "tools/check-app.py"     x_demo
runsrc "G · printed token count drifts" "prints 999 semantic" "tools/check-app.py"       g_count
runsrc "I · font-size off the scale"   "off the type scale" "tools/check-app.py"     i_type
runsrc "I · off-scale size in font:"   "off the type scale" "tools/check-app.py"     i_font
runsrc "H · comment closes early"      "selector prelude" "tools/check-app.py"           h_orphan
runsrc "H · comment never closes"      "unterminated"    "tools/check-app.py"           h_unterm

# ── K · the brand kit: what stays local must not be publishable ──
# publish-pages.py --check-kit runs the kit's refusals alone. Each plant copies
# the tracked kit into the mirror and adds the one thing that must be refused.
kit()      { mkdir -p "$1/tis-brand"; for p in index.html base brand content family studies; do cp -R "tis-brand/$p" "$1/tis-brand/"; done; }
k_notes()  { kit "$1"; python3 - "$1/tis-brand/content/mro.json" <<'PY'
import json,sys
p=sys.argv[1]; k=json.load(open(p,encoding='utf-8')); k['notes']={'en':['internal'],'zh':['internal']}
json.dump(k,open(p,'w',encoding='utf-8'),ensure_ascii=False)
PY
}
k_name()   { kit "$1"; printf '\nThe partner is Suntek Group.\n' >> "$1/tis-brand/brand/mro.md"; }
k_photo()  { kit "$1"; python3 - "$1/tis-brand/content/health.json" <<'PY'
import json,sys
p=sys.argv[1]; k=json.load(open(p,encoding='utf-8')); k['boards'][-1]['device']='local/imagery/health/t59.png'
json.dump(k,open(p,'w',encoding='utf-8'),ensure_ascii=False)
PY
}
k_raster() { kit "$1"; printf 'x' > "$1/tis-brand/content/shot.png"; }
runsrc "K · kit content carries notes"  "internal notes"  "tools/publish-pages.py --check-kit" k_notes
runsrc "K · kit names a partner"        "stays out of the public kit" "tools/publish-pages.py --check-kit" k_name
runsrc "K · kit carries a photograph"   "carries a photograph" "tools/publish-pages.py --check-kit" k_photo
runsrc "K · a raster in the kit"        "is a raster"     "tools/publish-pages.py --check-kit" k_raster

# ── S · the unit sites: what stays local must not be publishable ──
# publish-pages.py --check-sites runs the unit sites' refusals alone.
# Every name in a setup function is local: runsrc keeps its temp directory in $d and removes it
# afterwards, and a setup that reassigned d would send that rm at the working tree.
sites()    { local to=$1 unit part
             for unit in tis-site tis-ip tis-health; do mkdir -p "$to/$unit"; done; cp -R tis-site/base "$to/tis-site/"
             for part in index.html base content services terrain approach contact; do cp -R "tis-ip/$part" "$to/tis-ip/"; done
             for part in index.html base content corporate products science inquire; do cp -R "tis-health/$part" "$to/tis-health/"; done; }
s_name()   { sites "$1"; printf '\n<!-- made by 深禾 -->\n' >> "$1/tis-health/products/index.html"; }
s_raster() { sites "$1"; printf 'x' > "$1/tis-health/content/t59w.png"; }
s_figure() { sites "$1"; printf '\n/* 180M patents */\n' >> "$1/tis-ip/base/tokens.css"; }
s_price()  { sites "$1"; printf '\n<!-- NT$9,990 a month -->\n' >> "$1/tis-ip/services/index.html"; }
runsrc "S · a site names the manufacturer" "stays out of a public unit site" "tools/publish-pages.py --check-sites" s_name
runsrc "S · a raster in a site"         "is a raster"     "tools/publish-pages.py --check-sites" s_raster
runsrc "S · a site carries a record count" "stays out of a public unit site" "tools/publish-pages.py --check-sites" s_figure
runsrc "S · a site carries a price"     "stays out of a public unit site" "tools/publish-pages.py --check-sites" s_price

echo "and the clean source tree itself:"
for c in "tools/check-app.py" "tools/sync-tokens.py --check"; do
  if out=$(python3 $c 2>&1); then
    printf '  PASS  %-34s (%s)\n' "${c#tools/} accepts it" "$(tr -d '\n' <<<"$out" | xargs | cut -c1-70)"; pass=$((pass+1))
  else
    printf '  FAIL  %-34s\n' "${c#tools/} REJECTS a clean tree"; sed 's/^/          /' <<<"$out" | head -6; fail=$((fail+1))
  fi
done
echo
echo "$pass passed, $fail failed"
[ "$fail" -eq 0 ]
