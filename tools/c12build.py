import os
D=os.path.dirname(os.path.abspath(__file__))
O=os.path.join(D,'..','wiki','c12.html')
def tbl(head,rows):
    return '<table><tr class="hd">'+''.join(f'<td>{c}</td>' for c in head)+'</tr>'+''.join('<tr>'+''.join(f'<td>{c}</td>' for c in r)+'</tr>' for r in rows)+'</table>'
def sec(t,src,body):return f'<section data-t="{t}" data-src="{src}">\n{body}\n</section>\n'
GOODS=[
('11','Common Electronics','All','2D x 10','Cr20,000','Industrial +2, High Tech +3, Rich +1','Non-Industrial +2, Low Tech +1, Poor +1','Simple electronics, basic computers up to TL10'),
('12','Common Industrial Goods','All','2D x 10','Cr10,000','Non-Agricultural +2, Industrial +5','Non-Industrial +3, Agricultural +2','Machine parts and spares for common machinery'),
('13','Common Manufactured Goods','All','2D x 10','Cr20,000','Non-Agricultural +2, Industrial +5','Non-Industrial +3, High Population +2','Household appliances, clothing'),
('14','Common Raw Materials','All','2D x 20','Cr5,000','Agricultural +3, Garden +2','Industrial +2, Poor +2','Metal, plastics, chemicals, basic materials'),
('15','Common Consumables','All','2D x 20','Cr500','Agricultural +3, Water World +2, Garden +1, Asteroid -4','Asteroid +1, Fluid Oceans +1, Ice-Capped +1, High Population +1','Food, drink, farm produce'),
('16','Common Ore','All','2D x 20','Cr1,000','Asteroid +4','Industrial +3, Non-Industrial +1','Ore bearing common metals'),
('21','Advanced Electronics','Industrial, High Tech','1D x 5','Cr100,000','Industrial +2, High Tech +3','Non-Industrial +1, Rich +2, Asteroid +3','Advanced sensors, computers and electronics up to TL15'),
('22','Advanced Machine Parts','Industrial, High Tech','1D x 5','Cr75,000','Industrial +2, High Tech +1','Asteroid +2, Non-Industrial +1','Advanced machine parts incl. gravitic components'),
('23','Advanced Manufactured Goods','Industrial, High Tech','1D x 5','Cr100,000','Industrial +1','High Population +1, Rich +2','High-tech devices and clothing'),
('24','Advanced Weapons','Industrial, High Tech','1D x 5','Cr150,000','High Tech +2','Poor +1, Amber Zone +2, Red Zone +4','Firearms, explosives, ammunition, artillery'),
('25','Advanced Vehicles','Industrial, High Tech','1D x 5','Cr180,000','High Tech +2','Asteroid +2, Rich +2','Air/rafts, spacecraft, grav tanks up to TL15'),
('26','Biochemicals','Agricultural, Water World','1D x 5','Cr50,000','Agricultural +1, Water World +2','Industrial +2','Biofuels, organic chemicals, extracts'),
('31','Crystals and Gems','Asteroid, Desert, Ice-Capped','1D x 5','Cr20,000','Asteroid +2, Desert +1, Ice-Capped +1','Industrial +3, Rich +2','Diamonds and gemstones, natural or synthetic'),
('32','Cybernetics','High Tech','1D','Cr250,000','High Tech +1','Asteroid +1, Ice-Capped +1, Rich +2','Cybernetic parts, replacement limbs'),
('33','Live Animals','Agricultural, Garden','1D x 10','Cr10,000','Agricultural +2','Low Population +3','Riding and draft animals, exotic pets'),
('34','Luxury Consumables','Agricultural, Garden, Water World','1D x 10','Cr20,000','Agricultural +2, Water World +1','Rich +2, High Population +2','Rare foods, fine liquors'),
('35','Luxury Goods','High Population','1D','Cr200,000','High Population +1','Rich +4','Rare or top-quality manufactured goods'),
('36','Medical Supplies','High Tech, High Population','1D x 5','Cr50,000','High Tech +2','Industrial +2, Poor +1, Rich +1','Diagnostic gear, basic drugs, cloning tech'),
('41','Petrochemicals','Desert, Fluid Oceans, Ice-Capped, Water World','1D x 10','Cr10,000','Desert +2','Industrial +2, Agricultural +1, Low Tech +2','Oil, liquid fuels'),
('42','Pharmaceuticals','Asteroid, Desert, High Population, Water World','1D','Cr100,000','Asteroid +2, High Population +1','Rich +2, Low Tech +1','Drugs, anagathics, fast and slow drugs'),
('43','Polymers','Industrial','1D x 10','Cr7,000','Industrial +1','Rich +2, Non-Industrial +1','Plastics and synthetics'),
('44','Precious Metals','Asteroid, Desert, Ice-Capped, Fluid Oceans','1D','Cr50,000','Asteroid +3, Desert +1, Ice-Capped +2','Rich +3, Industrial +2, High Tech +1','Gold, silver, platinum, rare elements'),
('45','Radioactives','Asteroid, Desert, Low Population','1D','MCr1','Asteroid +2, Low Population +2','Industrial +3, High Tech +1, Non-Industrial -2, Agricultural -3','Uranium, plutonium, rare elements'),
('46','Robots','Industrial','1D x 5','Cr400,000','Industrial +1','Agricultural +2, High Tech +1','Industrial and personal robots, drones'),
('51','Spices','Garden, Desert, Water World','1D x 10','Cr6,000','Desert +2','High Population +2, Rich +3, Poor +3','Preservatives, food additives, natural drugs'),
('52','Textiles','Agricultural, Non-Industrial','1D x 20','Cr3,000','Agricultural +7','High Population +3, Non-Agricultural +2','Clothing and fabrics'),
('53','Uncommon Ore','Asteroid, Ice-Capped','1D x 20','Cr5,000','Asteroid +4','Industrial +3, Non-Industrial +1','Ore with precious or valuable metals'),
('54','Uncommon Raw Materials','Agricultural, Desert, Water World','1D x 10','Cr20,000','Agricultural +2, Water World +1','Industrial +2, High Tech +1','Valuable metals like titanium, rare elements'),
('55','Wood','Agricultural, Garden','1D x 20','Cr1,000','Agricultural +6','Rich +2, Industrial +1','Hard or beautiful woods, plant extracts'),
('56','Vehicles','Industrial, High Tech','1D x 10','Cr15,000','Industrial +2, High Tech +1','Non-Industrial +2, High Population +1','Wheeled and tracked vehicles up to TL10'),
('61','Illegal Biochemicals','Agricultural, Water World','1D x 5','Cr50,000','Water World +2','Industrial +6','Dangerous chemicals, extracts from endangered species'),
('62','Illegal Cybernetics','High Tech','1D','Cr250,000','High Tech +1','Asteroid +4, Ice-Capped +4, Rich +8, Amber Zone +6, Red Zone +6','Combat cybernetics, illegal enhancements'),
('63','Illegal Drugs','Asteroid, Desert, High Population, Water World','1D','Cr100,000','Asteroid +1, Desert +1, Garden +1, Water World +1','Rich +6, High Population +6','Addictive and combat drugs'),
('64','Illegal Luxuries','Agricultural, Garden, Water World','1D','Cr50,000','Agricultural +2, Water World +1','Rich +6, High Population +4','Debauched or addictive luxuries'),
('65','Illegal Weapons','Industrial, High Tech','1D x 5','Cr150,000','High Tech +2','Poor +6, Amber Zone +8, Red Zone +10','Weapons of mass destruction, naval weapons'),
('66','Exotics','-','-','-','-','-','Alien relics, prototypes, unique life, priceless treasures. Handled by roleplay, not these rules')]
PRICE=[('-3 or less','300%','10%'),('-2','250%','20%'),('-1','200%','30%'),('0','175%','40%'),('1','150%','45%'),('2','135%','50%'),('3','125%','55%'),('4','120%','60%'),('5','115%','65%'),('6','110%','70%'),('7','105%','75%'),('8','100%','80%'),('9','95%','85%'),('10','90%','90%'),('11','85%','100%'),('12','80%','105%'),('13','75%','110%'),('14','70%','115%'),('15','65%','120%'),('16','60%','125%'),('17','55%','130%'),('18','50%','140%'),('19','45%','150%'),('20','40%','160%'),('21','35%','175%'),('22','30%','200%'),('23','25%','250%'),('24','20%','300%'),('25+','15%','400%')]
PASS=[('Refugee: political','Ex-scout'),('Refugee: economic','Wanderer'),('Starting a new life offworld','Thief or other criminal'),('Mercenary','Scientist'),('Spy','Journalist or researcher'),('Corporate executive','Entertainer (Steward and Perform 1D-1 each)'),('Out to see the universe','Gambler (Gambler 1D-1)'),('Tourist (1-3 irritating, 4-6 charming)','Rich noble: complains a lot'),('Wide-eyed yokel','Rich noble: eccentric'),('Adventurer','Rich noble: raconteur'),('Explorer','Diplomat on a mission'),('Claustrophobic','Agent on a mission'),('Expectant mother','Patron'),('Wants to stow away or join the crew','Alien'),('Carries something dangerous or illegal','Bounty hunter'),('Causes trouble (1-3 drunk, 4-5 violent, 6 insane)','On the run'),('Unusually good-looking','Wants to be aboard this ship for some reason'),('Engineer (Mechanic and Engineer 1D-1 each)','Hijacker or pirate agent')]
K=['11','12','13','14','15','16','21','22','23','24','25','26','31','32','33','34','35','36']
K2=['41','42','43','44','45','46','51','52','53','54','55','56','61','62','63','64','65','66']
S=[]
S.append(sec('Making Money','238',
'<p>Travellers usually earn their keep three ways: carrying <b>passengers</b>, hauling <b>freight</b>, and <b>speculative trade</b>. Trading tends to give a steady income that covers ship costs, with the odd big score or loss. The rules are meant to be run by the players themselves, so the referee can prep while they trade.</p>'))
S.append(sec('Passengers','238-240',
tbl(['Class','Needs','Baggage'],[['High','Stateroom; Steward 1 per 10 passengers','1 ton'],['Middle','Stateroom; Steward 1 per 100 passengers','100 kg'],['Basic (steerage)','2 tons of space, often shared rooms or a corner of the hold','10 kg'],['Low','A low berth; frozen for the trip, with some risk of death','10 kg']])+
tbl(['Parsecs','High','Middle','Basic','Low','Freight per ton'],[['1','Cr9,000','Cr6,500','Cr2,000','Cr700','Cr1,000'],['2','Cr14,000','Cr10,000','Cr3,000','Cr1,300','Cr1,600'],['3','Cr21,000','Cr14,000','Cr5,000','Cr2,200','Cr2,600'],['4','Cr34,000','Cr23,000','Cr8,000','Cr3,900','Cr4,400'],['5','Cr60,000','Cr40,000','Cr14,000','Cr7,200','Cr8,500'],['6','Cr210,000','Cr130,000','Cr55,000','Cr27,000','Cr32,000']])+
'<p>Prices are per jump. <b>Finding passengers:</b> roll 2D on Passenger Traffic four times (low, basic, middle, high) with these DMs:</p>'
+tbl(['Modifier','DM'],[['Effect of an Average (8+) Broker, Carouse or Streetwise check','+Effect'],['Highest Steward skill aboard','+skill'],['Rolling for high passengers','-4'],['Rolling for low passengers','+1'],['Each parsec past the first','-1']])+
'<p>For both the source and destination world:</p>'
+tbl(['World','DM'],[['Population 1 or less','-4'],['Population 6-7','+1'],['Population 8+','+3'],['Starport A / B','+2 / +1'],['Starport E / X','-1 / -3'],['Amber Zone','+1'],['Red Zone','-4']])+
tbl(['2D','Passengers'],[['1 or less','0'],['2-3','1D'],['4-6','2D'],['7-10','3D'],['11-13','4D'],['14-15','5D'],['16','6D'],['17','7D'],['18','8D'],['19','9D'],['20+','10D']])+
'<p>Passengers rarely outnumber a world\'s population, unless something unusual is going on. The referee can add DMs for wars, booms, tourist sights and so on.</p>'))
S.append(sec('Random Passengers','240',
'<p>Passengers make good plot hooks: wanted criminals, runaways, would-be hijackers. Roll D66 now and then rather than every trip.</p>'
+tbl(['D66','Passenger','D66','Passenger'],[[K[i],PASS[i][0],K2[i],PASS[i][1]] for i in range(18)])))
S.append(sec('Freight and Mail','239-241',
'<p>Freight pays the fixed rate on the Passage and Freight table, on delivery. Lots cannot be split. Late delivery cuts pay by (1D+4) x 10%.</p>'
+tbl(['Lot','Size'],[['Major','1D x 10 tons'],['Minor','1D x 5 tons'],['Incidental','1D tons']])+
'<p>Roll 2D on Freight Traffic three times (incidental, minor, major) with: Effect of an Average (8+) Broker or Streetwise check; major DM-4; incidental DM+2; each parsec past the first DM-1. For both worlds: Population 1 or less -4, 6-7 +2, 8+ +4; Starport A +2, B +1, E -1, X -3; TL6 or less -1; TL9+ +2; Amber Zone -2; Red Zone -6.</p>'
+tbl(['2D','Lots'],[['1 or less','0'],['2-3','1D'],['4-5','2D'],['6-8','3D'],['9-11','4D'],['12-14','5D'],['15-16','6D'],['17','7D'],['18','8D'],['19','9D'],['20+','10D']])+
'<p><b>Mail:</b> data drums and parcels not worth an x-boat. Roll 2D; on 12+ you are offered 1D containers (all or none), 5 tons each, Cr25,000 per container regardless of distance.</p>'
+tbl(['Mail modifier','DM'],[['Freight Traffic DM -10 or less','-2'],['Freight Traffic DM -9 to -5','-1'],['Freight Traffic DM -4 to +4','+0'],['Freight Traffic DM +5 to +9','+1'],['Freight Traffic DM +10 or more','+2'],['Ship is armed','+2'],['World TL5 or less','-4'],['Highest Naval or Scout rank aboard','+rank'],['Highest SOC DM aboard','+DM']])))
S.append(sec('Speculative Trade','241-243',
tbl(['Step','Do'],[['1','Find a supplier or local broker'],['2','See what goods are available'],['3','Work out the purchase price'],['4','Buy'],['5','Travel to another market'],['6','Find a buyer or broker'],['7','Work out the sale price']])+
tbl(['Finding a supplier or buyer','Check'],[['Normal supplier or broker','Average (8+) Broker, 1D days, EDU or SOC'],['Black market (illegal goods)','Average (8+) Streetwise, 1D days, EDU or SOC'],['Online (TL8+ worlds)','Average (8+) Admin, 1D hours, EDU']])+
'<p>Starport DM: A +6, B +4, C +2. Each extra search on the same world in the same month: DM-1.</p>'
'<p><b>Goods available:</b> every supplier has all Common goods (11-16), the Trade goods whose availability matches the world\'s trade codes, plus a number of random rolls on the table equal to the world\'s Population code (reroll 61-65 unless black market). Duplicates mean more stock. A black market supplier also has matching illegal goods; roll 1D with 6 as the first digit for random illegal goods. Quantity: Population 3 or less DM-3 (can mean none at all); Population 9+ DM+3.</p>'
'<p><b>Local brokers</b> have Broker 2D/3, take 10% of the gross and give DM+2 on the deal. Fixers for illegal goods have Streetwise 2D/3, DM+2, and take 20% or more. A fixer whose skill roll is a natural 2 is an informer or double-crosser.</p>'
'<p><b>Price:</b> roll 3D + your (or your broker\'s) Broker skill + the best Purchase DM - the best Sale DM - the seller\'s Broker (usually 2). Selling works the same way but add the best Sale DM, subtract the best Purchase DM, and subtract the buyer\'s Broker. Reject a price and you cannot deal with that supplier for a month (or must find another buyer).</p>'
+tbl(['Result','Purchase price','Sale price'],PRICE)+
'<p><b>Illegal goods:</b> universally illegal goods have big Sale DMs. Goods only banned locally get a Sale DM equal to the world\'s Law Level minus the Law Level they are banned at (e.g. weapons banned at Law 3 sold on a Law 9 world: DM+6). Use the higher DM if both apply. Getting caught means fines or prison; see Law Levels in World Creation.</p>'
'<p>Big shipping lines do not rely on speculation: they win with huge ships, contracts, bribes and tax breaks.</p>'))
S.append(sec('Trade Goods','244-245',
'<p>Purchase DMs and Sale DMs apply when the world has that trade code. Tons are the amount one supplier has available.</p>'
+tbl(['D66','Goods','Availability','Tons','Base price','Purchase DM','Sale DM','Examples'],[list(g) for g in GOODS])))
open(O,'w').write(''.join(S))
print(len(S))
