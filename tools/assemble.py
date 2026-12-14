import sys,json,datetime
site,ver=sys.argv[1],sys.argv[2]
book=open(site+'/book.json').read().replace('</','<\\/')
qr=open('/home/claude/scripts/qr.html').read()
built=datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
t=open('/home/claude/scripts/template.html').read()
t=t.replace('__BOOK__',book).replace('__QR__',qr).replace('__VERSION__',ver).replace('__BUILT__',built)
open(site+'/index.html','w').write(t)
print(built,len(t))
