import sys,os,subprocess,numpy as np
from PIL import Image
from scipy import ndimage
b=sys.argv[1]
im=Image.open(f'jpg/{b}.jpg').convert('L');W,H=im.size
A=np.asarray(im)
y0,y1=int(H*0.05),int(H*0.95)
a=A[y0:y1]
lo,hi=int(W*0.38),int(W*0.62)
dark=(a[:,lo:hi]<140).mean(0)
k=np.convolve(dark,np.ones(15)/15,'same')
x=lo+int(np.argmin(k))
win=(A[:,x-10:x+10]<150).any(1)
win=ndimage.binary_closing(win,iterations=40)
win[:y0]=False;win[y1:]=False
lab,n=ndimage.label(win)
bands=[];last=0
for sl in ndimage.find_objects(lab):
    s,e=sl[0].start,sl[0].stop
    if e-s<50: continue
    s=max(0,s-8);e=min(H,e+8)
    if s>last: bands.append(('s',last,s))
    bands.append(('f',s,e));last=e
if last<H: bands.append(('s',last,H))
def ocr(box,tag):
    p=f'/tmp/sp/{b}-{tag}.png';im.crop(box).save(p)
    return subprocess.run(['tesseract',p,'-','--psm','3','-c','preserve_interword_spaces=1'],capture_output=True,text=True,env=dict(os.environ,OMP_THREAD_LIMIT='1')).stdout
os.makedirs('/tmp/sp',exist_ok=True)
out=[];fullbuf=[];lefts=[];rights=[]
segs=[]
for i,(t,s,e) in enumerate(bands):
    if e-s<40: continue
    if t=='f': segs.append(('f',[ocr((0,s,W,e),f'{i}f')]))
    else: segs.append(('s',[ocr((0,s,x,e),f'{i}l'),ocr((x,s,W,e),f'{i}r')]))
res=[]
for t,parts in segs:
    res.extend(parts)
open(f'ocr4/{b}.txt','w').write('\n\n'.join(res))
open(f'ocr4/{b}.bands','w').write(repr(bands))
