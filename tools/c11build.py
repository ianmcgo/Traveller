import os
D=os.path.dirname(os.path.abspath(__file__))
O=os.path.join(D,'..','wiki','c11.html')
def tbl(head,rows):
    return '<table><tr class="hd">'+''.join(f'<td>{c}</td>' for c in head)+'</tr>'+''.join('<tr>'+''.join(f'<td>{c}</td>' for c in r)+'</tr>' for r in rows)+'</table>'
def sec(t,src,body):return f'<section data-t="{t}" data-src="{src}">\n{body}\n</section>\n'
img=lambda f:f'<img class="wimg" src="assets/images/{f}" alt="">'
PH=['Power','Check','Time','Reach','PSI cost','Effect']
S=[]
S.append(sec('Testing and Training','228-229',
'<p>A few humans and aliens have psionic talents. They are unreliable and hard to learn, but give a real edge. In the Third Imperium psionics are banned and the Psionics Institutes have gone underground; in the Zhodani Consulate they are an accepted part of life. Finding a teacher can be an adventure in itself.</p>'
'<p><b>Testing:</b> at least Cr5,000 and two weeks. <b>PSI</b> = 2D minus the number of terms served in all careers so far (PSI fades unless used). PSI 0 means no potential. PSI is not rolled in normal Traveller creation without the referee\'s permission.</p>'
'<p><b>Training:</b> four months and Cr100,000. Try to learn any talents on the table, in any order, with a PSI check (2D + PSI DM + learning DM, 8+). Each attempt after the first gets DM-1 cumulative. A learned talent starts at skill 0. Choosing Telepathy as the very first talent gains it automatically.</p>'
+tbl(['Talent','Learning DM','Covers'],[['Telepathy','+4','Reading minds and communicating'],['Clairvoyance','+3','Perceiving at a distance'],['Telekinesis','+2','Mind over matter'],['Awareness','+1','Control of your own body and mind'],['Teleportation','+0','Moving instantly from place to place'],['Each previous attempt','-1','']])+
'<p>Example: PSI 9 (DM+1). Telekinesis first needs 2D+1+2; a roll of 3 totals 6 and fails. Telepathy next is 2D+1+4-1; a total of 10 succeeds, so she gains Telepathy 0.</p>'))
S.append(sec('Using Psionic Powers','228-230',img('p229-1.jpg')+
'<p>Roll the talent skill + <b>current</b> PSI DM + other DMs. Success spends the listed PSI cost; failure spends 1. Going below 0 PSI turns the excess into damage. With 0 PSI you cannot use powers. As PSI drops, your DM drops too.</p>'
'<p><b>Recovery:</b> 1 PSI per hour, starting 3 hours after you last used a power.</p>'
'<p><b>Reach:</b> pay 2x PSI cost for +1 range band, 4x for +2 bands. Example: Read Surface Thoughts at Long costs 2, Very Long 4, Distant 8.</p>'
+tbl(['Range band','Distance'],[['Personal','Under 1 m'],['Close','1-5 m'],['Short','6-10 m'],['Medium','11-50 m'],['Long','51-250 m'],['Very Long','251-500 m'],['Distant','501 m-5 km'],['Very Distant','6-500 km'],['Continental','501-5,000 km'],['Planetary','5,001-50,000 km']])+
'<p>Rarer abilities such as precognition, electrokinesis, mind control or astral projection exist but are left to the referee as plot devices.</p>'))
S.append(sec('Telepathy','230-231',img('p231-0.jpg')+
'<p>Mind-to-mind contact: usually subtle, but it can crush a will. Every telepath has a <b>Shield</b> that is always on at no cost; it can be lowered for contact. Shielded minds cannot be detected, read or probed.</p>'
+tbl(PH,[['Life Detection','Easy 4+','1Dx10 sec','Distant','1','Sense number, type and rough location of minds; recognise people you know'],
['Mind Link','Easy 4+','1D sec','Distant','1','Both telepaths use it; talk silently for minutes = combined Effects'],
['Telempathy','Routine 6+','1Dx10 sec','Long','1','Read or send emotions; Effect sets strength. Good with animals. Only telepaths notice it'],
['Read Surface Thoughts','Average 8+','1Dx10 sec','Long','2','Read current thoughts; target unaware. Effect sets clarity'],
['Send Thoughts','Difficult 10+','1Dx10 sec','Distant','2','Send thoughts to anyone, telepath or not'],
['Suggestion','Very Difficult 12+','1Dx10 sec','Short','3','Plant an idea the target thinks is theirs; obeyed unless plainly harmful. Effect 6+: even suicidal'],
['Probe','Very Difficult 12+','1D min','Close','4','Dig deep, question, spot lies. Not on shielded minds'],
['Assault','Formidable 14+','1D sec','Short','8','Unshielded: unconscious and Effect x3 damage. Shielded: opposed Telepathy, loser takes damage']])))
S.append(sec('Clairvoyance','231-232',
'<p>Sensing a distant place. Nobody, not even another psion, can tell it is being done. State the range you are looking at; you get the most interesting thing there.</p>'
+tbl(PH,[['Sense','Routine 6+','1Dx10 sec','Very Distant','1','Bare outline, e.g. "a room with four dogs"'],
['Tactical Awareness','Average 8+','1D sec','Long','2','Ignore darkness, smoke and fog and spot hidden foes for Effect rounds'],
['Clairvoyance','Average 8+','1Dx10 sec','Very Distant','1','See the place; Effect sets detail'],
['Clairaudience','Average 8+','1Dx10 sec','Very Distant','1','Hear the place'],
['Clairsentience','Difficult 10+','1Dx10 sec','Very Distant','1','See and hear the place']])))
S.append(sec('Telekinesis','232-233',img('p232-0.jpg')+
'<p>Handling things without touching them, with enough feel to do it intelligently but no pain or danger to you.</p>'
+tbl(PH,[['Telekinesis','Average 8+','1D sec','Short','1 per 10 kg','Move objects for Effect rounds'],
['Flight','Difficult 10+','1D sec','-','5','Fly 15 m per round for Effect rounds'],
['Telekinetic Punch','Average 8+','1D sec','Short','1','Damage = Effect; armour applies'],
['Microkinesis','Difficult 10+','1Dx10 sec','Close','3','Fine work: pick locks, microsurgery, sabotage'],
['Pyrokinesis','Routine 6+','1Dx10 sec','Short','3','Heat a target (see below)']])+
tbl(['Pyrokinesis Effect','Target'],[['0-4','Warms, no damage'],['5-8','Burnt, 1D damage'],['9+','2D damage, may catch fire']])))
S.append(sec('Awareness','233-234',
'<p>Control of your own body only: no Reach, and never usable on others.</p>'
+tbl(['Power','Check','Time','PSI cost','Effect'],[['Suspended Animation','Average 8+','1D min','3','Sleep 7 days with no food or water and little air; like a low berth without the risk. Woken by any outside stimulus'],
['Enhanced Strength','Average 8+','1D sec','Points added','Turn PSI into STR; holds for Effect x10 minutes, then drops 1 per minute'],
['Enhanced Endurance','Average 8+','1D sec','Points added','Same, for END'],
['Fortitude','Difficult 10+','1D sec','Protection gained','Protection = PSI spent for Effect rounds; stacks with armour'],
['Inspiration','Average 8+','1D sec','1','DM+2 to one check in the next minute'],
['Regeneration','Difficult 10+','1Dx10 sec','Points healed','1 PSI heals 1 characteristic point; can regrow limbs and old wounds. Not ageing or SOC']])))
S.append(sec('Teleportation','234',
'<p>Instant movement of your own body only; never other people or loose objects.</p>'
+tbl(['Carrying','Check','PSI cost'],[['Body only','Average 8+','2'],['Clothing (not armour) and up to 10 kg','Difficult 10+','4'],['Clothing (not armour) and up to 500 kg','Very Difficult 12+','6']])+
'<p>Time 1D seconds, Reach Distant. You must have a mental image of the destination: from visiting or seeing it, from a telepath\'s implanted image, or through clairvoyance.</p>'
'<p><b>Momentum:</b> on a planet, jumps are limited to Very Distant. Beyond sight you are disoriented for (2D - Effect) x 10 seconds.</p>'
'<p><b>Height:</b> each 1 km down heats the body 2.5&deg;C (1 km up cools it the same), enough to kill. Safe limits: no more than 400 m up or down per jump and 600 m total change per hour, unless you have compensating gear such as a teleportation suit.</p>'))
S.append(sec('Psionic Technology','234-235',img('p235-0.jpg')+
'<p>Most of this is illegal in the Imperium, except anti-psionic gear like the psionic shield.</p>'
+tbl(['Item','TL','Cost','Effect'],[['Psi-drug, standard','8','Cr1,000','Restores 6 PSI, or +4 above full'],['Psi-drug, double','8','Cr4,000','Restores 9 PSI, or +6 above full'],['Psi-drug, special','8','Cr10,000','Restores 12 PSI, or +10 above full'],
['Inhibitor drug','9','Cr500/dose','DM-3 to PSI checks and no PSI recovery; END check each hour to shake it off. No effect on non-psions'],
['Psionic shield','12','Cr4,000','Fitted to a helmet or hood; blocks all telepathy. Buildings and vehicles: +10% of their cost'],
['Teleportation suit','12','Cr5,000','Allows teleports of up to 600 m up or down, or 10 km of height change per hour'],
['Psionic interface','14','+20% of device','Use PSI DM instead of DEX DM with the device; non-psions cannot use it. Touch it or use Telekinesis (free)']])+
'<p><b>Overdose:</b> more than one standard or double dose, or any special dose, needs an END check at DM-1 per dose in the last week. Failure: 3D damage and permanent PSI -1.</p>'))
S.append(sec('Psion Career','236-237',
'<p>Only with the referee\'s permission, usually via the Life Event that allows it. <b>Qualification:</b> PSI 6+, DM-1 per previous career. Basic training uses the assignment table instead of Service Skills. Still roll for talents when PSI is determined; rolling a talent skill you lack on Service Skills allows another attempt to learn it. Changing assignment needs a new qualification roll.</p>'
+tbl(['Assignment','Survival','Advancement','About'],[['Wild Talent','SOC 6+','INT 8+','Untrained, self-taught powers'],['Adept','EDU 4+','EDU 8+','Scholar of the psionic disciplines'],['Psi-Warrior','END 6+','END 6+','Combat training plus psionic warfare']])+
tbl(['1D','Personal Development','Service Skills','Advanced Education (EDU 8+)'],[['1','EDU +1','Telepathy','Language'],['2','INT +1','Clairvoyance','Art'],['3','STR +1','Telekinesis','Electronics'],['4','DEX +1','Awareness','Medic'],['5','END +1','Teleportation','Science'],['6','PSI +1','Any talent','Mechanic']])+
tbl(['1D','Wild Talent','Adept','Psi-Warrior'],[['1','Telepathy','Telepathy','Telepathy'],['2','Telekinesis','Clairvoyance','Awareness'],['3','Deception','Awareness','Teleportation'],['4','Stealth','Medic','Gun Combat'],['5','Streetwise','Persuade','Vacc Suit'],['6','Melee or Gun Combat','Science','Recon']])+
tbl(['Rank','Wild Talent','Adept','Psi-Warrior'],[['0','-','-','Psi-Soldier'],['1','Survivor: Survival 1 or Streetwise 1','Initiate: Science (psionicology) 1','Gun Combat (any) 1'],['2','-','-','Knight: Leadership 1'],['3','Witch: Deception 1','Acolyte: any talent 1','-'],['4','-','-','-'],['5','-','-','Master of Wills: Tactics (any) 1'],['6','-','Master: any talent 1','-']])+
tbl(['1D','Cash','Benefit'],[['1','Cr1,000','Gun'],['2','Cr2,000','2 Ship Shares'],['3','Cr4,000','Contact'],['4','Cr4,000','TAS Membership'],['5','Cr8,000','Contact'],['6','Cr8,000','Combat Implant'],['7','Cr16,000','10 Ship Shares']])+
tbl(['1D','Mishap'],[['1','Severely injured (Injury result 2), or roll twice on Injury and take the lower'],['2','Contact something dangerous telepathically: lose 1 PSI and suffer terrible nightmares'],['3','Anti-psi cult or gang comes for you. 1D: 1-2 injured; 3-4 lose 1 SOC; 5-6 nothing more'],['4','Asked to use powers unethically: accept to stay but gain an Enemy, or refuse and leave'],['5','Experimented on by a corporation or government; you escape but must leave'],['6','A friend turns on you: one Ally or Contact becomes an Enemy']])+
'<p>All mishaps except where stated end the career.</p>'
+tbl(['2D','Event'],[['2','Disaster: roll a mishap but stay in the career'],['3','People are uneasy around you: one Contact or Ally becomes a Rival'],['4','Gain one of Athletics 1, Stealth 1, Survival 1 or Art 1'],['5','Chance to use powers unethically: accept and roll PSI 8+; success gives an extra Benefit roll or +1 SOC, failure -1 SOC'],['6','Unexpected connection: gain a Contact'],['7','Life Event'],['8','PSI +1'],['9','Advanced training: EDU 8+ to gain any one skill except Jack-of-all-Trades'],['10','Useful information: DM+1 to one Benefit roll'],['11','A mentor: gain an Ally and DM+4 to your next advancement roll'],['12','New discipline: automatic promotion']])))
open(O,'w').write(''.join(S))
print(len(S))
