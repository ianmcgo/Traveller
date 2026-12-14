import glob,os,sys
from PIL import Image
for f in sorted(glob.glob('jpg/*.jpg')):
    b=os.path.basename(f)[:-4]; bk=int(b[1]); idx=int(b.split('-')[1])
    pg=idx-1 if bk==1 else 132+idx
    im=Image.open(f); im.thumbnail((1000,1400))
    im.save(f'site/assets/pages/p{pg:03d}.jpg',quality=60,optimize=True,progressive=True)
for f in sorted(glob.glob('art/*.jpg')):
    b=os.path.basename(f)[:-4]; bk=int(b[1]); idx=int(b.split('-')[1]); k=b.split('-')[3]
    pg=idx-1 if bk==1 else 132+idx
    im=Image.open(f); im.thumbnail((900,900))
    im.save(f'site/assets/images/p{pg:03d}-{k}.jpg',quality=70,optimize=True,progressive=True)
