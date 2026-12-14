import glob,os,re,json,html,collections,sys
src=sys.argv[1]; out=sys.argv[2]; src1=sys.argv[3]
CH=[(3,'Introduction'),(8,'Traveller Creation'),(58,'Skills and Tasks'),(73,'Combat'),(80,'Encounters and Dangers'),(97,'Equipment'),(136,'Vehicles'),(149,'Spacecraft Operations'),(164,'Space Combat'),(176,'Spacecraft Construction'),(188,'Common Spacecraft'),(228,'Psionics'),(238,'Trade'),(246,'World and Universe Creation')]
def chap(p):
    c=None
    for i,(s,n) in enumerate(CH):
        if p>=s: c=i
    return c
pages={};src_used={}
for f in sorted(glob.glob(src+'/*.txt')):
    b=os.path.basename(f)[:-4]; bk=int(b[1]); idx=int(b.split('-')[1])
    pg=idx-1 if bk==1 else 132+idx
    t2=open(f,encoding='utf-8',errors='replace').read()
    bad=0
    for l in t2.splitlines():
        cells=[c for c in re.split(r'\s{3,}',l.strip()) if c]
        if len(cells)>=2 and sum(1 for c in cells if len(c)>30 and c.count(' ')>=4)>=1: bad+=1
    p3=os.path.join(src1,os.path.basename(f))
    pages[pg]=open(p3).read() if os.path.exists(p3) else t2
    src_used[pg]='psm3' if bad>=3 else 'psm3-spaced'
cnt=collections.Counter()
for t in pages.values():
    for l in set(x.strip() for x in t.splitlines()):
        if l: cnt[re.sub(r'\s+',' ',l)]+=1
vocab=collections.Counter()
for t in pages.values():
    for l in t.splitlines():
        if l.upper()!=l: vocab.update(w.lower() for w in re.findall(r'[A-Za-z]{3,}',l))
boiler={l for l,c in cnt.items() if c>=6 and (l.upper()==l or len(l)<25)}
vowel=re.compile(r'[aeiouyAEIOUY]')
def wordy(s):
    toks=re.findall(r"[A-Za-z]+",s)
    if not toks: return 0
    good=[t for t in toks if len(t)>1 and vowel.search(t) and not re.search(r'[a-z][A-Z]',t)]
    return len(good)/len(toks)
def fixcr(m):
    return 'Cr'+m.group(1).translate(str.maketrans('iIlLsSoOD','111155000'))
def clean(s):
    s=re.sub(r'^(\s*)[e«©®]\s+\|?(?=[A-Za-z])',r'\1• ',s)
    s=re.sub(r'\bCr([0-9iIlLsSoO,]+)\b',fixcr,s)
    s=re.sub(r'(?<=\s)(=|-_-|_-|-_|=-)(?=\s|$)','-',s)
    s=s.replace('—','-').replace('—','-').replace('‘',"'").replace('’',"'").replace('“','"').replace('”','"')
    return s
def is_row(l):
    cells=[c for c in re.split(r'\s{3,}',l.strip()) if c]
    return cells if len(cells)>=2 else None
def esc(s): return html.escape(s,quote=False)
def inline(s):
    s=esc(s)
    s=re.sub(r'\b(DM[+-]?\d+)',r'<b>\1</b>',s)
    s=re.sub(r'\((page \d+)\)',lambda m:'(<a class="pl" data-p="%s">%s</a>)'%(m.group(1)[5:],m.group(1)),s)
    return s
def heading_kind(s):
    if len(s)>48 or len(s)<3: return None
    letters=re.sub(r'[^A-Za-z]','',s)
    if len(letters)<3: return None
    if s.endswith(('.',',',';')): return None
    s=s.strip(' ,.|\\/_-')
    up=sum(c.isupper() for c in letters)/len(letters)
    if up>0.85 and wordy(s)>=0.6 and all(vocab[w.lower()]>=2 for w in re.findall(r'[A-Za-z]{3,}',s)): return 'h3'
    words=s.split()
    if len(words)<=6 and all(vocab[w.lower()]>=2 for w in re.findall(r'[A-Za-z]{3,}',s)) and all(w[0].isupper() or w.lower() in ('and','of','the','to','a','in','on','for','or','with') for w in words if w[0].isalpha()) and wordy(s)>=0.7 and not re.search(r'\d',s): return 'h4'
    return None
def render(pg,text):
    lines=[clean(l.rstrip()) for l in text.splitlines()]
    lines=[l for l in lines if re.sub(r'\s+',' ',l.strip()) not in boiler]
    blocks=[];cur=[]
    for l in lines+['']:
        if not l.strip():
            if cur: blocks.append(cur); cur=[]
        else: cur.append(l)
    outh=[];heads=[];plain=[]
    tbl=None
    def flush_tbl():
        nonlocal tbl
        if tbl:
            n=max(len(r) for r in tbl)
            rows=''.join('<tr>'+''.join(('<th>' if i==0 and k==0 and len(tbl)>2 else '<td>')+inline(c)+('</th>' if i==0 and k==0 and len(tbl)>2 else '</td>') for k,c in enumerate(r))+'</tr>' for i,r in enumerate(tbl))
            rows=rows.replace('<tr><th>','<tr class="hd"><td>').replace('</th>','</td>')
            outh.append('<div class="tw"><table>'+rows+'</table></div>')
            tbl=None
    for bl in blocks:
        rows=[is_row(l) for l in bl]
        nrow=sum(1 for r in rows if r)
        if nrow>=max(2,len(bl)*0.5):
            if tbl is None: tbl=[]
            for l,r in zip(bl,rows):
                if r: tbl.append(r)
                elif tbl and len(l.strip())<30 and not heading_kind(l.strip()): tbl[-1][-1]+=' '+l.strip()
                else: tbl.append([l.strip()])
                plain.append(' '.join(r) if r else l.strip())
            continue
        flush_tbl()
        if len(bl)>=3 and sum(len(l.strip()) for l in bl)/len(bl)<36 and sum(1 for l in bl if re.search(r'\d',l))>=len(bl)*0.5:
            outh.append('<div class="tw"><table class="rl">'+''.join('<tr><td>'+inline(re.sub(r'\s+',' ',l.strip()))+'</td></tr>' for l in bl)+'</table></div>')
            plain.append(' '.join(re.sub(r'\s+',' ',l.strip()) for l in bl))
            continue
        txt=' '.join(re.sub(r'\s+',' ',l.strip()) for l in bl)
        txt=re.sub(r'(\w)- (\w)',lambda m:m.group(1)+m.group(2) if m.group(2).islower() else m.group(0),txt)
        if wordy(txt)<0.55 and not re.search(r'\d',txt): continue
        if len(txt)<4: continue
        if outh and outh[-1].startswith('<p>') and not re.search(r'[.:!?)"]</p>$',outh[-1]) and txt[:1].islower():
            outh[-1]=outh[-1][:-4]+' '+inline(txt)+'</p>'; plain.append(txt); continue
        hk=heading_kind(txt) if len(bl)==1 else None
        plain.append(txt)
        if hk:
            txt=txt.strip(' ,.|\\/_-')
            hid='p%d-%d'%(pg,len(heads))
            heads.append((hk,txt.title() if hk=='h3' else txt,hid))
            outh.append('<%s id="%s">%s</%s>'%(hk,hid,esc(txt.title() if hk=='h3' else txt),hk))
        elif re.match(r'^(\d{1,2}|[•\-*])\s',txt) and len(txt)<400:
            outh.append('<p class="li">'+inline(txt)+'</p>')
        else:
            outh.append('<p>'+inline(txt)+'</p>')
    flush_tbl()
    return '\n'.join(outh),heads,' '.join(plain)
arts=collections.defaultdict(list)
for f in sorted(glob.glob(out+'/assets/images/*.jpg')):
    n=os.path.basename(f); arts[int(n[1:4])].append(n)
data=[]
for pg in sorted(pages):
    h,heads,plain=render(pg,pages[pg])
    c=chap(pg)
    data.append({'p':pg,'c':c,'h':h,'hd':[[k,t,i] for k,t,i in heads if k=='h3' or not any(x[0]=='h3' for x in heads)],'t':plain,'a':arts.get(pg,[])})
json.dump({'chapters':[[s,n] for s,n in CH],'pages':data},open(out+'/book.json','w'),separators=(',',':'))
print(len(data),sum(len(d['h']) for d in data))
