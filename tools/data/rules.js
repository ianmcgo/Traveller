const LIFE_EVENTS=["Sickness or Injury: You are injured or become sick. Roll on the Injury table (see page 49).",
"Birth or Death: Someone close to you dies, like a friend or family member. Alternatively, someone close to you gives birth (or is born!). You are involved in some fashion (father or mother, relative, godparent and so forth).",
"Ending of Relationship: A romantic relationship involving you ends. Badly. Gain a Rival or Enemy.",
"Improved Relationship: A romantic relationship involving you deepens, possibly leading to marriage or some other emotional commitment. Gain an Ally.",
"New Relationship: You become involved in a romantic relationship. Gain an Ally.",
"New Contact: You gain a new Contact.",
"Betrayal: You are betrayed in some fashion by a friend. If you have any Contacts or Allies, convert one into a Rival or Enemy. Otherwise, gain a Rival or an Enemy.",
"Travel: You move to another world. You gain DM+2 to your next qualification roll.",
"Good Fortune: Something good happens to you; you come into money unexpectedly, have a lifelong dream come true, get a book published or have some other stroke of good fortune. Gain DM+2 to any one Benefit roll.",
"Crime: You commit or are the victim (or are accused) of a crime. Lose one Benefit roll or take the Prisoner career in your next term.",
"Unusual Event: Something weird happens. Roll 1D on the Unusual Events table."];
const UNUSUAL=["Psionics: You encounter a Psionic institute. You may immediately test your Psionic Strength and, if you qualify, take the Psion career in your next term. See page 236 for more details.",
"Aliens: You spend time among an alien species. Gain Science 1 and a Contact among an alien species.",
"Alien Artefact: You have a strange and unusual device from an alien culture that is not normally available to humans.",
"Amnesia: Something happened to you but you do not know what it was.",
"Contact with Government: You briefly came into contact with the highest echelons of the Imperium – an Archduke or the Emperor, perhaps, or Imperial intelligence.",
"Ancient Technology: You have something older than the Imperium or even something older than humanity."];
const INJURY=["Nearly killed – reduce one physical characteristic by 1D, reduce two other physical characteristics by 2.",
"Severely injured – reduce one physical characteristic by 1D.",
"Missing Eye or Limb – reduce STR or DEX by 2.",
"Scarred – you are scarred and injured. Reduce any physical characteristic by 2.",
"Injured. Reduce any physical characteristic by 1.",
"Lightly Injured. No permanent effect."];
const AGEING={"-6":"Reduce three physical characteristics by 2, reduce one mental characteristic by 1","-5":"Reduce three physical characteristics by 2","-4":"Reduce two physical characteristics by 2, reduce one physical characteristic by 1","-3":"Reduce one physical characteristic by 2, reduce two physical characteristics by 1","-2":"Reduce three physical characteristics by 1","-1":"Reduce two physical characteristics by 1","0":"Reduce one physical characteristic by 1","1":"No effect"};
const AGEING_FX={"-6":[[2,2,2],[1]],"-5":[[2,2,2],[]],"-4":[[2,2,1],[]],"-3":[[2,1,1],[]],"-2":[[1,1,1],[]],"-1":[[1,1],[]],"0":[[1],[]],"1":[[],[]]};
const MED_BILLS={mil:{c:["army","navy","marine"],r:[75,100,100]},civ:{c:["agent","noble","scholar","entertainer","merchant","citizen"],r:[50,75,100]},fringe:{c:["scout","rogue","drifter","prisoner","psion"],r:[0,50,75]}};
const PENSION={5:10000,6:12000,7:14000,8:16000};
const NO_PENSION=["scout","rogue","prisoner","drifter"];
const RANK_BONUS=[[1,2,1],[3,4,2],[5,6,3]];
const OTHER_BENEFITS={
"Armour":"Select any type of armour with a limit of Cr10000 and TL12. If you roll this Benefit again, then you can either select another type of armour with the same limits or trade your original in for armour with a limit of Cr25000.",
"Ally":"Gain an Ally.",
"Blade":"Select any blade weapon with a limit of Cr1000 and TL12. If you roll this Benefit again, you may take another blade or one level in the Melee (blade) skill.",
"Characteristic Increases":"Increase the listed characteristic by the amount shown, up to your racial maximum. Human characters are limited to a score of 15. Characteristic increases above 15 are lost, with the exception of SOC increases – every point of excess SOC becomes a Ship Share.",
"Cybernetic Implant":"Gain any augmentations (see page 106) with a limit of Cr75000 and TL12. If you roll this Benefit again, then you may either take a different augmentation or increase the one you already possess by one level of Improvement as shown on the table on page 106 (this may take it above the Credit and TL limit).",
"Contact":"Gain a Contact.",
"Free Trader":"You receive a free trader with 25% of the mortgage paid off on it. This free trader is identical to the one on page 194 but you must roll 1D times on the Spacecraft Quirks table on page 188. If you roll this Benefit again, an additional 25% of the mortgage has been paid off – if you roll this Benefit four times, the free trader will have no mortgage and it will be all yours! Alternatively, you may select a far trader (page 196) instead.",
"Gun":"Select any common or military ranged weapon with a limit of Cr3000 and TL12. If you roll this benefit again, you may take another weapon or one level in the appropriate Gun Combat skill for a weapon already received as a Benefit.",
"Lab Ship":"You receive a lab ship with 25% of the mortgage paid off on it. This lab ship is identical to the one on page 206 but you must roll 1D times on the Spacecraft Quirks table on page 188. If you roll this Benefit again, an additional 25% of the mortgage has been paid off – if you roll this Benefit four times, the lab ship will have no mortgage and it will be all yours!",
"Personal Vehicle":"You receive a personal vehicle, such as a ground car or air/raft. You can choose exactly what type of vehicle this is but it may not be armed and has a limit of Cr300000 and TL10. If you roll this Benefit again, gain a level of Drive or Flyer.",
"Scientific Equipment":"Gain any one piece of scientific equipment with a limit of Cr2000 and TL12. If you roll this Benefit again, take another piece of scientific equipment or gain one level in Electronics or Science.",
"Scout Ship":"You receive a scout ship. You have full use of the ship and can modify it as you see fit but it still belongs to the Scout Service and can (and will!) be recalled back into service as needed. This means you will be expected to complete missions for the Scout Service from time-to-time. If you roll this Benefit more than once, re-roll the result.",
"Ship's Boat":"You receive a ship's boat or other small craft with a limit of MCr10 and TL12. If you roll this Benefit again, gain Pilot (small craft). Alternatively, receive a Ship Share instead.",
"Ship Share":"You obtain one or more Ship Shares that can be put towards obtaining a ship. Each share is worth MCr1 but cannot be redeemed for cash.",
"Weapon":"Select any weapon with a limit of Cr3000 and TL12. If you roll this benefit again, you may take another weapon or one level in the appropriate Melee or Gun Combat skill for a weapon already received as a Benefit.",
"TAS Membership":"You are a member of the Traveller's Aid Society (TAS), which maintains hostels and facilities at all Class A and B starports. Every two months it pays dividends in the form of one high passage. Membership may only be received once per Traveller. If you roll this Benefit again, receive two Ship Shares instead.",
"Yacht":"You receive a yacht with 25% of the mortgage paid off on it. This yacht is identical to the one on page 202 but you must roll 1D times on the Spacecraft Quirks table on page 188. If you roll this Benefit again, an additional 25% of the mortgage has been paid off – if you roll this benefit four times, the yacht will have no mortgage and it will be all yours! Alternatively, you may select a Safari Ship instead (see page 198)."};
const SKILL_PACKAGES=[
["Traveller","An all-round skill package, good for a campaign where the Travellers are trading one week and blowing things up the next.",["Deception","Electronics","Gun Combat","Gunner","Medic","Persuade","Pilot","Stealth"]],
["Trader","For campaigns where trading and commerce are the primary activities of the Travellers.",["Advocate","Astrogation","Broker","Diplomat","Electronics","Medic","Pilot","Streetwise"]],
["Explorer","For campaigns on the fringe of Charted Space, dealing with new worlds and ancient relics.",["Astrogation","Electronics","Gun Combat","Medic","Pilot","Recon","Stealth","Survival"]],
["Investigator","For campaigns centring on solving crimes and investigating mysteries.",["Admin","Advocate","Deception","Electronics","Gun Combat","Investigate","Persuade","Stealth","Streetwise"]],
["Mercenary","Focuses on ground combat and is aimed at combat-heavy games.",["Electronics","Medic","Leadership","Heavy Weapons","Gun Combat","Gun Combat","Stealth","Recon"]],
["Starship","For campaigns where the Travellers will spend almost all their time on spacecraft.",["Astrogation","Electronics","Engineer","Gunner","Mechanic","Medic","Pilot","Tactics (naval)"]],
["Diplomat","For campaigns where the Travellers are government operatives and ambassadors.",["Admin","Advocate","Deception","Diplomat","Electronics","Persuade","Stealth","Streetwise"]],
["Criminal","For campaigns involving crime and elaborate heists.",["Broker","Deception","Electronics","Medic","Persuade","Pilot","Stealth","Streetwise"]]];
const UNI_SKILLS=["Admin","Advocate","Animals (training)","Animals (veterinary)","Art","Astrogation","Electronics","Engineer","Language","Medic","Navigation","Profession","Science"];
const UNI_CAREERS=["agent","army","citizen","entertainer","marine","navy","scholar","scout"];
const ACADEMY={army:["END",7],marine:["END",8],navy:["INT",8]};
const BG_SKILLS=["Admin","Animals","Art","Athletics","Carouse","Drive","Electronics","Flyer","Language","Mechanic","Medic","Profession","Science","Seafarer","Streetwise","Survival","Vacc Suit"];
const PRECAREER_EVENTS=["A secret psionic group senses potential in you. You may test PSI and try the Psion career in any later term.",
"A deep tragedy (addiction, heartbreak, a friend's death) wrecks your studies. You fail to graduate.",
"A prank goes wrong. Roll SOC 8+: succeed gain a Rival, fail gain an Enemy. On a natural 2 you fail to graduate and must take the Prisoner career next term.",
"You party as much as you study. Gain Carouse 1.",
"You join a tight clique sworn to stay friends forever. Gain D3 Allies.",
"Life Event. Roll on the Life Events table.",
"You join a political movement. Roll SOC 8+: succeed gain an Ally in the movement and an Enemy in wider society.",
"A hobby or side study. Gain any skill except Jack-of-all-Trades at level 0.",
"A new tutor rubs you the wrong way. Roll 9+ on any skill learned this term: succeed gain a level in that skill and the tutor as a Rival.",
"War and a wide draft. Flee to the Drifter career next term or be drafted (1D: 1-3 Army, 4-5 Marine, 6 Navy); either way you don't graduate. Roll SOC 9+ to dodge the draft and graduate normally.",
"Recognised for your initiative and innovation. SOC +1."];
const DRAFT=["navy","army","marine","merchant","scout","agent"];
const DRAFT_ASSIGN={merchant:"mm",agent:"le"};
