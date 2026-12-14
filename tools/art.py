import sys,glob,os,json
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage
src,out=sys.argv[1],sys.argv[2]
os.makedirs(out,exist_ok=True)
res={}
for f in sorted(glob.glob(src+'/*.jpg')):
    b=os.path.basename(f)[:-4]
    im=Image.open(f).convert('RGB')
    W,H=im.size
    s=8
    sm=np.asarray(im.resize((W//s,H//s)),dtype=np.int16)
    r,g,bb=sm[...,0],sm[...,1],sm[...,2]
    mx=sm.max(2);mn=sm.min(2)
    sat=(mx-mn)
    gray=sm.mean(2)
    orange=(r>200)&(g>80)&(g<170)&(bb<90)
    lightbg=(gray>200)&(sat<40)
    pix=~lightbg & ~orange
    loc=ndimage.uniform_filter(pix.astype(float),9)
    mask=loc>0.85
    mask=ndimage.binary_opening(mask,iterations=2)
    mask=ndimage.binary_closing(mask,iterations=3)
    lab,n=ndimage.label(mask)
    boxes=[]
    h,w=mask.shape
    for i,sl in enumerate(ndimage.find_objects(lab)):
        ys,xs=sl
        bh,bw=ys.stop-ys.start,xs.stop-xs.start
        area=(lab[sl]==i+1).sum()
        if bh*bw<0.04*h*w or bw<0.2*w or bh<0.08*h: continue
        if area/(bh*bw)<0.55: continue
        reg=sm[sl]
        if reg.std()<25: continue
        boxes.append([xs.start*s,ys.start*s,xs.stop*s,ys.stop*s])
    res[b]=boxes
    for k,(x0,y0,x1,y1) in enumerate(boxes):
        c=im.crop((x0,y0,x1,y1))
        c.thumbnail((1200,1200))
        c.save(f'{out}/{b}-{k}.jpg',quality=72,optimize=True,progressive=True)
json.dump(res,open(out+'/boxes.json','w'))
