import os
O=os.path.join(os.path.dirname(__file__),'..','wiki','c8.html')
def tbl(head,rows):
    return '<table><tr class="hd">'+''.join(f'<td>{c}</td>' for c in head)+'</tr>'+''.join('<tr>'+''.join(f'<td>{c}</td>' for c in r)+'</tr>' for r in rows)+'</table>'
def sec(t,src,body):return f'<section data-t="{t}" data-src="{src}">\n{body}\n</section>\n'
img=lambda f:f'<img class="wimg" src="assets/images/{f}" alt="">'
S=[]
S.append(sec('Space Combat Rounds and Crew','164-165',
'<p>Space combat rounds last <b>6 minutes</b>. Within 10 km (Close or Adjacent), or when ships fight people or vehicles directly, switch to Dogfighting with 6 second rounds.</p>'
+tbl(['Step (each in Initiative order)','What happens'],[['1. Manoeuvre','Each ship spends Thrust on movement or combat manoeuvres'],['2. Attack','Ships fire weapons or launch boarding actions'],['3. Actions','Repairs, jumping, launching craft and other crew actions']])+
tbl(['Duty','Role'],[['Pilot (one only)','Course changes, evasive action'],['Captain (one only)','Leadership and Tactics'],['Engineer','Power plant, drives or damage control'],['Sensor operator','Tracking and electronic warfare'],['Turret gunner','One turret each, chosen at the start'],['Bay gunner','One bay weapon each'],['Marine','Repel or launch boarders'],['Passenger','Anyone without a duty, waiting in their cabin']])+
'<p><b>Computer crew</b>: Fire Control acts as or helps gunners; Auto-Repair with repair drones does damage control; Intellect plus the right Expert program can act as engineer, pilot or sensor operator.</p>'))
S.append(sec('Starting a Space Battle','165',
tbl(['Range band','Distance','Thrust to change band','Typical'],[['Adjacent','1 km or less','1','Docked ships'],['Close','1-10 km','1','Dogfighting'],['Short','11-1,250 km','2','Same orbital path'],['Medium','1,251-10,000 km','5','Surface to orbit'],['Long','10,001-25,000 km','10','Near a planet'],['Very Long','25,001-50,000 km','25','Inside the jump limit'],['Distant','Over 50,000 km','50','Far apart']])+
'<p>Ships usually spot each other at Very Long or Distant and start shooting at Long or Medium. A pirate posing as a trader might get to Close first.</p>'
'<p><b>Initiative</b> per ship: <b>2D + pilot\'s Pilot + ship\'s Thrust</b>. The captain (or fleet commander) may add the Effect of a Tactics (naval) check.</p>'
'<p><b>Surprise</b> is hard in space (bad sensors, hiding behind a rock, pretending to be harmless). A surprised ship takes no actions in round one.</p>'
'<p>Most ships turn freely and use turrets, so facing rarely matters; fighters with fixed mounts must point at their target.</p>'))
S.append(sec('Manoeuvre Step','165-166',
'<p>The pilot splits Thrust between <b>movement</b> and <b>combat manoeuvres</b>.</p>'
'<ul><li><b>Movement</b>: spend the Thrust listed for the current band to move one band closer or further; it can be saved up over several rounds. Ships closing on each other add their movement Thrust; in a chase, subtract the slower from the faster.</li>'
'<li><b>Aid gunners</b> (1 Thrust): a Pilot check that starts a task chain for the gunners.</li>'
'<li><b>Docking</b> (1 Thrust): Pilot check; against an unwilling ship, opposed Pilot checks with DM-2 for the docker. Then boarding is possible.</li>'
'<li><b>Evasive action</b>: leftover Thrust, used as a reaction (one dodge per point).</li></ul>'
'<p>Each manoeuvre except evasive action can only be used once per round.</p>'))
S.append(sec('Attacking with Ship Weapons','166-168',img('p169-0.jpg')+
'<p>Gunners roll <b>2D + Gunner (speciality) + DEX DM</b>, 8+ hits. Weapon ranges are given as a maximum range band. The pilot can fire one turret at DM-2, or fixed mounts with no penalty.</p>'
+tbl(['Bonus','DM','Penalty','DM'],[['Short range','+1','Long range','-2'],['Pulse laser','+2','Very Long range','-4'],['Beam laser','+4','Distant range','-6'],['Per full 1,000 tons of target','+1 (max +6)','','']])+
'<p><b>Scale</b>: a weapon\'s scale is its own, not what it is mounted on. Scaling is applied after all other damage modifiers. Spacecraft weapons firing at ground targets also count as Blast 10.</p>'
+tbl(['Target','Ground weapon to hit','Ground weapon damage','Spacecraft weapon to hit','Spacecraft weapon damage'],[['Ground target','+0','x1','-2','x10'],['Spacecraft target','+2','/10 (round down)','+0','x1']])+
tbl(['Weapon','TL','Range','Damage','Tons','Cost','Power','Traits'],[['Beam laser','10','Medium','1D','','MCr0.5','4',''],['Pulse laser','9','Long','2D','','MCr1','4',''],['Missile rack','7','Special','4D','','MCr0.75','0','Smart'],['Nuclear missile','','Special','1DD','','','','Radiation, Smart'],['Particle barbette','11','Very Long','4D, x3 after armour','5','MCr8','8','Radiation'],['Sandcaster','9','Special','Special','','MCr0.25','0','']])+
'<p>Missile turrets hold 12 missiles (Cr250,000 to refill, nuclear Cr450,000 and illegal almost everywhere). Sandcaster turrets hold 20 canisters (Cr25,000). Reloading takes a round.</p>'
+tbl(['Turret','TL','Tons','Cost'],[['Single','7','1','MCr0.2'],['Double','8','1','MCr0.5'],['Triple','9','1','MCr1']])+
'<p>One turret per 100 tons of hull; fixed mounts fire straight ahead. In a double or triple turret, mixed weapons fire one type per round; identical weapons fire together with one roll and +1 per damage die for each extra weapon (three pulse lasers: 2D+4). Linked sandcasters add +1 sand protection each beyond the first. Missiles do not get this bonus.</p>'))
S.append(sec('Damaging Spacecraft','168-170',
'<p>Damage plus Effect, minus Armour, comes off Hull. At 0 Hull the ship is a wreck with no power or life support. <b>Critical hits</b> work as for vehicles: Effect 6+ that does damage, Severity = Effect - 5, repeats use new Severity or old +1, Severity 6 locations take 6D instead, and every 10% of Hull lost adds a Severity 1 critical. Extra critical damage ignores armour.</p>'
'<p><b>Called shots</b>: at Short range or less with direct-fire weapons (not missiles), attack at DM-2; if it crits, you choose the location.</p>'
+tbl(['2D','Location'],[['2','Sensors'],['3','Power plant'],['4','Fuel'],['5','Weapon'],['6','Armour'],['7','Hull'],['8','M-drive'],['9','Cargo'],['10','J-drive'],['11','Crew'],['12','Bridge']])+
tbl(['Location','1','2','3','4','5','6'],[
['Sensors','Sensor checks DM-2','Blind beyond Medium','Blind beyond Short','Blind beyond Close','Blind beyond Adjacent','Sensors disabled'],
['Power plant','Power -10%','Power -10%','Power -50%','Power 0','Power 0, Hull Severity +1','Power 0, Hull Severity +1D'],
['Fuel','Leak 1D tons per hour','Leak 1D tons per round','Lose 1D x 10% of fuel','Tank destroyed','Tank destroyed, Hull Severity +1','Tank destroyed, Hull Severity +1D'],
['Weapon','Random weapon DM-1','Random weapon disabled','Random weapon destroyed','Random weapon explodes, Hull Severity +1','D3 weapons explode, Hull Severity +1','1D weapons explode, Hull Severity +1'],
['Armour','Armour -1','Armour -D3','Armour -1D','Armour -1D','Armour -2D, Hull Severity +1','Armour -2D, Hull Severity +1'],
['Hull','1D damage','2D damage','3D damage','4D damage','5D damage','6D damage'],
['M-drive','Control DM-1','Control DM-1, Thrust -1','Control DM-1, Thrust -1','Control DM-1, Thrust -1','Thrust 0','Thrust 0, Hull Severity +1'],
['Cargo','10% lost','1D x 10% lost','2D x 10% lost','All cargo lost','All lost, Hull Severity +1','All lost, Hull Severity +1'],
['J-drive','Jump checks DM-2','Jump drive disabled','Jump drive destroyed','Destroyed, Hull Severity +1','Destroyed, Hull Severity +1','Destroyed, Hull Severity +1'],
['Crew','Random occupant 1D','Life support fails in 1D hours','1D occupants 2D','Life support fails in 1D rounds','All occupants 3D','Life support fails'],
['Bridge','Random station disabled','Computer reboots: no software this round and next','Computer damaged, Bandwidth -50%','Random station destroyed, occupant 1D x 1D','Computer destroyed','Random station destroyed, occupant 1D x 1D, Hull Severity +1']])))
S.append(sec('Reactions in Space','171',
tbl(['Reaction','Who','Effect'],[['Evasive action','Pilot','Each unspent Thrust point dodges one attack: the attack takes minus the pilot\'s Pilot skill'],['Point defence','Gunner, laser turret','Against a missile salvo about to hit: Gunner (turret) check, Effect removes that many missiles. Double laser turret DM+1, triple DM+2. Once a round, and that turret cannot attack this round'],['Disperse sand','Gunner, sandcaster turret','Against one laser attack: Gunner (turret) check, success adds 1D + Effect to armour for that attack. Uses a canister. Against boarders: 8D Ground-scale damage to each']])))
S.append(sec('Crew Actions','171-172',
tbl(['Action','Duty','Check and effect'],[['Improve initiative','Captain','Leadership; Effect (even negative) added to Initiative next round'],['Jump','Engineer','Normal jump with both checks one step harder, done in 1D minutes'],['Offline system','Engineer','Engineer (power), 1 round, EDU: shut down any systems to free Power; a round to bring them back'],['Overload drive','Engineer','Difficult (10+) Engineer (m-drive), 1 round, INT: Thrust +1 next round. Effect -6 or worse: Severity 1 M-drive crit. Cumulative DM-2 per repeat until 1D hours of maintenance'],['Overload plant','Engineer','Difficult (10+) Engineer (power), 1 round, INT: Power +10% next round. Same failure and repeat rules'],['Repair system','Engineer','Average (8+) Engineer, 1 round, INT or EDU, minus Severity, cumulative +1 per round on the same crit. Fixes the effect for 1D hours only, not Hull or destroyed items'],['Reload turret','Anyone with Gunner','Reload sand or missiles; that turret cannot attack this round'],['Sensor lock','Sensor operator','Electronics (sensors): DM+2 to all attacks on that target until broken'],['Electronic warfare','Sensor operator','Opposed Electronics (comms) to jam, or Electronics (sensors) to break a lock'],['Boarding action','Marines','At Adjacent range, see Boarding'],['Reassignment','Anyone','Switch duty, active next round']])))
S.append(sec('Missiles','172-173',
'<p>A <b>salvo</b> is every missile one ship fires at one target in a round. Salvos move at Thrust 10. At Adjacent or Close they lose Smart. Missiles not arriving within 10 rounds go inert. You must have detected the target to fire at Distant range.</p>'
+tbl(['Range when fired','Rounds to impact'],[['Medium or closer','Immediate'],['Long','1'],['Very Long','4'],['Distant','10']])+
'<p><b>Detecting a launch</b>: Routine (6+) Electronics (sensors), Average (8+) if the launcher is undetected, DM+1 per full 10 missiles (max +6). Missed salvos can be spotted at the start of each round with Average (8+).</p>'
'<p><b>Countermeasures</b>: electronic warfare (Difficult (10+) Electronics (sensors) in the Actions step, Effect kills that many missiles, once per salvo per round, can protect ships within Close range); flee to buy time; point defence just before impact.</p>'
'<p><b>Impact</b>: attack roll gets DM+1 per missile left, no Gunner skill and no range DM; evasive action counts; Smart uses the higher of the missile\'s or ship\'s TL; DM-2 if fired at Distant. On a hit, roll one missile\'s damage, subtract armour, then multiply by the Effect (Effect capped at the number of missiles left). Different missile types count as separate salvos.</p>'))
S.append(sec('Dogfighting','173-174',
'<p>Within Close or Adjacent range, or against vehicles and people, use 6 second rounds and the vehicle dogfight rules (no steps). Each round both pilots make opposed Pilot checks. Resolve a dogfight fully before going back to 6 minute rounds; ships in a dogfight cannot shoot at ships outside it and vice versa.</p>'
+tbl(['Dogfighter','DM'],[['Ship 50 tons or more','-1'],['Ship 100 tons or more','-2'],['Each 100 tons over 100','-1'],['Each extra enemy after the first','-1'],['Thrust put into dogfighting','+1 per point'],['Spacecraft against an atmospheric vehicle','-2']])+
'<p>The winner picks the arcs and gets DM+2 to attacks, the loser DM-2; turrets usually still fire. A draw blocks fixed weapons. A repeat dogfight gives last round\'s winner the previous margin as a DM. Escaping needs more Thrust than the enemy, or their permission. Ships entering atmosphere are usually at Hypersonic.</p>'))
S.append(sec('Boarding','175',img('p175-0.jpg')+
'<p>At Adjacent range, marines board in the Actions step. After 2D rounds, both sides roll 2D + DMs; subtract the defender\'s total from the attacker\'s.</p>'
+tbl(['Side has','DM'],[['Better armour','+1'],['Better weapons','+1'],['Better skills and tactics','+2'],['More troops','+1'],['Far more troops','+3'],['Defender has no marines on duty','-2 to defender']])+
tbl(['Result','Outcome'],[['-7 or less','Attackers routed. If docked, defenders may counter-board at DM+4'],['-4 to -6','Attackers driven back to their ship (or space); if they cannot get back they are killed or captured'],['-1 to -3','Fighting continues; roll again in 1D rounds, defender DM+2, boarded ship loses 2D Hull'],['0','Fighting continues; roll again in 1D rounds'],['1 to 3','Fighting continues; roll again in 1D rounds, attacker DM+2, boarded ship loses 2D Hull'],['4 to 6','Success: boarded ship takes 1D (ignores armour), taken after 2D more rounds'],['7+','Ship stormed and taken at once']])+
'<p>On a "fighting continues" result the referee can play out the fight at personal scale.</p>'))
open(O,'w').write(''.join(S));print(len(S))
