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
open(site+'/index.html','w').write(t)
print(built,len(t))
__import__('subprocess').run([__import__('sys').executable,'-I',__import__('os').path.join(__import__('os').path.dirname(__file__),'twiki','build.py'),site+'/wiki.html',ver],check=True)
