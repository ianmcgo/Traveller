import os
O=os.path.join(os.path.dirname(__file__),'..','wiki','c9.html')
def tbl(head,rows):
    return '<table><tr class="hd">'+''.join(f'<td>{c}</td>' for c in head)+'</tr>'+''.join('<tr>'+''.join(f'<td>{c}</td>' for c in r)+'</tr>' for r in rows)+'</table>'
def sec(t,src,body):return f'<section data-t="{t}" data-src="{src}">\n{body}\n</section>\n'
img=lambda f:f'<img class="wimg" src="assets/images/{f}" alt="">'
S=[]
S.append(sec('Design Steps','176-177',
'<p>Track two totals as you go: <b>tons used</b> and <b>cost</b>. Building takes about one day per MCr1 at an average yard.</p>'
+tbl(['Step','Do'],[['1','Hull and armour'],['2','Manoeuvre and jump drives'],['3','Power plant'],['4','Fuel tanks'],['5','Bridge or cockpit'],['6','Computer and software'],['7','Sensors'],['8','Weapons'],['9','Optional systems'],['10','Crew'],['11','Staterooms and low berths'],['12','Cargo (whatever space is left)'],['13','Finalise: check tonnage, total cost, maintenance']])))
S.append(sec('Hull and Armour','176-178',img('p187-0.jpg')+
'<p>Hull: <b>Cr50,000 per ton</b>, <b>1 Hull point per full 2.5 tons</b>. Configuration cannot be changed later. From TL9 all hulls self-seal small breaches.</p>'
+tbl(['Configuration','Streamlined','Hull points','Cost'],[['Standard','Partial','Normal','Normal'],['Streamlined (needle, wedge, cone, cylinder)','Yes','Normal','+20%'],['Dispersed structure','No','-10%','-50%']])+
'<p>Hulls start at Protection 0. Dispersed structures cannot be armoured.</p>'
+tbl(['Armour','TL','Hull tons per point','Cost per point (% of hull cost)','Max Protection'],[['Crystaliron','10','1.25%','5%','TL or 13, whichever is lower'],['Bonded superdense','14','0.8%','8%','TL']])))
S.append(sec('Drives, Power and Fuel','179-180',
'<p>Neither drive can exceed the shipyard\'s TL.</p>'
+tbl(['Thrust','1','2','3','4','5','6','7','8','9'],[['% of hull','1%','2%','3%','4%','5%','6%','7%','8%','9%'],['Min TL','9','10','10','11','11','12','12','13','13']])+
'<p>Manoeuvre drives cost MCr2 per ton.</p>'
+tbl(['Jump','1','2','3','4','5','6'],[['% of hull (+5 tons)','2.5%','5%','7.5%','10%','12.5%','15%'],['Min TL','9','11','12','13','14','15']])+
'<p>Jump drives: add 5 tons to the percentage, minimum 10 tons, MCr1.5 per ton.</p>'
+tbl(['Power plant','Power per ton','Cost per ton'],[['Fusion (TL8)','10','MCr0.5'],['Fusion (TL12)','15','MCr1'],['Fusion (TL15)','20','MCr2']])+
'<p>Power needed: basic systems 20% of hull tons; manoeuvre 10% of hull x Thrust; jump 10% of hull x jump number (only when jumping); plus weapons and equipment. Good practice is enough for basics plus manoeuvre at once; enough for jump as well is a bonus.</p>'
'<p><b>Fuel tanks</b> cost nothing: jump fuel = 10% of hull x jump number; power plant fuel = 10% of the plant\'s tons (round up, minimum 1) for four weeks, more for longer.</p>'))
S.append(sec('Bridge, Computer and Sensors','180-181',
tbl(['Ship size','Bridge'],[['50 tons or less','3 tons'],['51-100','6 tons'],['101-200','10 tons'],['201-1,000','20 tons'],['1,001-2,000','40 tons'],['2,001+','60 tons']])+
'<p>Bridges cost MCr0.5 per 100 tons of ship (or part). Ships of 50 tons or less can use a <b>cockpit</b> (1.5 tons, Cr10,000) or dual cockpit (2.5 tons, Cr15,000); cockpits have 24 hours of life support.</p>'
+tbl(['Computer','TL','Cost'],[['Computer/5','7','Cr30,000'],['Computer/10','9','Cr160,000'],['Computer/15','11','MCr2'],['Computer/20','12','MCr5'],['Computer/25','13','MCr10'],['Computer/30','14','MCr20'],['Computer/35','15','MCr30']])+
'<p>Computers take no tonnage. <b>/bis</b> adds +5 Processing for Jump Control only, +50% cost.</p>'
+tbl(['Sensors','TL','Suite','DM','Power','Tons','Cost'],[['Basic','8','Lidar, radar','-4','0','',''],['Civilian','9','Lidar, radar','-2','1','1','MCr3'],['Military','10','Jammers, lidar, radar','+0','2','2','MCr4.1'],['Improved','12','Densitometer, jammers, lidar, radar','+1','4','3','MCr4.3'],['Advanced','15','Densitometer, jammers, lidar, NAS, radar','+2','6','5','MCr5.3']])+
'<p>The sensor DM applies to all Electronics (comms) and (sensors) checks aboard.</p>'))
S.append(sec('Weapons and Mounts','183-184',
'<p>One <b>hardpoint per full 100 tons</b>; each takes one turret or fixed mount. Small craft have <b>firmpoints</b> instead: 1 under 35 tons, 2 at 35-70, 3 at 71-99. A firmpoint is a fixed mount (can be upgraded to a single turret); its weapons drop to Adjacent range (Medium-or-less weapons) or Close (longer ones) and can never reach beyond Close.</p>'
+tbl(['Mount','TL','Power','Tons','Cost'],[['Fixed mount','','0','0','MCr0.1'],['Single turret','7','1','1','MCr0.2'],['Double turret','8','1','1','MCr0.5'],['Triple turret','9','1','1','MCr1']])+
tbl(['Weapon','TL','Range','Power','Damage','Cost','Traits'],[['Beam laser','10','Medium','4','1D','MCr0.5',''],['Pulse laser','9','Long','4','2D','MCr1',''],['Missile rack','7','Special','0','4D','MCr0.75','Smart'],['Particle barbette (5 tons)','11','Very Long','8','4D','MCr8','Radiation'],['Sandcaster','9','Special','0','Special','MCr0.25','']])+
'<p>Fixed mounts hold up to three weapons (small craft one). One gunner runs a whole turret or mount. Matching weapons fire together with +1 per damage die per extra weapon.</p>'))
S.append(sec('Crew and Accommodation','181-183',
tbl(['Position','Salary (skill 1)','Commercial','Military'],[['Pilot','Cr6,000','1','3'],['Astrogator','Cr5,000','1 if jump drive','1 if jump drive'],['Engineer','Cr4,000','1 per 35 tons of drives and power plant','Same'],['Medic','Cr4,000','1 per 120 crew and passengers','1 per 120 crew'],['Gunner','Cr2,000','1 per turret','2 per turret'],['Steward','Cr2,000','1 per 10 high or 100 middle passengers','Same']])+
'<p>Salaries rise 50% per skill level above 1. Small craft without jump drives usually need only a pilot. Small trader crews often double up roles; ships under 1,000 tons can run on one or two people but suffer badly in combat.</p>'
+tbl(['Space','Tons','Cost','Notes'],[['Stateroom','4','MCr0.5','One person, or two at double occupancy (free, but cramped)'],['Low berth','0.5','Cr50,000','1 Power per 10 berths'],['Common areas','About a quarter of stateroom tons','MCr0.1 per ton','Lounges, mess, parks'],['Cargo','Whatever is left','Free','']])+
'<p><b>Maintenance</b> per period = (total cost minus carried craft) / 1,000 / 12.</p>'))
S.append(sec('Optional Ship Systems','184-187',
tbl(['System','Tons','Cost','Effect'],[['Aerofins','5% of hull','MCr0.1 per ton','DM+2 Pilot in atmosphere'],['Cargo crane','2.5 + 0.5 per 150 tons of cargo','MCr1 per ton','Lifts 32 and 65 ton containers in and out'],['Cargo scoop','2','MCr0.5','Pilot check to scoop 1 ton per round from space; failure is a collision for damage equal to the negative Effect (armour applies)'],['Collapsible fuel tank','Uses cargo space (1% when empty)','Cr500 per ton','Extra range; must jump before the fuel can be used'],['Concealed compartment','Up to 5% of hull','Cr20,000 per ton','DM-2 to sensor and DM-4 to Investigate searches'],['Docking space','Craft size + 10%','MCr0.25 per ton','Carried craft launch or dock in 1D minutes'],['Mining drones','10 tons per 5','MCr1 per 10 tons','Each set of 5 processes 1D x 10 tons of asteroid a day'],['Probe drones','1 ton per 5','MCr0.5 per ton','Surveys and relays'],['Repair drones','1% of hull (min 1)','MCr0.2 per ton','Remote ops can take the Repair System action'],['Fuel processor','Per ton: 20 tons refined a day','Cr50,000 per ton','1 Power per ton'],['Fuel scoops','0','MCr1','Unstreamlined ships only; streamlined have them built in'],['High stateroom','6','MCr0.8','DM+1 to find high passengers'],['Luxury stateroom','10','MCr1.5','DM+2 to find high passengers'],['Holographic controls (TL9)','','+25% bridge cost','DM+2 Initiative'],['Holographic hull (TL10)','0','Cr100,000 per hull ton','Change colours and images; 1 Power per 2 hull tons'],['Laboratory','4 per scientist','About MCr1 per 4 tons','Research aboard'],['Library (TL8)','4','MCr4','DM+1 EDU when training in jump'],['Medical bay','4','MCr2','DM+1 Medic, 5 patients with a medic or autodoc, 1 Power'],['Multi-environment space','1 ton of gear per 20 tons','MCr0.5 per ton of gear','Custom atmosphere or water; 1 Power per ton of gear'],['Sensor station','1','MCr0.5','One more sensor operator can act'],['Workshop','6 per 2 users','MCr0.15 per ton','Mechanic DM+2']])))
open(O,'w').write(''.join(S));print(len(S))
