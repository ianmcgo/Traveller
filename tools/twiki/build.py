import json, os, re, subprocess, sys

D = os.path.dirname(os.path.abspath(__file__))
S = os.path.dirname(D)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(S, '..', 'work', 'site', 'wiki.html')
VERSION = sys.argv[2] if len(sys.argv) > 2 else ''
CORE = 'Traveller Core Rulebook 2022 (Mongoose Publishing)'
TWIKI = 'Traveller Wiki (wiki.travellerrpg.com)'

def slug(t):
    return re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-')

def js(o):
    return json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')

ART = []
IMG = {}

def add(title, kind, text, src, aliases=None, img=None, tag=None):
    a = dict(title=title, slug=slug(title), kind=kind, text=text.strip(), src=src, aliases=aliases or [], ew=None, dz=None)
    if tag:
        a['tag'] = tag
    ART.append(a)
    if img:
        IMG.setdefault(a['slug'], []).extend(img)
    return a

def parse_pages(path):
    raw = open(path, encoding='utf-8').read()
    for block in re.split(r'^@@ ', raw, flags=re.M)[1:]:
        head, _, body = block.partition('\n---\n')
        lines = head.strip().split('\n')
        title = lines[0].strip()
        meta = {}
        for l in lines[1:]:
            k, _, v = l.partition(':')
            meta.setdefault(k.strip(), []).append(v.strip())
        kind = meta.get('kind', ['topic'])[0]
        src = [s.strip() for v in meta.get('src', []) for s in v.split(';') if s.strip()]
        aliases = [s.strip() for v in meta.get('aka', []) for s in v.split(',') if s.strip()]
        img = []
        for v in meta.get('img', []):
            f, _, cap = v.partition('|')
            img.append(['assets/images/' + f.strip(), cap.strip() or title, CORE])
        add(title, kind, body, src or [TWIKI], aliases, img or None, (meta.get('tag') or [None])[0])

def ships():
    cb = [x for x in (os.path.join(S, 'tools2', 'c10build.py'), os.path.join(S, 'c10build.py')) if os.path.exists(x)][0]
    code = open(cb, encoding='utf-8').read()
    env = {}
    m = re.search(r'(SHIPS=\[.*?\n\]\n)(.*?)(CRAFT=\[.*?\n\]\n)', code, re.S)
    exec(m.group(1), env)
    exec(m.group(3), env)
    imgs = set(os.listdir(os.path.join(os.path.dirname(os.path.abspath(OUT)), 'assets', 'images')))
    for sh in env['SHIPS'] + env['CRAFT']:
        small = sh in env['CRAFT']
        rows = [('Tech level', sh.get('tl')), ('Hull', sh.get('hull')), ('Hull points', sh.get('hp')), ('Armour', sh.get('arm')),
                ('Manoeuvre drive', f"Thrust {sh['th']}" if sh.get('th') else None), ('Jump drive', f"Jump-{sh['j']}" if sh.get('j') else None),
                ('Power', sh.get('pw')), ('Fuel', sh.get('fuel')), ('Bridge', sh.get('bridge')), ('Computer', sh.get('comp')),
                ('Sensors', sh.get('sens')), ('Weapons', sh.get('wpn')), ('Systems', sh.get('sys')), ('Software', sh.get('sw')),
                ('Crew', sh.get('crew')), ('Staterooms', sh.get('st')), ('Cargo', f"{sh['cargo']} tons" if sh.get('cargo') else None),
                ('Maintenance', f"{sh['maint']} per month" if sh.get('maint') else None), ('Cost', sh.get('cost'))]
        tbl = '| Statistic | Value |\n| --- | --- |\n' + '\n'.join(f'| {k} | {str(v).replace("|", "/")} |' for k, v in rows if v not in (None, ''))
        ty = f" (Type {sh['ty']})" if sh.get('ty') else ''
        kindword = 'small craft' if small else 'starship'
        text = f"{sh['d']}\n\n## Statistics\n\n{tbl}\n\n## In play\n\nThe {sh['n']}{ty} is one of the standard {kindword} designs in the 2022 Core Rulebook. Travellers who roll a ship benefit during character creation can end up with one, and the Rules section of this app has the full design and deck notes in the Common Spacecraft chapter."
        p = sh['pg'].split('-')[0]
        img = None
        for f in (f'p{int(p):03d}-s.jpg', f'p{int(p):03d}-0.jpg'):
            if f in imgs:
                img = [['assets/images/' + f, sh['n'], CORE]]
                break
        add(sh['n'], 'vehicle', text, [CORE + ', Common Spacecraft chapter'], [], img, tag='Small craft' if small else 'Starship' + ty)

def careers():
    js_src = os.path.join(S, 'data', 'careers.js')
    out = subprocess.run(['node', '-e', "const fs=require('fs');eval(fs.readFileSync(process.argv[1],'utf8')+';globalThis.C=CAREERS');process.stdout.write(JSON.stringify(C))", js_src], capture_output=True, text=True, check=True).stdout
    names = {'STR': 'STR', 'DEX': 'DEX', 'END': 'END', 'INT': 'INT', 'EDU': 'EDU', 'SOC': 'SOC'}
    for c in json.loads(out):
        q = c.get('qual')
        qual = 'Automatic (forced entry)' if c.get('forced') else (f"{q[0]} {q[1]}+" if q else 'Automatic')
        t = [c['desc'], '', '## Entry', '', f"Qualification: **{qual}**."]
        if c.get('needPsi'):
            t.append('Only characters who have tested positive for psionic strength can enter this career.')
        if c.get('autoQual'):
            t.append(f"Automatic entry with {c['autoQual'][0]} {c['autoQual'][1]}+.")
        if c.get('ageDM'):
            t.append('Older applicants find it harder to be accepted.')
        t += ['', '## Assignments', '', '| Assignment | What you do | Survival | Advancement |', '| --- | --- | --- | --- |']
        for a in c['assign']:
            sv = f"{a['surv'][0]} {a['surv'][1]}+" if a.get('surv') else '-'
            ad = f"{a['adv'][0]} {a['adv'][1]}+" if a.get('adv') else '-'
            t.append(f"| {a['n']} | {a.get('d', '')} | {sv} | {ad} |")
        cols = [('Personal Development', c.get('pd')), ('Service Skills', c.get('ss')), ('Advanced Education', c.get('ae'))]
        cols += [(next((x['n'] for x in c['assign'] if x['id'] == k), k), v) for k, v in (c.get('at') or {}).items()]
        if c.get('off'):
            cols.append(('Officer', c['off']))
        cols = [x for x in cols if x[1]]
        t += ['', '## Skills and training', '']
        if c.get('aeMin'):
            t.append(f"Advanced Education needs EDU {c['aeMin']}+.")
            t.append('')
        t.append('| 1D | ' + ' | '.join(n for n, _ in cols) + ' |')
        t.append('| --- |' + ' --- |' * len(cols))
        for i in range(6):
            t.append(f'| {i + 1} | ' + ' | '.join((v[i] if i < len(v) else '-') for _, v in cols) + ' |')
        if c.get('ranks'):
            t += ['', '## Ranks', '']
            for k, rl in c['ranks'].items():
                an = 'All assignments' if k == 'all' else next((x['n'] for x in c['assign'] if x['id'] == k), k)
                if isinstance(rl, list):
                    t += [f'### {an}', '', '| Rank | Title | Bonus |', '| --- | --- | --- |']
                    t += [f"| {i} | {(r or ['', ''])[0] or '-'} | {(r or ['', ''])[1] or '-'} |" for i, r in enumerate(rl)]
                    t.append('')
        if c.get('oranks'):
            t += ['### Officer ranks', '', '| Rank | Title | Bonus |', '| --- | --- | --- |']
            t += [f"| {i} | {(r or ['', ''])[0] or '-'} | {(r or ['', ''])[1] or '-'} |" for i, r in enumerate(c['oranks'])]
            t.append('')
        t += ['', '## Mustering out', '', '| Roll | Cash | Benefit |', '| --- | --- | --- |']
        for i in range(7):
            cash = c['cash'][i] if i < len(c.get('cash', [])) else '-'
            cash = f"Cr{cash:,}" if isinstance(cash, int) else cash
            t.append(f"| {i + 1} | {cash} | {c['ben'][i] if i < len(c.get('ben', [])) else '-'} |")
        t += ['', '## Events and mishaps', '', f"Every term rolls 2D on the {c['name']} events table, and a failed survival roll means a roll on its mishap table instead, usually ending the career. The Character Generator rolls these for you and explains each result."]
        t += ['', 'Use the Character Generator to play through this career with dice rolls and events.']
        add(c['name'], 'career', '\n'.join(t), [CORE + ', Careers chapter'], [c['name'] + ' career'], tag='Career')

def lore():
    for f in sorted(os.listdir(os.path.join(S, 'lore', 'wiki'))):
        raw = open(os.path.join(S, 'lore', 'wiki', f), encoding='utf-8').read().split('\n')
        title = raw[0].lstrip('# ').strip()
        img = None
        body = []
        for l in raw[1:]:
            if l.startswith('blurb:'):
                continue
            if l.startswith('img:'):
                img = [['assets/images/' + l[4:].strip(), title, CORE]]
                continue
            body.append(l)
        text = re.sub(r'\n(?!\n)(?=## )', '\n\n', '\n'.join(body))
        text = re.sub(r'(## [^\n]+)\n(?!\n)', r'\1\n\n', text)
        add(title, 'lore', text, [CORE + ', setting chapters (summarised)'], None, img)

def norm(t):
    t = re.sub(r'\(.*?\)', '', t.lower())
    t = re.sub(r'^(book|adventure|supplement|double adventure|alien module|special supplement|lbb|referee\'s aid|alien modul) ?[\d-]*:? ', '', t.strip())
    t = re.sub(r'^(mongoose 2nd|mongoose traveller|pirates of drinax|deepnight revelation|golden age starships \d+|t5|traveller 5|t5\.10 book \d):? ', '', t)
    return re.sub(r'[^a-z0-9]', '', t)

def squash(titles):
    groups, rest = {}, []
    for t in titles:
        m = re.match(r'^(.*?)[ ,]*(\d+)$', t)
        if m and len(m.group(1)) > 2:
            groups.setdefault(m.group(1).strip(), []).append(int(m.group(2)))
        else:
            rest.append(t)
    for base, nums in groups.items():
        nums = sorted(set(nums))
        if len(nums) >= 3:
            rest.append(f'{base} (issues {nums[0]}-{nums[-1]})' if nums[-1] - nums[0] + 1 == len(nums) else f'{base} ({len(nums)} issues, {nums[0]}-{nums[-1]})')
        else:
            rest += [f'{base} {n}' for n in nums]
    return sorted(set(rest), key=str.lower)

def editions():
    sys.path.insert(0, D)
    from editions_data import EDITIONS
    pubs = json.load(open(os.path.join(D, 'pubs.json'), encoding='utf-8'))
    for e in EDITIONS:
        t = [e['text'].strip(), '', '## At a glance', '', '| Fact | Detail |', '| --- | --- |']
        for k, v in e['facts']:
            t.append(f'| {k} | {v} |')
        known = set()
        for cat, books in e['books']:
            t += ['', f'## {cat}', '']
            for b in books:
                t.append('- ' + b)
                known.add(norm(b))
        if e.get('pubs'):
            extra = [x for x in pubs[e['pubs']] if norm(x) not in known and norm(x)]
            extra = squash(extra)
            if extra:
                t += ['', '## Everything else listed for this edition', '', 'Other books, magazines, licensed and third-party titles that the Traveller Wiki lists for this edition, including translations.', '']
                t += ['- ' + x for x in extra]
        if e.get('note'):
            t += ['', e['note']]
        add(e['title'], 'game', '\n'.join(t), e['src'], e.get('aka', []))
    return EDITIONS

def main():
    eds = editions()
    for f in sorted(os.listdir(D)):
        if f.endswith('.txt'):
            parse_pages(os.path.join(D, f))
    ships()
    careers()
    lore()
    seen = {}
    for a in ART:
        if a['slug'] in seen:
            raise SystemExit('duplicate slug ' + a['slug'])
        seen[a['slug']] = 1
    missing = [a['slug'] for a in ART if not a['src']]
    if missing:
        raise SystemExit('no src: ' + ', '.join(missing))
    cfg = dict(
        id='traveller', name='Traveller Wiki',
        desc='An encyclopedia of Traveller: every edition and its books, the ships, aliens, careers, history, people, places and powers of Charted Space.',
        games=[e['title'] for e in eds], gamesLabel='Editions', gameKind='Edition', loreLabel='Setting overviews', facKind='Interstellar power',
        credit='Traveller is a trademark of Far Future Enterprises, and the current edition is published by Mongoose Publishing. This is an unofficial fan reference for a private group, written in our own words.',
        kindList=[['vehicle', 'Starships and small craft', 'Ship'], ['species', 'Aliens and peoples', 'Species'], ['career', 'Careers', 'Career'],
                  ['event', 'History and events', 'History'], ['person', 'People', 'Person'], ['place', 'Places', 'Place'],
                  ['group', 'Organisations', 'Organisation'], ['item', 'Technology and terms', 'Technology'], ['book', 'Books and fiction', 'Book'],
                  ['topic', 'Overviews', 'Overview']],
        home=dict(tag='The Traveller encyclopedia',
                  lead='Everything about Traveller in one place: the history of the game through every edition with full book lists, and an encyclopedia of the Third Imperium setting with its ships, aliens, careers, history, people and places.',
                  gameNotes={e['title']: e['note_short'] for e in eds}, facLabel='Interstellar powers',
                  other='Rules summaries live in the Rules section of the app. Supplements will be added to both as they are uploaded.'))
    tpl = open(os.path.join(D, 'wiki.tpl.html'), encoding='utf-8').read()
    w = tpl.replace('__WIKI_NAME__', cfg['name']).replace('__WIKI_DESC__', cfg['desc']).replace('__WIKI_CFG__', js(cfg))
    w = w.replace('__ARCARD_JS__', open(os.path.join(D, 'ar_card.js'), encoding='utf-8').read().replace('__ARDESC__', '{}')).replace('__ARCARD_CSS__', open(os.path.join(D, 'ar_card.css'), encoding='utf-8').read())
    w = w.replace('__DATA__', js({'factions': [], 'glossary': [], 'stratagems': []})).replace('__DZTEAMS__', '{}').replace('__DZGLOSS__', '[]')
    w = w.replace('__WIKI_ARTICLES__', js(ART)).replace('__WIKI_IMAGES__', js(IMG)).replace('__REF_LINKS__', '{}')
    import datetime
    built = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    stamp = f'<span class="ver" id="ver"></span><script>document.getElementById("ver").textContent="v{VERSION} \u00b7 "+new Date("{built}").toLocaleString(undefined,{{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}})</script>'
    w = w.replace('<span class="brand">' + cfg['name'] + '</span>', '<span class="brand">' + cfg['name'] + ' ' + stamp + '</span>', 1)
    w = w.replace('</style>', 'header.top .brand .ver{font-size:.75rem;font-weight:400;color:var(--muted);margin-left:8px;letter-spacing:0}\n</style>', 1)
    open(OUT, 'w', encoding='utf-8').write(w)
    from collections import Counter
    print(OUT, len(w), 'bytes', len(ART), 'pages', dict(Counter(a['kind'] for a in ART)))

main()
