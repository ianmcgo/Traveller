import sys,json,datetime
site,ver=sys.argv[1],sys.argv[2]
B0=json.load(open(site+'/book.json'));B0['pages']=[{'p':x['p'],'c':x['c'],'a':x['a'],'t':'','h':'','hd':[]} for x in B0['pages']];book=json.dumps(B0).replace('</','<\\/')
qr=open(__import__('os').path.join(__import__('os').path.dirname(__file__),'qr.html')).read()
built=datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
t=open(__import__('os').path.join(__import__('os').path.dirname(__file__),'template.html')).read()
t=t.replace('__BOOK__',book).replace('__QR__',qr).replace('__VERSION__',ver).replace('__BUILT__',built).replace('__DICE3D__',open(__import__('os').path.join(__import__('os').path.dirname(__file__),'dice3d.js')).read())
D=__import__('os').path.join(__import__('os').path.dirname(__file__),'data')
t=t.replace('__CHARGEN__','\n'.join(open(__import__('os').path.join(D,f)).read() for f in ('careers.js','rules.js','equipment.js','chargen.js')))
import re,glob
W={}
for f in sorted(glob.glob(__import__('os').path.join(__import__('os').path.dirname(__file__),'wiki','c*.html'))):
    ci=int(re.search(r'c(\d+)\.html$',f).group(1));W[ci]=[]
    for m in re.finditer(r'<section data-t="([^"]+)" data-src="([^"]+)">(.*?)</section>',open(f).read(),re.S):
        sid='w-'+re.sub(r'[^a-z0-9]+','-',m.group(1).lower()).strip('-')
        W[ci].append({'id':sid,'t':m.group(1),'src':m.group(2),'h':m.group(3).strip()})
t=t.replace('__WIKI__',json.dumps(W).replace('</','<\\/'))
import html as H
def md(txt):
    o=[];ul=False
    def il(x):
        x=H.escape(x,quote=False)
        return re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',x)
    for ln in txt.split('\n'):
        if ln.startswith('- '):
            if not ul:o.append('<ul>');ul=True
            o.append('<li>'+il(ln[2:])+'</li>');continue
        if ul:o.append('</ul>');ul=False
        if ln.startswith('## '):o.append('<h4>'+il(ln[3:])+'</h4>')
        elif ln.strip():o.append('<p>'+il(ln)+'</p>')
    if ul:o.append('</ul>')
    return ''.join(o)
L=[]
for f in sorted(glob.glob(__import__('os').path.join(__import__('os').path.dirname(__file__),'lore','wiki','*.md'))):
    lines=open(f).read().split('\n');lt=lines[0][2:].strip();meta={};i=1
    while i<len(lines) and re.match(r'^(blurb|img): ',lines[i]):
        k,v=lines[i].split(': ',1);meta[k]=v.strip();i+=1
    L.append({'id':re.sub(r'^\d+-|\.md$','',__import__('os').path.basename(f)),'t':lt,'b':meta.get('blurb',''),'img':meta.get('img',''),'h':md('\n'.join(lines[i:]))})
t=t.replace('__LORE__',json.dumps(L).replace('</','<\\/'))
open(site+'/index.html','w').write(t)
print(built,len(t))
