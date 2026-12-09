#!/bin/bash
# Checks that keep the kit honest. Run from anywhere:  bash tis-brand/tools/check.sh
cd "$(dirname "$0")/.." || exit 1
fail=0
say() { printf '%-5s %s\n' "$1" "$2"; }

# 1 · templates read tokens only: no hex and no rgb() in base/kit.css
if grep -nE '#[0-9A-Fa-f]{3,8}\b|rgba?\(' base/kit.css | grep -v '^\s*/\*' >/dev/null; then
  say FAIL "base/kit.css carries a raw colour:"; grep -nE '#[0-9A-Fa-f]{3,8}\b|rgba?\(' base/kit.css; fail=1
else say ok "base/kit.css reads tokens only"; fi

# 2 · the kit's product tiles differ from Terrain's (../brand/tiles) only in the face colour
for f in brand/tiles/*.svg; do b=$(basename "$f"); if ! diff <(sed -e "s/#3A4750/#2C3238/;s/#27333B/#1E2227/;s/#1F2C34/#16191C/" "$f" | grep -v "In this folder the face\|near-black originals" | sed "s/the IP slate face/the slate face/") "../brand/tiles/$b" >/dev/null; then say FAIL "$f differs from Terrain's tile by more than its face colour"; fail=1; fi; done
say ok "kit tiles differ from Terrain's only in the face colour"

# 3 · nothing tracked carries what stays local: the stripped names, notes, a device photograph
if grep -rnIi -E 'lotus|深禾|suntek|pg union|fairtech' --exclude-dir=local --exclude=check.sh . >/dev/null; then say FAIL "a tracked file names a partner or the unapproved product brand:"; grep -rnIil -E 'lotus|深禾|suntek|pg union|fairtech' --exclude-dir=local --exclude=check.sh .; fail=1; else say ok "no tracked file names a partner or the unapproved product brand"; fi
if node -e 'const fs=require("fs");let bad=0;for(const u of ["corporate","ip","mro","health"]){const k=JSON.parse(fs.readFileSync("content/"+u+".json"));if(k.notes)bad=1;for(const b of k.boards)if(b.device||b.image)bad=1}process.exit(bad)'; then say ok "public content has no notes and no photograph"; else say FAIL "a public content file carries notes or a photograph"; fail=1; fi

# 4 · every language pair is complete: a field written as { en, zh } has both
node -e '
const fs=require("fs");let bad=0,n=0;
const walk=(v,p)=>{if(!v||typeof v!=="object")return;if(!Array.isArray(v)&&("en" in v||"zh" in v)&&Object.keys(v).every(k=>k==="en"||k==="zh")){n++;for(const l of ["en","zh"]){const x=v[l];if(x==null||x===""||(Array.isArray(x)&&!x.length)){console.log("FAIL  "+p+" has no "+l);bad++}}return}
for(const [k,x] of Object.entries(v))walk(x,p+"/"+k)};
for(const u of ["corporate","ip","mro","health"])walk(JSON.parse(fs.readFileSync("content/"+u+".json")),u);
console.log((bad?"FAIL ":"ok   ")+` ${n} text fields carry both languages`);process.exit(bad?1:0)' || fail=1

# 5 · exports, where they exist on this machine, are the size their format says
if [ -d local/exports ]; then node -e '
const fs=require("fs"),F={avatar:[400,400],"avatar-sm":[300,300],cover:[1128,191],square:[1200,1200],portrait:[1080,1350],landscape:[1200,627]};let bad=0,n=0;
for(const u of ["corporate","ip","mro","health"]){const k=JSON.parse(fs.readFileSync("content/"+u+".json"));for(const b of k.boards)for(const l of (b.template==="avatar"||b.template==="cover")?[""]:["en/","zh/"]){
const car=b.template==="carousel",f="local/exports/"+u+"/"+l+b.id+(car?".pdf":".png");if(!fs.existsSync(f)){console.log("FAIL  missing "+f);bad++;continue}n++;if(car)continue;
const d=fs.readFileSync(f),w=d.readUInt32BE(16),h=d.readUInt32BE(20),[W,H]=F[b.template==="cover"?"cover":b.format];
if(w!==W||h!==H){console.log(`FAIL  ${f} is ${w}x${h}, wants ${W}x${H}`);bad++}}}
console.log((bad?"FAIL ":"ok   ")+` ${n} exports present, PNGs at their LinkedIn sizes`);process.exit(bad?1:0)' || fail=1
else say skip "no local exports on this machine"; fi
exit $fail
