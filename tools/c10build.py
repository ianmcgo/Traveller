import os,re,json
D=os.path.dirname(os.path.abspath(__file__))
O=os.path.join(D,'..','wiki','c10.html')
def tbl(head,rows):
    return '<table><tr class="hd">'+''.join(f'<td>{c}</td>' for c in head)+'</tr>'+''.join('<tr>'+''.join(f'<td>{c}</td>' for c in r)+'</tr>' for r in rows)+'</table>'
def sec(t,src,body):return f'<section data-t="{t}" data-src="{src}">\n{body}\n</section>\n'
img=lambda f:f'<img class="wimg" src="assets/images/{f}" alt="">'
SHIPS=[
dict(n='Scout/Courier',ty='S',pg='190-191',tl=12,hull='100 tons, Streamlined',hp=40,arm='Crystaliron 4',th=2,j=2,pw=60,fuel='J-2, 12 weeks (23 tons)',bridge='10 tons',comp='Computer/5bis',sens='Military',wpn='Double turret',sys='Fuel scoop, fuel processors (40 tons/day), 10 probe drones, docking space with air/raft, workshop',sw='Jump Control/2, Library, Manoeuvre, Intellect',crew='Pilot, Astrogator, Engineer',st='4 staterooms',cargo='12',maint='Cr3,078',cost='MCr36.94',img=None,
 d='The workhorse of the Scout Service: exploration, survey and courier runs. Small, but faster and longer-legged than most merchants. One or two skilled hands can run it alone.'),
dict(n='Seeker Mining Ship',ty='J',pg='192-193',tl=12,hull='100 tons, Streamlined',hp=40,arm='Crystaliron 4',th=2,j=2,pw=60,fuel='J-2, 4 weeks (21 tons)',bridge='10 tons',comp='Computer/5bis',sens='Military',wpn='Double turret',sys='Fuel scoop, fuel processors (20 tons/day), 5 mining drones',sw='Jump Control/2, Library, Manoeuvre, Intellect',crew='Pilot, Astrogator, Engineer',st='2 staterooms',cargo='26',maint='Cr2,804',cost='MCr33.84',img=None,
 d='A retired scout hull refitted for belt prospecting. Fewer staterooms and less fuel than the scout, traded for mining drones and a bigger hold for ore.'),
dict(n='Free Trader',ty='A',pg='194-195',tl=12,hull='200 tons, Streamlined',hp=80,arm='Crystaliron 2',th=1,j=1,pw=75,fuel='J-1, 4 weeks (21 tons)',bridge='10 tons',comp='Computer/5',sens='Civilian',wpn='None (hardpoints free)',sys='Fuel scoop, fuel processors (20 tons/day), cargo crane',sw='Jump Control/1, Library, Manoeuvre, Intellect',crew='Pilot, Astrogator, Engineer, Medic, Steward',st='10 staterooms, 20 low berths',cargo='81',maint='Cr3,861',cost='MCr46.33',img=None,
 d='The classic tramp freighter hauling mixed cargo and passengers between nearby worlds. Old examples are often refitted with turrets and other surprises, so real ships vary a lot from this new-build version.'),
dict(n='Far Trader',ty='A2',pg='196-197',tl=12,hull='200 tons, Streamlined',hp=80,arm='Crystaliron 2',th=1,j=2,pw=90,fuel='J-2, 4 weeks (41 tons)',bridge='10 tons',comp='Computer/5bis',sens='Civilian',wpn='None',sys='Fuel scoop, fuel processors (40 tons/day), cargo crane',sw='Jump Control/2, Library, Manoeuvre, Intellect',crew='Pilot, Astrogator, Engineer, Medic, Steward',st='10 staterooms, 6 low berths',cargo='63',maint='Cr4,443',cost='MCr53.32',img=None,
 d='A free trader variant that gives up cargo space and low berths for Jump-2, opening up more markets.'),
dict(n='Safari Ship',ty='K',pg='198-199',tl=12,hull='200 tons, Streamlined',hp=80,arm='None',th=1,j=2,pw=105,fuel='J-2, 4 weeks (41 tons)',bridge='10 tons',comp='Computer/5bis',sens='Civilian',wpn='Double turret',sys='Launch (20-ton bay) with ATV, air/raft (4-ton bay), fuel scoop, fuel processors (40 tons/day), 2 multi-environment holding tanks, trophy lounge',sw='Jump Control/2, Library, Manoeuvre, Intellect',crew='Pilot, Astrogator, Engineer, Medic, Steward',st='11 staterooms',cargo='14',maint='Cr5,128',cost='MCr61.53',img=None,
 d='Built to take wealthy clients hunting or sightseeing on distant worlds in comfort. Holding tanks keep live specimens; the launch and ATV let parties explore without landing the ship.'),
dict(n='System Defence Boat',ty='-',pg='200-201',tl=15,hull='200 tons, Standard, reinforced',hp=88,arm='Crystaliron 13',th=9,j=0,pw=240,fuel='12 weeks (6 tons)',bridge='10 tons, armoured',comp='Computer/35',sens='Improved, with countermeasures',wpn='Triple turret (beam lasers), triple turret (missile racks), 144 missiles',sys='Armoured bulkheads (bridge, M-drive, power plant, sensors), repair drones, fuel scoops, fuel processor (20 tons/day), medical bay',sw='Auto-Repair/1, Evade/2, Fire Control/2, Library, Manoeuvre',crew='Captain, 3 pilots, Engineer, Maintenance, Medic, 4 gunners, Administrator, Officer',st='15 staterooms',cargo='22.85',maint='Cr11,184',cost='MCr134.22',img=None,
 d='A heavily armoured, jumpless warship that guards one system. It has no jump drive, so moving it between systems needs a jump shuttle or a ride in a bulk carrier.'),
dict(n='Yacht',ty='Y',pg='202-203',tl=12,hull='200 tons, Standard',hp=80,arm='None',th=1,j=1,pw=90,fuel='J-1, 8 weeks (22 tons)',bridge='10 tons',comp='Computer/5',sens='Civilian',wpn='None',sys="Ship's boat (30-ton bay) with ATV, air/raft (4-ton bay)",sw='Jump Control/1, Library, Manoeuvre, Intellect',crew='Pilot, Astrogator, Engineer, Medic, Steward',st='12 staterooms, 1 luxury stateroom',cargo='21',maint='Cr5,584',cost='MCr67.01',img=None,
 d="A noble's private pleasure craft with comfortable cabins and a luxury suite for the owner. Not streamlined, so the ship's boat ferries people to the surface."),
dict(n='Gazelle Close Escort',ty='E',pg='204-205',tl=15,hull='400 tons, Standard, reinforced',hp=176,arm='Crystaliron 3',th=6,j=5,pw=540,fuel='J-3 internal, 8 weeks (128 tons), plus 80-ton drop tank mount',bridge='Small, 10 tons',comp='Computer/30',sens='Military',wpn='2 particle barbettes, 2 triple turrets (beam lasers)',sys='Drop tank mount, fuel processor (120 tons/day), armoury, fuel scoops, gig (20-ton bay)',sw='Evade/1, Fire Control/4, Jump Control/5, Library, Manoeuvre, Intellect',crew='Captain, 3 pilots, Astrogator, 4 engineers, Medic, 8 gunners, Administrator, Maintenance, Officer',st='11 staterooms',cargo='33.68',maint='Cr20,750',cost='MCr249',img=None,
 d='A navy anti-piracy and revenue patrol ship. Good at its job but suffers badly against real warships. Internal fuel gives Jump-3; with drop tanks Jump-5, or Jump-4 if the tanks are kept.'),
dict(n='Laboratory Ship',ty='L',pg='206-207',tl=12,hull='400 tons, Standard (ring)',hp=160,arm='None',th=2,j=2,pw=180,fuel='J-2, 4 weeks (82 tons)',bridge='20 tons',comp='Computer/10',sens='Improved',wpn='None',sys='15 probe drones, pinnace (40-ton bay) with ATV, 100 tons of laboratories, air/raft (4-ton bay)',sw='Jump Control/2, Library, Manoeuvre, Intellect',crew='Pilot, Astrogator, Engineer, Medic',st='20 staterooms',cargo='3',maint='Cr11,365',cost='MCr136.37',img=None,
 d='Carries scientists and their kit to research sites. The ring hull is spun for gravity so sensitive experiments are not affected by grav plates. Probes and a pinnace let it study a world from orbit and on the ground.'),
dict(n='Patrol Corvette',ty='T',pg='208-209',tl=12,hull='400 tons, Streamlined',hp=160,arm='Crystaliron 4',th=4,j=3,pw=405,fuel="J-3, 4 weeks plus ship's boat (124 tons)",bridge='20 tons',comp='Computer/15',sens='Military',wpn='2 triple turrets (pulse lasers), 2 triple turrets (missile racks)',sys="Ship's boat (30-ton bay), G/carrier (15-ton bay), fuel scoop, fuel processors (80 tons/day)",sw='Evade/1, Fire Control/1, Jump Control/3, Library, Manoeuvre, Intellect',crew='Pilot, Astrogator, 2 engineers, Medic, 4 gunners, 8 marines',st='12 staterooms, 4 low berths',cargo='38',maint='Cr15,371',cost='MCr184.46',img=None,
 d='Used by navies and planetary forces to hunt pirates and smugglers. Fast and streamlined, it can chase targets into atmosphere, and its marines can board with the boat and G/carrier.'),
dict(n='Subsidised Merchant',ty='R',pg='210-211',tl=12,hull='400 tons, Streamlined',hp=160,arm='None',th=1,j=1,pw=135,fuel='J-1, 4 weeks (41 tons)',bridge='20 tons',comp='Computer/5',sens='Civilian',wpn='None',sys='Fuel scoop, fuel processors (20 tons/day), launch (20-ton bay)',sw='Jump Control/1, Library, Manoeuvre, Intellect',crew='Pilot, Astrogator, Engineer, Medic, Steward',st='19 staterooms, 9 low berths',cargo='201',maint='Cr6,529',cost='MCr78.34',img=None,
 d='The "fat trader": a big Jump-1 hauler with over twice the free trader\'s hold, usually bought with a government subsidy to serve a fixed route. Gunners are added if weapons are fitted.'),
dict(n='Donosev Survey Scout',ty='-',pg='212-213',tl=14,hull='400 tons, Standard',hp=160,arm='None',th=2,j=3,pw=210,fuel='J-3, 8 weeks (124 tons)',bridge='20 tons',comp='Computer/25',sens='Improved',wpn='None',sys='Workshop, 20 advanced probe drones, fuel processor (120 tons/day), sensor station, 2 laboratories, modular cutter with spare module (50- and 30-ton bays), 3 air/rafts',sw='Jump Control/3, Library, Manoeuvre, Intellect',crew='Pilot, Astrogator, 2 engineers, Maintenance',st='10 staterooms',cargo='21',maint='Cr12,697',cost='MCr152.36',img=None,
 d='A Scout Service survey ship for long mapping expeditions, placing beacons and charting hazards. Its jump drive uses a size-reduction upgrade. Named for famous Imperial scouts.'),
dict(n='Subsidised Liner',ty='M',pg='214-215',tl=14,hull='600 tons, Standard',hp=240,arm='None',th=1,j=3,pw=360,fuel='J-3, 4 weeks (183 tons)',bridge='20 tons',comp='Computer/10bis',sens='Civilian',wpn='None',sys='Launch (20-ton bay)',sw='Jump Control/3, Library, Manoeuvre, Intellect',crew='Pilot, Astrogator, 2 engineers, Medic, Steward',st='30 staterooms, 20 low berths',cargo='119',maint='Cr13,193',cost='MCr158.32',img=None,
 d='Carries 24 passengers plus 20 in low berths on long routes, cheaply rather than luxuriously. It cannot land, so its launch shuttles people down and doubles as a lifeboat.'),
dict(n='Mercenary Cruiser',ty='C',pg='216-217',tl=12,hull='800 tons, Sphere',hp=320,arm='Crystaliron 4',th=3,j=3,pw=750,fuel='J-3, 4 weeks plus cutter fuel (252 tons)',bridge='20 tons',comp='Computer/20fib',sens='Military',wpn='8 triple turrets (empty as delivered)',sys='Air/raft (4-ton bay), 2 modular cutters (50-ton bays) each with an ATV, repair drones',sw='Auto-Repair/2, Evade/1, Fire Control/1, Jump Control/3, Library, Manoeuvre, Intellect',crew='Pilot, Astrogator, 3 engineers, Medic, plus gunners for any weapons fitted',st='25 staterooms',cargo='72',maint='Cr24,372',cost='MCr292.46',img=None,
 d='Carries a combat platoon with its gear, cramped but effective. Two modular cutters land the troops and their ATVs. Yards deliver it unarmed, but few stay that way.'),
]
CRAFT=[
dict(n='Light Fighter',pg='218',hull='10 tons, Streamlined',hp=4,arm='Crystaliron 2',th=6,pw=15,bridge='Cockpit',sens='Military',wpn='Fixed mount (pulse laser)',sys='Fire Control/1',crew='Pilot',cargo='3.65',maint='Cr758',cost='MCr9.09',
 d='A pilot strapped to a power plant and a pulse laser. Cheap, fast and nimble, it lets poor worlds field a defence.'),
dict(n='Gig',pg='219',hull='20 tons, Streamlined',hp=8,arm='None',th=7,pw=30,bridge='3 tons',sens='Basic',wpn='Single turret (empty)',sys='2 cabin spaces, fuel scoops',crew='Pilot',cargo='8.6',maint='Cr606',cost='MCr7.27',
 d='A very fast little runabout, common as a starport or warship tender.'),
dict(n='Launch',pg='220',hull='20 tons, Streamlined',hp=8,arm='None',th=1,pw=10,bridge='3 tons',sens='Basic',wpn='None',sys='TL8 fusion plant',crew='Pilot',cargo='14.8',maint='Cr197.25',cost='MCr2.37',
 d='A slow, cheap utility boat for ship-to-surface cargo and passenger runs, held back by its small hull and weak plant.'),
dict(n="Ship's Boat",pg='221',hull='30 tons, Streamlined',hp=12,arm='None',th=5,pw=30,bridge='3 tons',sens='Basic',wpn='Fixed mount',sys='6 cabin spaces',crew='Pilot',cargo='13.5',maint='Cr591',cost='MCr7.09',
 d='The standard auxiliary carried by many starships for landings and transfers.'),
dict(n='Slow Boat',pg='222',hull='30 tons, Streamlined',hp=12,arm='None',th=3,pw=15,bridge='3 tons',sens='Basic',wpn='Fixed mount',sys='2 cabin spaces',crew='Pilot',cargo='21.1',maint='Cr403.5',cost='MCr4.84',
 d="A ship's boat with a smaller drive and fewer seats, in exchange for more cargo."),
dict(n='Pinnace',pg='223',hull='40 tons, Streamlined',hp=16,arm='None',th=5,pw=30,bridge='3 tons',sens='Basic',wpn='Fixed mount',sys='6 cabin spaces',crew='Pilot',cargo='23',maint='Cr726',cost='MCr8.71',
 d="A larger, roomier boat; big enough to carry an ATV to the surface."),
dict(n='Slow Pinnace',pg='224',hull='40 tons, Streamlined',hp=16,arm='None',th=3,pw=20,bridge='3 tons',sens='Basic',wpn='Fixed mount',sys='None',crew='Pilot',cargo='32.8',maint='Cr482',cost='MCr5.79',
 d='A pinnace stripped to a slow drive and an open hold for bulk cargo.'),
dict(n='Modular Cutter',pg='225',hull='50 tons, Streamlined',hp=20,arm='None',th=4,pw=30,bridge='3 tons',sens='Basic',wpn='Fixed mount',sys='30-ton modular bay, 4 cabin spaces, TL8 fusion plant',crew='Pilot',cargo='3 (plus module)',maint='Cr842',cost='MCr10.11',
 d='Has a 30-ton detachable module, so it can change role mid-voyage without a refit. Common modules: ATV module MCr1.8, fuel module MCr1, open (cargo) module MCr2.'),
dict(n='Shuttle',pg='226',hull='95 tons, Streamlined',hp=38,arm='None',th=3,pw=60,bridge='6 tons',sens='Basic',wpn='Fixed mount',sys='8 cabin spaces',crew='Pilot',cargo='67.15',maint='Cr1,262',cost='MCr15.15',
 d='A big general-purpose lighter for moving large loads between orbit and ground.'),
dict(n='Passenger Shuttle',pg='227',hull='95 tons, Streamlined',hp=38,arm='None',th=1,pw=30,bridge='6 tons',sens='Basic',wpn='None',sys='60 acceleration benches (240 passengers), common areas, TL8 fusion plant',crew='Pilot, Co-pilot',cargo='16.05',maint='Cr827.25',cost='MCr9.93',
 d='Mass transit to and from orbit: 240 seated passengers, no stewards, and crew sealed off from the passenger section.'),
]
rj=open(os.path.join(D,'..','data','rules.js')).read()
QUIRKS=json.loads(re.search(r'const QUIRKS=(\[.*?\]\]);',rj).group(1))
S=[]
S.append(sec('Shipyards and Older Ships','188',
'<p>Any <b>Class A</b> starport has a shipyard that can build anything, including starships. A <b>Class B</b> yard can build small craft and ships without jump drives. Navies, corporations and individuals all buy through the same yards, and you can have your own designs built there. The real limit is money. The designs in this chapter are common across the Imperium and similar ships turn up in most settings.</p>'
'<p><b>Outdated ships.</b> Many ships fly for decades or centuries. Buying second-hand, roll 2D for age: the ship is cheaper but comes with quirks.</p>'
+tbl(['2D','Age','Discount','Quirks'],[['2','6-10 years','5%','1'],['3','11-15 years','10%','2'],['4','16-25 years','15%','3'],['5-9','26-50 years','20%','4'],['10','51-100 years','25%','6'],['11','101-250 years','30%','8'],['12','251+ years','40%','10']])+
'<p><b>Spacecraft quirks.</b> Roll 2D per quirk and read the column for the ship\'s background.</p>'
+tbl(['2D','Trader','Military','Other'],[[str(i+2)]+r for i,r in enumerate(QUIRKS)])))
def g(v):return '-' if v in (0,None,'') else str(v)
S.append(sec('Starships at a Glance','190-217',
'<p>All are standard new-build designs; purchase cost includes any carried craft and vehicles.</p>'
+tbl(['Ship','Type','TL','Tons','Hull','Armour','Thrust','Jump','Staterooms','Cargo','Cost','Upkeep/month'],
[[s['n'],s['ty'],s['tl'],s['hull'].split(' tons')[0],s['hp'],s['arm'].replace('Crystaliron ','') if s['arm']!='None' else '-',s['th'],g(s['j']),s['st'],s['cargo'],s['cost'],s['maint']] for s in SHIPS])))
S.append(sec('Small Craft at a Glance','218-227',
'<p>None have jump drives. All carry 4 weeks of power plant fuel, a Computer/5 and Library, Manoeuvre and Intellect software.</p>'
+tbl(['Craft','Tons','Hull','Thrust','Power','Sensors','Weapons','Crew','Cargo','Cost','Upkeep/month'],
[[c['n'],c['hull'].split(' tons')[0],c['hp'],c['th'],c['pw'],c['sens'],c['wpn'],c['crew'],c['cargo'],c['cost'],c['maint']] for c in CRAFT])))
for s in SHIPS:
    rows=[['Hull',s['hull']],['Hull points',s['hp']],['Armour',s['arm']],['Thrust',s['th']],['Jump',g(s['j'])],['Power',s['pw']],['Fuel',s['fuel']],['Bridge',s['bridge']],['Computer',s['comp']],['Sensors',s['sens']],['Weapons',s['wpn']],['Systems',s['sys']],['Software',s['sw']],['Crew',s['crew']],['Accommodation',s['st']],['Cargo',s['cargo']+' tons'],['Maintenance',s['maint']+'/month'],['Purchase cost',s['cost']]]
    t=s['n']+(f" (Type {s['ty']})" if s['ty'] not in ('-',) else '')
    S.append(sec(t,s['pg'],img('p'+s['pg'].split('-')[0]+'-s.jpg')+f"<p>{s['d']}</p><p>TL{s['tl']}</p>"+tbl(['Item','Details'],rows)))
S.append(sec('Small Craft','218-227',''.join(f"<h4>{c['n']}</h4><p>{c['d']}</p><p>{c['hull']}, Hull {c['hp']}, Thrust {c['th']}, Power {c['pw']}, {c['bridge'] if c['bridge']=='Cockpit' else 'bridge '+c['bridge']}. Systems: {c['sys']}. Cost {c['cost']}, upkeep {c['maint']}/month.</p>" for c in CRAFT)))
open(O,'w').write(''.join(S))
print(len(S),'sections')
