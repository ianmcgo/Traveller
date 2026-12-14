import json,re,os,html
B='/home/claude/scripts/eqsrc/'
def rows(fn):
    sec=None;out=[]
    for ln in open(B+fn):
        ln=ln.rstrip('\n')
        if ln.startswith('## '):sec=ln[3:].split(' (p')[0].strip();continue
        if not ln.strip() or ln.startswith('#'):continue
        out.append((sec,[x.strip() for x in ln.split('|')]))
    return out
def num(x):
    try:return float(x) if '.' in x else int(x)
    except:return 0
cats=[]
def cat(id,name,skill,cols,note,src):
    c={'id':id,'cat':name,'skill':skill,'cols':cols,'note':note,'src':src,'rows':[]};cats.append(c);return c
A=cat('armour','Armour','',['Protection','Rad','Required skill'],'One armour at a time unless noted (reflec can be worn over others). Each missing level of the required skill is DM-1 to all checks in it; no skill at all is DM-3. Rad is subtracted from every radiation dose. Worn armour counts at a quarter of its mass for encumbrance; powered battle dress counts as weightless.','100-105')
AO=cat('armouropt','Armour Options','',['Effect'],'Added to a suit of armour; buy alongside the armour.','102-104')
mode=0
for ln in open(B+'armour.txt'):
    ln=ln.strip()
    if ln.startswith('# options'):mode=1;continue
    if not ln or ln.startswith('#'):continue
    p=ln.split('|')
    if mode==0:
        n,pr,tl,rad,kg,cost,sk=p
        A['rows'].append({'n':n,'tl':int(tl),'kg':num(kg.strip('*')),'cost':int(cost),'v':[pr,rad if rad!='0' else '—',sk or 'None'],'d':''})
    else:
        n,tl,cost,d=p
        AO['rows'].append({'n':n,'tl':int(tl),'kg':0,'cost':int(cost),'v':[d],'d':''})
AD={'Ablat':'Vaporises under laser fire; each laser hit lowers its laser protection by 1. Cheap and easy to replace.','Battle Dress':'Powered combat armour: STR and DEX +4 (TL14: STR +6), on-board Computer/2 (TL14: Computer/3), sealed with 6 hours of air and NBC protection. Weapons used in it count as having Scope.','Cloth':'Ballistic cloth body suit; the TL10 version passes for ordinary clothes.','Combat Armour':'Military full-body suit. Works as a vacc suit with 6 hours of life support; weapons used in it count as having Scope.','Flak Jacket':'Bulky, obviously military vest.','Hostile Environment Vacc Suit':'For deep water, toxic air, heavy radiation or extreme heat. 6 hours of life support.','Jack':'Leather jacket or body suit. Helps against blades, useless against guns.','Mesh':'Jacket lined with flexible mesh against bullets.','Reflec':'Only stops lasers, but very well. Can be worn under other armour; DM-2 to Stealth.','Vacc Suit':'Space suit with 6 hours of life support; lighter at TL10, tailored like clothing at TL12.'}
for r in A['rows']:r['d']=AD.get(r['n'],'')
G=cat('augments','Augments','',['Improvement'],'Augments can push characteristics past species maximums. Installing one is surgery taking 1D weeks (shortened with Slow Drug). Long-term care or surgery on an augmented Traveller is at a DM equal to the TL gap between the facility and the best implant. Skill Augmentation: one only, and you need the skill at 0+. Subdermal armour stacks with worn armour. Wafer jack: runs Expert programs for INT/EDU tasks by thought, Computer/2 for Expert only, always running Intelligent Interface.','106-107')
for ln in open(B+'aug.txt'):
    ln=ln.strip()
    if not ln or ln.startswith('#'):continue
    n,e,tl,c=ln.split('|');G['rows'].append({'n':n,'tl':int(tl),'kg':0,'cost':int(c),'v':[e],'d':''})
GM={'Communications':('comms','Communications','','108-109','Most worlds above TL8 have planetwide comm networks. A transceiver needs 500km range to reach orbit reliably. Bugs can be active (transmitting) or passive (recording until collected); a data bug copies what a user accesses nearby but cannot break security itself.'),
 'Software':('software','Software','','110-113','A computer runs software whose total Bandwidth fits in its Processing score (Computer/0 runs a single Bandwidth 0 package). Software can run at a lower Bandwidth, and the computer\'s TL must be at least the software\'s. Expert software helps only up to a set difficulty: Expert/1 Difficult (10+), Expert/2 Very Difficult (12+), Expert/3 Formidable (14+).'),
 'Computers':('computers','Computers','','110-113','TL8+ computers can include a comm unit at no extra cost. A specialised computer runs one program at +1 or +2 Processing for 25% more cost per point. Prototech computers built 1 or 2 TL early cost and mass x10 or x100; retrotech models built below the current TL halve cost and mass per level.'),
 'Medical':('medical','Medical Supplies and Drugs','Medic','114-115','Hospital care costs about Cr250 per month per TL; surgery costs 1D x Cr50 x TL. Cloned or cybernetic replacements cost Cr5000 per characteristic point lost.'),
 'Sensors':('sensors','Sensors','Electronics (sensors)','116-117','Most sensors plug into a computer or a suit display.'),
 'Survival':('survival','Survival Gear','','118-120',''),
 'Shelter options':('survival','Survival Gear','','118-120',''),
 'Toolkits':('toolkits','Toolkits','','120-123','A toolkit two or more TL above the item being worked on gives DM+2; two or more TL below gives DM-2. A science toolkit gives DM+2 to Science checks in its speciality (tools or computer alone DM+1).')}
gc={}
cur=None
for sec,p in rows('gear.txt'):
    if sec in GM:cur=GM[sec]
    id,nm,sk,src,nt=cur
    if id not in gc:gc[id]=cat(id,nm,sk,['Notes'],nt,src)
    n,tl,kg,c,d=p
    gc[id]['rows'].append({'n':n,'tl':int(tl),'kg':num(kg),'cost':int(c),'v':[d],'d':''})
WM={'Melee':('melee','Melee Weapons','Melee','124-125','Blades use Melee (blade), clubs and staves Melee (bludgeon), fists Melee (unarmed).'),
 'Slug Throwers':('slug','Slug Throwers','Gun Combat (slug)','126-128',''),
 'Energy Weapons':('energy','Energy Weapons','Gun Combat (energy)','129-130','Every energy weapon comes with a power pack. A pack recharges from a ship or generator in 8 hours; swapping packs is a minor action.'),
 'Grenades':('grenades','Grenades','Athletics (dexterity) / Heavy Weapons (portable)','131','Thrown grenades use Athletics (dexterity); launched ones use Heavy Weapons (portable).'),
 'Heavy Weapons':('heavy','Heavy Weapons','Heavy Weapons (portable)','132-133',''),
 'Explosives':('explosives','Explosives','Explosives','134','Damage is multiplied by the Effect of the Explosives check used to set the charge. Doubling the charge adds 1D damage and +1 Blast, and keeps stacking.'),
 'Weapon Options':('weaponopt','Weapon Options','','135','Added to a weapon you own.')}
wc={}
for sec,p in rows('weapons.txt'):
    id,nm,sk,src,nt=WM[sec]
    if id not in wc:
        cols=['Effect'] if id=='weaponopt' else ['Range','Damage','Magazine','Magazine cost','Traits']
        wc[id]=cat(id,nm,sk,cols,nt,src)
    if id=='weaponopt':
        n,tl,c,d=p;wc[id]['rows'].append({'n':n,'tl':int(tl),'kg':0,'cost':int(c),'v':[d],'d':''});continue
    n,tl,rng,dmg,kg,c,mag,mc,tr,d=p
    mcs=('Cr'+mc if mc not in ('','0') else ('As grenade' if 'grenade' in dmg.lower() and mag else '—'))
    wc[id]['rows'].append({'n':n,'tl':int(tl),'kg':num(kg),'cost':int(c),'v':[rng or '—',dmg,mag or '—',mcs,tr or '—'],'d':d})
order=['armour','armouropt','augments','comms','computers','software','medical','sensors','survival','toolkits','melee','slug','energy','grenades','heavy','explosives','weaponopt']
cats.sort(key=lambda c:order.index(c['id']))
LIVING=[["Very Poor",400,2],["Poor",800,4],["Low",1000,5],["Average",1200,6],["Good",1500,7],["High",2000,8],["Very High",2500,10],["Rich",5000,12],["Very Rich",12000,14],["Ludicrously Rich",20000,15]]
open('/home/claude/scripts/data/equipment.js','w').write('const EQUIP='+json.dumps(cats,ensure_ascii=False)+';\nconst LIVING='+json.dumps(LIVING)+';\n')
print(sum(len(c['rows']) for c in cats),'items',[ (c['id'],len(c['rows'])) for c in cats])
