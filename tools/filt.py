import glob,os,numpy as np
from PIL import Image
keep=[]
for f in sorted(glob.glob('art/*.jpg')):
    a=np.asarray(Image.open(f).convert('RGB').resize((100,100)),dtype=int)
    r,g,b=a[...,0],a[...,1],a[...,2]
    blue=((r<200)&(g>185)&(b>205)&(b-r>30)).mean()
    salmon=((r>215)&(g>140)&(g<205)&(b>120)&(b<200)&(r-b>30)).mean()
    white=((r>235)&(g>235)&(b>235)).mean()
    n=os.path.basename(f)
    if blue>0.62 or salmon>0.35 or white>0.5 or n.startswith('b1-002') : os.remove(f); continue
    keep.append(n)
print(len(keep))
