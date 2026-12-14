import sys,json,datetime
site,ver=sys.argv[1],sys.argv[2]
book=open(site+'/book.json').read().replace('</','<\\/')
qr=open(__import__('os').path.join(__import__('os').path.dirname(__file__),'qr.html')).read()
built=datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
t=open(__import__('os').path.join(__import__('os').path.dirname(__file__),'template.html')).read()
t=t.replace('__BOOK__',book).replace('__QR__',qr).replace('__VERSION__',ver).replace('__BUILT__',built).replace('__DICE3D__',open(__import__('os').path.join(__import__('os').path.dirname(__file__),'dice3d.js')).read())
D=__import__('os').path.join(__import__('os').path.dirname(__file__),'data')
t=t.replace('__CHARGEN__','\n'.join(open(__import__('os').path.join(D,f)).read() for f in ('careers.js','rules.js','chargen.js')))
open(site+'/index.html','w').write(t)
print(built,len(t))
