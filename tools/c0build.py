import os
D=os.path.dirname(os.path.abspath(__file__))
O=os.path.join(D,'..','wiki','c0.html')
def tbl(head,rows):
    return '<table><tr class="hd">'+''.join(f'<td>{c}</td>' for c in head)+'</tr>'+''.join('<tr>'+''.join(f'<td>{c}</td>' for c in r)+'</tr>' for r in rows)+'</table>'
def sec(t,src,body):return f'<section data-t="{t}" data-src="{src}">\n{body}\n</section>\n'
S=[]
S.append(sec('What Traveller Is','3-4',
'<p>A science fiction roleplaying game that can handle almost any SF setting. The classic setting is <b>Charted Space</b> and the Third Imperium, where the Travellers are tramp traders, mercenaries and adventurers on the fringes.</p>'
'<p><b>Players</b> each run a <b>Traveller</b> made with the Traveller Creation rules. Characters run by the referee are just called <b>characters</b>; most rules apply to both. The <b>referee</b> describes the world, plays everyone else, sets the challenges and rules on outcomes.</p>'
'<p><b>Rule Zero:</b> the rules are a framework. The random generators (worlds, trade, characters) can run much of the game on autopilot, but the referee can override any result or rule that clashes with their universe.</p>'))
S.append(sec('Adventures and Campaigns','4-5',
'<p>An <b>adventure</b> is one scenario over one or more sessions. A <b>campaign</b> is a run of adventures with the same Travellers: <b>continuous</b> (fuel, money and supplies tracked closely) or <b>episodic</b> (only the exciting parts).</p>'
+tbl(['Campaign','Premise'],[['Trader','Crew of a free trader taking any cargo to keep flying'],['Military','A unit of veterans fighting wars and skirmishes'],['Explorer','Beyond the borders, self-sufficient for long stretches'],['Traveller','A bit of everything: ruins, rescues, crime lords']])+
'<p>Other books add mercenary units, naval bridge-crew games, ship design, the Imperium, the Spinward Marches, more equipment, vehicles and robots. None are needed to play.</p>'))
S.append(sec('Dice and Game Conventions','5-6',
tbl(['Term','Meaning'],[['1D, 2D, 3D','Roll that many six-sided dice and add them'],['2D+3, 3D-2','Add or subtract the number from the total'],['D3','A die read as 1-2 = 1, 3-4 = 2, 5-6 = 3. 2D3 means two such dice added'],['D66','One die is tens, one is units: 11 to 66, 36 results'],['Roll','2D + DMs; succeed on the target number or more (e.g. STR 10+)'],['Check','A roll where the DM is a characteristic or skill; usually needs 8+'],['Natural 2 / 12','The dice result before modifiers'],['DM','Dice Modifier, always shown with a sign: DM-2, DM+4'],['Rounding','Round down unless told otherwise']])))
S.append(sec('Tech Levels','6-7',
'<p>Tech Level (TL) rates a world\'s science and the sophistication of gear. Charted Space tops out around TL15; core worlds are TL10-13, fringe worlds vary wildly, and a low-tech world can still hold imported or relic high-tech items.</p>'
+tbl(['TL','Era','Milestones'],[['0','Primitive','Stone Age tools'],['1','Primitive','Bronze and Iron Age metalworking'],['2','Primitive','Renaissance; scientific method'],['3','Primitive','Steam, early industry, primitive firearms (early 1800s)'],['4','Industrial','Plastics, radio (late 1800s-early 1900s)'],['5','Industrial','Electrification, telecoms, combustion engines, early atomics and computers (mid 1900s)'],['6','Industrial','Fission power, better computers, dawn of spaceflight'],['7','Pre-Stellar','Reliable orbit, satellites, ubiquitous computers (present-day Earth is TL7-8)'],['8','Pre-Stellar','Travel within the system, permanent habitats, commercial fusion'],['9','Pre-Stellar','Gravity control; the jump drive arrives late in the TL; one-way colonies'],['10','Early Stellar','Common jump drives, orbital habitats and factories, trade boom'],['11','Early Stellar','First true AI, grav-supported structures, Jump-2'],['12','Average Stellar','Weather control, portable plasma and fusion guns, Jump-3'],['13','Average Stellar','Battle dress, easy cloned body parts, Jump-4'],['14','Average Stellar','Portable fusion weapons, flying cities, Jump-5'],['15','High Stellar','Black globe generators, synthetic anagathics; Jump-6']])+
'<p>Higher TLs exist in other universes or as rare discoveries.</p>'))
open(O,'w').write(''.join(S))
print(len(S))
