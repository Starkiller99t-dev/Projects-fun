# Generates original, generic playing-card images (no third-party artwork).
from PIL import Image, ImageDraw, ImageFont
S=3; W,H=250,350
FONT="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
RED=(190,30,45)
def heart(d,cx,cy,r,col):
    d.ellipse([cx-r,cy-r*0.9,cx,cy+r*0.1],fill=col)
    d.ellipse([cx,cy-r*0.9,cx+r,cy+r*0.1],fill=col)
    d.polygon([(cx-r*1.0,cy-r*0.25),(cx+r*1.0,cy-r*0.25),(cx,cy+r*1.15)],fill=col)
PIPS={
 2:[(.5,.2),(.5,.8)],3:[(.5,.2),(.5,.5),(.5,.8)],
 4:[(.3,.2),(.7,.2),(.3,.8),(.7,.8)],5:[(.3,.2),(.7,.2),(.5,.5),(.3,.8),(.7,.8)],
 6:[(.3,.2),(.7,.2),(.3,.5),(.7,.5),(.3,.8),(.7,.8)],
 7:[(.3,.2),(.7,.2),(.5,.35),(.3,.5),(.7,.5),(.3,.8),(.7,.8)],
 8:[(.3,.2),(.7,.2),(.5,.35),(.3,.5),(.7,.5),(.5,.65),(.3,.8),(.7,.8)],
 9:[(.3,.2),(.7,.2),(.3,.4),(.7,.4),(.5,.5),(.3,.6),(.7,.6),(.3,.8),(.7,.8)],
 10:[(.3,.2),(.7,.2),(.5,.3),(.3,.4),(.7,.4),(.3,.6),(.7,.6),(.5,.7),(.3,.8),(.7,.8)],
}
def card(name,rank):
    im=Image.new("RGBA",(W*S,H*S),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.rounded_rectangle([2*S,2*S,(W-2)*S,(H-2)*S],radius=16*S,fill="white",outline=(60,60,60),width=3*S)
    f=ImageFont.truetype(FONT,34*S if rank!="10" else 28*S)
    for flip in (0,1):
        t=Image.new("RGBA",(60*S,80*S),(0,0,0,0)); td=ImageDraw.Draw(t)
        td.text((30*S,16*S),rank,font=f,fill=RED,anchor="mm")
        heart(td,30*S,56*S,10*S,RED)
        if flip: t=t.rotate(180)
        im.alpha_composite(t,((10*S) if not flip else (W-70)*S,(8*S) if not flip else (H-88)*S))
    ax0,ax1,ay0,ay1=62*S,(W-62)*S,60*S,(H-60)*S
    if rank in "A":
        heart(d,W*S/2,H*S/2,48*S,RED)
    elif rank in ("J","Q","K"):
        d.rounded_rectangle([ax0,ay0,ax1,ay1],radius=8*S,outline=RED,width=3*S,fill=(255,243,224))
        big=ImageFont.truetype(FONT,110*S)
        d.text((W*S/2,H*S/2),rank,font=big,fill=RED,anchor="mm")
        cx=W*S/2;y=ay0+22*S
        if rank=="K":  # crown
            d.polygon([(cx-30*S,y+22*S),(cx-30*S,y-6*S),(cx-15*S,y+8*S),(cx,y-12*S),(cx+15*S,y+8*S),(cx+30*S,y-6*S),(cx+30*S,y+22*S)],fill=(240,180,30))
        elif rank=="Q": # tiara
            d.polygon([(cx-26*S,y+20*S),(cx-18*S,y-2*S),(cx-6*S,y+10*S),(cx,y-6*S),(cx+6*S,y+10*S),(cx+18*S,y-2*S),(cx+26*S,y+20*S)],fill=(240,180,30))
            d.ellipse([cx-4*S,y-10*S,cx+4*S,y-2*S],fill=RED)
        else: # feather cap
            d.pieslice([cx-28*S,y-14*S,cx+28*S,y+30*S],180,360,fill=(240,180,30))
        heart(d,cx,ay1-24*S,13*S,RED)
    else:
        for (px,py) in PIPS[int(rank)]:
            x=ax0+(ax1-ax0)*px*1.0 if False else (62+(W-124)*px)*S
            y=(52+(H-104)*py)*S
            heart(d,x,y,17*S,RED)
    im=im.resize((W,H),Image.LANCZOS); im.save(f"images/{name}.png")
names=["ace","2","3","4","5","6","7","8","9","10","jack","queen","king"]
ranks=["A","2","3","4","5","6","7","8","9","10","J","Q","K"]
for n,r in zip(names,ranks): card(n,r)
