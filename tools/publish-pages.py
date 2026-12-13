#!/usr/bin/env python3
"""publish-pages — assemble the gh-pages tree and push it.

═══ THE FENCE MOVED, AND THIS IS WHAT IT ADMITS ═══════════════════════════════
`tools/` read "everything CI runs, that can refuse" while nothing was published.
Something is published now, so the fence widens by exactly one kind: a publisher
that REFUSES BEFORE IT WRITES. That qualifier is the whole of the rule — the
script this replaces (`publish-prototype.sh`) checked nothing and rotted pointing
at a frozen file. Every refusal below is a thing that has to be true before a
stranger can open the result.

═══ WHAT GOES UP, AND WHY EACH PIECE ══════════════════════════════════════════
  app/      the product         (from products/search/app/)
  demo/     the fake engine     (from products/search/demo/) — the seam has to survive, because a corpus that
            fails to load must fall back rather than show a dead page
  brand/    fonts and the two Innovue marks the attribution line renders
  corpus/   engine.mjs · data.mjs · figures/ · thumbs/ AND NOTHING ELSE
            (from products/search/corpus/)
  tis-brand/  the TIS brand kit: one page, four units, two languages
            (from tis-brand/, BY NAMED PATH). tis-brand/local/ holds what is not
            public (internal notes, an unconfirmed figure, device photographs,
            exports) and is never in the set; the kit checks below refuse a
            tree where any of it has leaked into a tracked file.

THE PUBLISHED TREE KEEPS ITS OLD SHAPE so the shared URL, /terrain/app/, does
not move. In the repository the app sits three levels below brand/ and links
it as '../../../brand/'; on the site it sits one level below, so every staged
app/ file has that one prefix rewritten to '../brand/', and a staged file that
still carries it is refused.

WHAT STAYS LOCAL IS NAMED RATHER THAN FILTERED. corpus/raw/ (58M of scraped
HTML) and corpus/patents/ (19M of intermediate JSON) are build inputs the app
never loads. corpus/FINDINGS.md is an internal test report. corpus/build.py and
corpus/fetch.py are scrapers. None of them is product, and a publisher that
copied a directory wholesale would have shipped all five.

═══ THE PATHS ARE ROOT-RELATIVE AND THAT IS LOAD-BEARING ══════════════════════
corpus/engine.mjs builds figure srcs as '../corpus/<path>'. Those resolve
against the DOCUMENT, which is /app/index.html, so they land at /corpus/<path>.
The published tree therefore has to keep app/ and corpus/ as siblings at the
root. Flattening app/ to the root would break every drawing on the site.
"""
import subprocess as sp
import shutil
import sys
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SEARCH = ROOT / 'products' / 'search'
BRANCH = 'gh-pages'

# Whole directories that go up as they are: published name -> source.
TREES = {'app': SEARCH / 'app', 'demo': SEARCH / 'demo', 'brand': ROOT / 'brand'}
REPO_BRAND, SITE_BRAND = '../../../brand/', '../brand/'

# corpus/ is named file by file, because it is the one directory where what
# stays back is larger than what goes.
CORPUS_FILES = ['engine.mjs', 'data.mjs']
CORPUS_TREES = ['figures', 'thumbs']

# tis-brand/ is named path by path for the same reason corpus/ is: local/ sits
# beside these, and a directory copy is how it would travel.
KIT = ROOT / 'tis-brand'
KIT_PATHS = ['index.html', 'base', 'brand', 'content', 'family', 'studies']
# What the public copy of the kit must not say: partners that are not named in
# public, and a product brand whose owner has not approved its use.
KIT_NEVER = ('lotus', '深禾', 'suntek', 'pg union', 'fairtech')
RASTERS = ('.png', '.jpg', '.jpeg', '.gif', '.webp', '.bmp', '.tiff')

# The unit sites (IP Strategy & Licensing, Health) and the engine they share, named path by path
# for the same reason: tis-health/local/ holds the manufacturer's photographs.
SITES = {
    'tis-site': ['base'],
    'tis-ip': ['index.html', 'base', 'content', 'services', 'terrain', 'approach', 'contact'],
    'tis-health': ['index.html', 'base', 'content', 'corporate', 'products', 'science', 'inquire'],
}
# What a unit site must not say, beyond the names the kit refuses: a price, and Innovue's record
# count, which needs Innovue's confirmation before it is public.
SITE_NEVER = KIT_NEVER + ('nt$', 'twd', '180m', '180 million', '1.8 billion', '18 億', '1.8 億')

FAIL = []


def refuse(msg):
    FAIL.append(msg)


def run(*args, **kw):
    return sp.run(args, cwd=kw.pop('cwd', ROOT), capture_output=True, text=True, **kw)


def checks():
    """Everything that must be true before a stranger can open this."""

    # 1 · THE GATES. Publishing a tree CI would reject is publishing a tree
    #     nobody has checked.
    for cmd in (['python3', 'tools/check-app.py'],
                ['python3', 'tools/sync-tokens.py', '--check']):
        if run(*cmd).returncode != 0:
            refuse(f"{' '.join(cmd)} fails — fix the tree before publishing it")

    # 2 · A CLEAN TREE, so the published bytes match a commit somebody can read.
    #     A site built from uncommitted edits is a site nothing in the history
    #     explains.
    if run('git', 'status', '--porcelain').stdout.strip():
        refuse('working tree is dirty — commit first, so the site matches a commit')

    # 3 · THE CORPUS IS PRESENT AND IS THE RUNTIME SET.
    for f in CORPUS_FILES:
        if not (SEARCH / 'corpus' / f).is_file():
            refuse(f'corpus/{f} is missing — the site would fall back to demo/')
    for d in CORPUS_TREES:
        if not (SEARCH / 'corpus' / d).is_dir():
            refuse(f'corpus/{d}/ is missing — drawings would 404')

    # 4 · NOTHING LOCAL-ONLY RIDES ALONG. These are named because a directory
    #     copy is how each of them would have travelled.
    for never in ('raw', 'patents', 'FINDINGS.md', 'build.py', 'fetch.py', 'index.json'):
        if never in CORPUS_FILES or never in CORPUS_TREES:
            refuse(f'corpus/{never} is in the publish set and must not be')

    # 5 · NOTHING LOCAL-ONLY GOES UP WHOLESALE. rounds/ holds captures of
    #     Innovue's build and reference/ their research; neither is in TREES,
    #     and this asserts that rather than trusting it.
    for tree in TREES:
        if tree in ('rounds', 'corpus', 'reference'):
            refuse(f'{tree} must not be published wholesale')

    # 6 · THE BRAND KIT CARRIES NOTHING THAT STAYS LOCAL.
    check_kit()

    # 7 · NEITHER DO THE UNIT SITES.
    check_sites()


def kit_files():
    for name in KIT_PATHS:
        src = KIT / name
        if src.is_file():
            yield src
        elif src.is_dir():
            yield from (f for f in sorted(src.rglob('*')) if f.is_file() and f.name != '.DS_Store')


def check_kit():
    """The brand kit is public the moment it is staged. Refuse what must stay local."""
    import json
    if 'local' in KIT_PATHS:
        refuse('tis-brand/local is in the publish set and must not be')
    for name in KIT_PATHS:
        if not (KIT / name).exists():
            refuse(f'tis-brand/{name} is missing — the kit would publish broken')
    for f in kit_files():
        rel = f.relative_to(ROOT)
        if 'local' in f.relative_to(KIT).parts:
            refuse(f'{rel} is under local/ and must not be published')
        if f.suffix.lower() in RASTERS:
            refuse(f'{rel} is a raster — the kit publishes no photograph or export')
            continue
        try:
            t = f.read_text(encoding='utf-8')
        except UnicodeDecodeError:
            refuse(f'{rel} is not text — the kit publishes text files only')
            continue
        low = t.lower()
        for word in KIT_NEVER:
            if word in low:
                refuse(f'{rel} names "{word}", which stays out of the public kit')
        if f.parent == KIT / 'content' and f.suffix == '.json':
            k = json.loads(t)
            if 'notes' in k:
                refuse(f'{rel} carries internal notes — move them to tis-brand/local/')
            for b in k.get('boards', []):
                if b.get('device') or b.get('image'):
                    refuse(f'{rel} board {b.get("id")} carries a photograph — it stays in tis-brand/local/')


def site_files():
    for site, paths in SITES.items():
        for name in paths:
            src = ROOT / site / name
            if src.is_file():
                yield src
            elif src.is_dir():
                yield from (f for f in sorted(src.rglob('*')) if f.is_file() and f.name != '.DS_Store')


def check_sites():
    """A unit site is public the moment it is staged. Refuse what must stay local."""
    for site, paths in SITES.items():
        if 'local' in paths:
            refuse(f'{site}/local is in the publish set and must not be')
        for name in paths:
            if not (ROOT / site / name).exists():
                refuse(f'{site}/{name} is missing — the site would publish broken')
    for f in site_files():
        rel = f.relative_to(ROOT)
        if 'local' in rel.parts:
            refuse(f'{rel} is under local/ and must not be published')
        if f.suffix.lower() in RASTERS:
            refuse(f'{rel} is a raster — a unit site publishes no photograph')
            continue
        try:
            low = f.read_text(encoding='utf-8').lower()
        except UnicodeDecodeError:
            refuse(f'{rel} is not text — a unit site publishes text files only')
            continue
        for word in SITE_NEVER:
            if word in low:
                refuse(f'{rel} carries "{word}", which stays out of a public unit site')


def stage(dest: Path):
    for site, paths in SITES.items():
        for name in paths:
            src, to = ROOT / site / name, dest / site / name
            to.parent.mkdir(parents=True, exist_ok=True)
            if src.is_dir():
                shutil.copytree(src, to, dirs_exist_ok=True, ignore=shutil.ignore_patterns('.DS_Store'))
            else:
                shutil.copy2(src, to)

    for name in KIT_PATHS:
        src, to = KIT / name, dest / 'tis-brand' / name
        to.parent.mkdir(parents=True, exist_ok=True)
        if src.is_dir():
            shutil.copytree(src, to, dirs_exist_ok=True, ignore=shutil.ignore_patterns('.DS_Store'))
        else:
            shutil.copy2(src, to)

    for name, src in TREES.items():
        shutil.copytree(src, dest / name, dirs_exist_ok=True,
                        ignore=shutil.ignore_patterns('.DS_Store'))

    for f in (dest / 'app').rglob('*'):
        if f.suffix in ('.html', '.mjs', '.css') and f.is_file():
            t = f.read_text(encoding='utf-8')
            if REPO_BRAND in t:
                f.write_text(t.replace(REPO_BRAND, SITE_BRAND), encoding='utf-8')

    corpus = dest / 'corpus'
    corpus.mkdir(parents=True, exist_ok=True)
    for f in CORPUS_FILES:
        shutil.copy2(SEARCH / 'corpus' / f, corpus / f)
    for d in CORPUS_TREES:
        shutil.copytree(SEARCH / 'corpus' / d, corpus / d, dirs_exist_ok=True,
                        ignore=shutil.ignore_patterns('.DS_Store'))

    # .nojekyll — Pages otherwise runs Jekyll, which SKIPS any directory whose
    # name begins with an underscore and adds a build step to a site that has
    # none. Nothing here is named that way today; the file is here so that the
    # day something is, it does not vanish silently.
    (dest / '.nojekyll').write_text('')

    # THE ROOT IS A REDIRECT, NOT A COPY OF THE APP. app/ has to stay a
    # directory because corpus/ is its sibling in every figure src; so the root
    # sends the visitor one level down rather than duplicating index.html with
    # different relative paths.
    (dest / 'index.html').write_text(
        '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="robots" content="noindex, nofollow">\n'
        '<meta http-equiv="refresh" content="0; url=./app/">\n'
        '<title>TIS Terrain</title>\n'
        '<link rel="canonical" href="./app/">\n'
        '</head>\n<body>\n'
        '<p><a href="./app/">TIS Terrain</a></p>\n'
        '</body>\n</html>\n')

    # NOINDEX FOR THE WHOLE SITE. This is a pre-release product shown to a
    # named few, not a launch. robots.txt is at the root rather than a meta tag
    # in app/index.html because the product should not carry a fact about where
    # one copy of it happens to be hosted.
    (dest / 'robots.txt').write_text('User-agent: *\nDisallow: /\n')

    left = [str(f.relative_to(dest)) for f in (dest / 'app').rglob('*')
            if f.is_file() and f.suffix in ('.html', '.mjs', '.css')
            and REPO_BRAND in f.read_text(encoding='utf-8')]
    if left:
        raise SystemExit(f'refusing to publish: {left} still link {REPO_BRAND}')


def dry_run():
    import tempfile
    with tempfile.TemporaryDirectory() as d:
        stage(Path(d))
        n = sum(1 for f in Path(d).rglob('*') if f.is_file())
        tops = sorted(p.name for p in Path(d).iterdir())
        print(f'dry run: {n} files would be published at {tops}')
    return 0


def main():
    if '--dry-run' in sys.argv:
        return dry_run()
    if '--check-kit' in sys.argv:
        # the kit's refusals alone, so tools/test-gates.sh can watch each one fire
        check_kit()
        for f in FAIL:
            print(f'refusing to publish: {f}', file=sys.stderr)
        return 1 if FAIL else 0
    if '--check-sites' in sys.argv:
        # the unit sites' refusals alone, for tools/test-gates.sh
        check_sites()
        for f in FAIL:
            print(f'refusing to publish: {f}', file=sys.stderr)
        return 1 if FAIL else 0
    checks()
    if FAIL:
        print('refusing to publish:', file=sys.stderr)
        for f in FAIL:
            print(f'  · {f}', file=sys.stderr)
        return 1

    sha = run('git', 'rev-parse', '--short', 'HEAD').stdout.strip()
    work = ROOT / '.gh-pages-worktree'

    if work.exists():
        run('git', 'worktree', 'remove', '--force', str(work))
        shutil.rmtree(work, ignore_errors=True)

    # THE WORKTREE IS BUILT ON THE REMOTE TIP, NOT THE LOCAL REF. Nothing here
    # ever checks gh-pages out, so the local branch is whatever it was the last
    # time anybody did — and building on a stale ref produces a push that is
    # either rejected as non-fast-forward, which is what happened, or accepted
    # and silently drops whatever was published in between.
    r = run('git', 'fetch', 'origin', BRANCH)
    if r.returncode != 0:
        print(r.stderr, file=sys.stderr)
        return 1

    r = run('git', 'worktree', 'add', '--force', '--detach',
            str(work), f'origin/{BRANCH}')
    if r.returncode != 0:
        print(r.stderr, file=sys.stderr)
        return 1

    try:
        # Empty the branch, then restage. A publish that only adds files leaves
        # whatever the last one wrote, and a deleted page keeps serving.
        for child in work.iterdir():
            if child.name == '.git':
                continue
            shutil.rmtree(child) if child.is_dir() else child.unlink()

        stage(work)

        # -f BECAUSE THE RASTER RULE REFUSES corpus/**.png ON main AND STILL
        # SHOULD. The rule exists to stop a stray capture being staged by
        # `git add -A`; here every path is named by this file and checked above,
        # which is the deliberate, one-line-each act the rule asks for.
        run('git', 'add', '-f', '-A', cwd=work)
        if not run('git', 'status', '--porcelain', cwd=work).stdout.strip():
            print('gh-pages already matches this tree — nothing to publish')
            return 0

        r = run('git', 'commit', '-q', '-m', f'Publish the app at {sha}', cwd=work)
        if r.returncode != 0:
            print(r.stdout + r.stderr, file=sys.stderr)
            return 1
        # HEAD:branch BECAUSE THE WORKTREE IS DETACHED. It has no branch name to
        # push, which is the point: the ref that moves is the remote's, and it
        # moves only from the commit just built on top of what it already had.
        r = run('git', 'push', 'origin', f'HEAD:{BRANCH}', cwd=work)
        if r.returncode != 0:
            print(r.stdout + r.stderr, file=sys.stderr)
            return 1
        print(f'published {sha} to {BRANCH}')
    finally:
        run('git', 'worktree', 'remove', '--force', str(work))
        shutil.rmtree(work, ignore_errors=True)

    return 0


if __name__ == '__main__':
    raise SystemExit(main())
