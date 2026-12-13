import sys,glob,re
from PIL import Image, ImageDraw
d,out=sys.argv[1],sys.argv[2]; cols=int(sys.argv[3]) if len(sys.argv)>3 else 6
fs=sorted(glob.glob(d+'/at-*.png'),key=lambda f:float(re.search(r'at-([\d.]+)s',f).group(1)))
W=300; ims=[Image.open(f).convert('RGB').resize((W,int(W*16/9))) for f in fs]
H=ims[0].height; rows=(len(ims)+cols-1)//cols
S=Image.new('RGB',(cols*(W+4),rows*(H+4)),'black')
for i,(im,f) in enumerate(zip(ims,fs)):
    x,y=(i%cols)*(W+4),(i//cols)*(H+4); S.paste(im,(x,y)); ImageDraw.Draw(S).text((x+6,y+6),re.search(r'at-([\d.]+)s',f).group(1),fill='yellow')
S.save(out,quality=88)
