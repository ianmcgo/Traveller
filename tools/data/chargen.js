const CH6=['STR','DEX','END','INT','EDU','SOC'];
const PHYS=['STR','DEX','END'],MENT=['INT','EDU','SOC'];
const SPEC={Animals:['handling','training','veterinary'],Art:['performer','holography','instrument','visual media','write'],Athletics:['dexterity','endurance','strength'],Drive:['hovercraft','mole','track','walker','wheel'],Electronics:['comms','computers','remote ops','sensors'],Engineer:['m-drive','j-drive','life support','power'],Flyer:['airship','grav','ornithopter','rotor','wing'],Gunner:['turret','ortillery','screen','capital'],'Gun Combat':['archaic','energy','slug'],'Heavy Weapons':['artillery','portable','vehicle'],Language:['Galanglic','Vilani','Zdetl','Oynprith','Trokh','Gvegh'],Melee:['unarmed','blade','bludgeon','natural'],Pilot:['small craft','spacecraft','capital ships'],Profession:['belter','biologicals','civil engineering','construction','hydroponics','polymers'],Science:['archaeology','astronomy','biology','chemistry','cosmology','cybernetics','economics','genetics','history','linguistics','philosophy','physics','planetology','psionicology','psychology','robotics','sophontology','xenology'],Seafarer:['ocean ships','personal','sail','submarine'],Tactics:['military','naval']};
const PLAIN=['Admin','Advocate','Astrogation','Broker','Carouse','Deception','Diplomat','Explosives','Gambler','Investigate','Jack-of-all-Trades','Leadership','Mechanic','Medic','Navigation','Persuade','Recon','Stealth','Steward','Streetwise','Survival','Vacc Suit'];
const TALENTS=['Telepathy','Clairvoyance','Telekinesis','Awareness','Teleportation'];
const ALLSK=[...PLAIN,...Object.keys(SPEC),...TALENTS].sort();
const ASSOC=['Contact','Ally','Rival','Enemy'];
const CG_KEY='trav_cg_roster',CG_CK='trav_cg_ckpt',CG_PREF='trav_cg_3d';
const CBY={};CAREERS.forEach(c=>CBY[c.id]=c);
let S=null,cgRun=0;
const cgd6=()=>1+Math.floor(Math.random()*6);
const cdm=v=>v<=0?-3:v<=2?-2:v<=5?-1:v<=8?0:v<=11?1:v<=14?2:3;
const hex=v=>v<10?String(v):'ABCDEFGHJKLMNPQRSTUVWXYZ'[v-10]||'?';
const cr=n=>'Cr'+Number(n).toLocaleString();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function newS(){return{v:1,name:'',home:'',ch:{STR:7,DEX:7,END:7,INT:7,EDU:7,SOC:7},psi:null,psiOK:false,sk:{},age:18,terms:0,edu:null,careers:[],cur:null,log:[],cash:0,cashRolls:0,shares:0,items:[],assoc:[],pension:0,debt:0,draftUsed:false,forcePrison:false,forceDrift:false,qualDM:0,gradDM:{},commDM:0,lastLeft:null,crisis:false,benDM:0,injuries:[],notes:'',ships:[],gear:[],done:false}}
function L(h,cls){S.log.push(cls?`<div class="${cls}">${h}</div>`:`<div>${h}</div>`);renderLog()}
function skBase(n){const m=n.match(/^(.+?) \((.+)\)$/);return m?[m[1],m[2]]:[n,null]}
function skLvl(n){if(n in S.sk)return S.sk[n];const[b,s]=skBase(n);if(s&&b in S.sk)return 0;if(!s){const ks=Object.keys(S.sk).filter(k=>k.startsWith(b+' ('));if(ks.length)return Math.max(...ks.map(k=>S.sk[k]));if(b in S.sk)return S.sk[b]}return null}
function skDM(n){const l=skLvl(n);return l===null?-3:l}
function chg(c,d,why){if(c==='PSI'){if(S.psi===null)S.psi=0;S.psi=Math.max(0,S.psi+d)}else{let v=S.ch[c]+d;if(v>15){if(c==='SOC'){S.shares+=v-15;L(`Excess SOC becomes ${v-15} Ship Share(s).`)}v=15}if(v<0)v=0;S.ch[c]=v}
L(`${c} ${d>0?'+':''}${d}${why?' ('+why+')':''} → ${c==='PSI'?S.psi:S.ch[c]}`,'fx');renderSheet()}
function modal(title,body){return new Promise(res=>{const m=document.getElementById('cgm');m.innerHTML=`<div class="cgm-box"><h3>${title}</h3>${body}</div>`;m.classList.add('open');setTimeout(()=>{const i=m.querySelector('input');if(i){i.focus();i.select();i.onkeydown=e=>{if(e.key==='Enter')m.querySelector('[data-v]').click()}}},0);m.onclick=e=>{const b=e.target.closest('[data-v]');if(b){const i=m.querySelector('#cgti');window._cgti=i?i.value:'';m.classList.remove('open');m.innerHTML='';res(b.dataset.v)}}})}
async function askText(title,def,hint){const v=await modal(title,`<input id="cgti" class="cgti" value="${esc(def||'')}" placeholder="${esc(hint||'')}"><div class="cgbtns"><button class="btn sm" data-v="ok">OK</button><button class="btn sm gh" data-v="skip">Skip</button></div>`);return v==='ok'?(window._cgti||'').trim():null}
function pick(title,opts){return modal(title,'<div class="cgbtns">'+opts.map(o=>`<button class="btn sm" data-v="${esc(o)}">${esc(o)}</button>`).join('')+'</div>')}
async function pickSpec(b){const o=SPEC[b];if(!o)return b;const v=await modal(`${b}: choose a speciality`,'<div class="cgbtns">'+o.map(x=>`<button class="btn sm" data-v="${esc(x)}">${esc(x)}</button>`).join('')+`</div><p class="note">Or type one: <input id="cgsp" size="16"> <button class="btn sm gh" data-v="__t">OK</button></p>`);
return `${b} (${v==='__t'?(document.getElementById('cgsp')?.value||o[0]):v})`}
const _spv=()=>{};
async function addSkill(name,lvl,why){name=name.trim();let[b,s]=skBase(name);
if(b==='Any Talent skill'||b==='Any Talent'){b=await pick('Choose a talent',TALENTS);s=null}
if(b==='any skill'||b==='Any skill'){b=await pick('Choose a skill',ALLSK);s=null}
if(s&&/ or |,/.test(s)){s=await pick(`${b}: choose`,s.split(/,? or |, /));}
if(s&&/^any$/i.test(s))s=null;
if(!(b in SPEC)&&!PLAIN.includes(b)&&!TALENTS.includes(b)){L(`Gained ${esc(name)}${lvl!==undefined?' '+lvl:''} (noted)`,'fx');S.notes+=`${name}${lvl!==undefined?' '+lvl:''}; `;renderSheet();return}
const spec=b in SPEC&&b!=='Language'||b==='Language';
if(lvl===0){if(!(b in S.sk))S.sk[b]=0;L(`${b} 0${why?' ('+why+')':''}`,'fx');renderSheet();return}
let key=b;if(spec){key=s?`${b} (${s})`:null;if(!key)key=await pickSpec(b);if(!(b in S.sk))S.sk[b]=0}
const cur=key in S.sk?S.sk[key]:(spec&&b in S.sk?0:null);
let nv=lvl===undefined?(cur===null?1:cur+1):Math.max(cur===null?-1:cur,lvl);
if(nv>4){nv=4;L(`${key} is capped at 4.`)}
if(!spec||key!==b)S.sk[key]=nv;
L(`${key} ${nv}${why?' ('+why+')':''}`,'fx');renderSheet()}
function splitTop(t,sep){const out=[];let d=0,cur='';const re=sep==='or'?/^ or /:/^, /;for(let i=0;i<t.length;i++){const ch=t[i];if(ch==='(')d++;if(ch===')')d--;if(!d&&(sep==='or'?t.startsWith(' or ',i):t.startsWith(', ',i))){out.push(cur);cur='';i+=sep==='or'?3:1;continue}cur+=ch}out.push(cur);return out.map(x=>x.trim()).filter(Boolean)}
async function gain(e,why,zero){e=e.trim();if(!e||e==='—')return;
let m=e.match(/^(STR|DEX|END|INT|EDU|SOC|PSI) ?([+-]\d+)$/);if(m)return chg(m[1],+m[2],why);
if(/ and /.test(e)&&!/\(/.test(e)){for(const p of e.split(/, | and /))await gain(p,why,zero);return}
if(splitTop(e,'or').length>1||splitTop(e,',').length>1){const o=splitTop(e,'or').flatMap(x=>splitTop(x,','));if(zero){for(const x of o)await gain(x,why,1);return}return gain(await pick('Choose one',o),why)}
m=e.match(/^(.+?) (\d)$/);if(m)return addSkill(m[1],+m[2],why);
return addSkill(e,zero?0:undefined,why)}
async function cgr(n,label,dm=0,tg=null,res=null){const ds=[];for(let i=0;i<n;i++)ds.push(cgd6());const raw=ds.reduce((a,b)=>a+b,0),tot=raw+dm;const ok=tg===null?null:(n===2&&raw===2?false:tot>=tg);const rt=res?res(tot,ok,raw):'';
if(cgUse3D()){await new Promise(res=>roll3D({onClose:res,waves:[{label:'',dice:ds.map(v=>({v}))}],sum:`<b>${tot}</b>${ok===null?'':` <span class="${ok?'ok':'bad'}">${ok?'Success':'Failure'}</span>`}<small>${esc(label)}${dm?` (DM ${dm>0?'+':''}${dm})`:''}${tg?` vs ${tg}+`:''}</small>${rt?`<span class="r3-res">${esc(rt)}</span>`:''}`,good:ok!==false,hud:cgHud(label,n,dm,tg)}))}
L(`<span class="rl">${esc(label)}</span> [${ds.join(', ')}]${dm?` ${dm>0?'+':''}${dm}`:''} = <b>${tot}</b>${tg?` vs ${tg}+ <span class="${ok?'ok':'bad'}">${ok?'success':'fail'}</span>`:''}${rt?`: ${esc(rt)}`:''}`);return{ds,raw,tot,ok}}
function cgHud(label,n,dm,tg){const d=dm?` DM ${dm>0?'+':''}${dm}`:'';let need;if(tg===null)need=`Roll ${n}D${d} · result is read from the table`;else{const raw=tg-dm;need=`Need ${tg}+ on ${n}D${d}`+(dm?` (${raw<=n?'any roll':raw>6*n?'impossible':raw+'+ on the dice'})`:'')+(n===2?' · a natural 2 always fails':'')}return`<div class="r3-for">Rolling for</div><div class="r3-what">${esc(label)}</div><div class="r3-need">${need}</div>`}
function cgUse3D(){return localStorage.getItem(CG_PREF)!=='0'&&typeof D3PREF!=='undefined'&&D3PREF.on}
function ask(html,btns){return new Promise(res=>{const nested=cgDepth>0;const p=nested?document.getElementById('cgm2'):document.getElementById('cgstep');if(!p)return;if(nested)p.classList.add('open');p.innerHTML=(nested?'<div class="cgm-box">':'')+html+'<div class="cgbtns">'+btns.map(b=>`<button class="btn${b[2]?' gh':''}" data-a="${esc(b[0])}">${b[1]}</button>`).join('')+'</div>'+(nested?'</div>':'');p.onclick=e=>{const b=e.target.closest('[data-a]');if(b&&p.contains(b)){p.onclick=null;if(nested){p.classList.remove('open');p.innerHTML=''}res(b.dataset.a)}}})}
function charDMof(c){return c==='PSI'?cdm(S.psi||0):cdm(S.ch[c])}
function checkDM(name){name=name.trim();if(CH6.includes(name)||name==='PSI')return charDMof(name);return skDM(name)}
function renderLog(){const l=document.getElementById('cglog');if(l){l.innerHTML=S.log.slice(-400).join('');l.scrollTop=l.scrollHeight}}
function upp(){return CH6.map(c=>hex(S.ch[c])).join('')}
function skillList(){const out=[];const ks=Object.keys(S.sk).sort();for(const k of ks){const[b,s]=skBase(k);if(!s&&SPEC[b]&&ks.some(x=>x.startsWith(b+' ('))&&S.sk[k]===0)continue;out.push(`${k} ${S.sk[k]}`)}return out}
function rankName(c,cur){const cd=CBY[c.id];if(c.officer&&cd.oranks)return cd.oranks[c.orank]?.[0]||`O${c.orank}`;const r=(cd.ranks[c.assign]||cd.ranks.all)[c.rank];return r&&r[0]?r[0]:`Rank ${c.rank}`}
function renderSheet(){const el=document.getElementById('cgsheet');if(!el||!S)return;if(S.done&&S.saved)saveRoster();
const tot=Object.values(S.sk).reduce((a,b)=>a+Math.max(0,b),0),lim=3*(S.ch.INT+S.ch.EDU);
el.innerHTML=`<div class="cgname">${esc(S.name||'Unnamed Traveller')}</div><div class="cgsub">Age ${S.age} · ${S.terms} term${S.terms===1?'':'s'} · UPP ${upp()}${S.psi!==null?` · PSI ${S.psi}`:''}</div>
<div class="cgch">${CH6.map(c=>`<div><b>${c}</b><span>${S.ch[c]}</span><small>${cdm(S.ch[c])>=0?'+':''}${cdm(S.ch[c])}</small></div>`).join('')}</div>
<h4>Skills <small>${tot}/${lim}</small></h4><div class="cgsk">${skillList().map(s=>`<span>${esc(s)}</span>`).join('')||'<i>none yet</i>'}</div>
<h4>Careers</h4>${S.careers.map(c=>`<div>${CBY[c.id].name} (${CBY[c.id].assign.find(a=>a.id===c.assign).n}) · ${c.terms} term${c.terms===1?'':'s'} · ${esc(rankName(c))}${c.left?'':' <i>current</i>'}</div>`).join('')||'<i>none yet</i>'}
${S.edu?`<div>${esc(S.edu)}</div>`:''}
<h4>Finances</h4><div>Cash ${cr(S.cash)} · Ship Shares ${S.shares}${S.pension?` · Pension ${cr(S.pension)}/yr`:''}${S.debt?` · <span class="bad">Debt ${cr(S.debt)}</span>`:''}</div>
${(S.ships||[]).length?`<h4>Ships</h4>${S.ships.map((sh,i)=>`<div class="cgship"><b>${esc(sh.name)}</b>${shipStats(sh).map(x=>`<div>${esc(x)}</div>`).join('')}${sh.quirks.length?`<div class="cgq">Quirks: ${sh.quirks.map(esc).join(' · ')}</div>`:''}<button class="btn sm gh noprint" data-t="q${i}">Roll a quirk</button></div>`).join('')}`:''}
${(S.gear||[]).length?`<h4>Equipment <small>${gearKg().toFixed(1)} / ${carryLimit()} kg</small></h4><div class="cgsk">${S.gear.map(g=>`<span>${esc(g.n)}${g.tl?` (TL${g.tl})`:''}</span>`).join('')}</div>`:''}
${S.items.length?`<h4>Benefits & Gear</h4><div class="cgsk">${S.items.map(i=>`<span>${esc(i)}</span>`).join('')}</div>`:''}
${S.assoc.length?`<h4>Associates</h4><div class="cgsk">${S.assoc.map(a=>`<span class="as-${a[0]}">${a[0]}: ${esc(a[1])}</span>`).join('')}</div>`:''}
${S.notes?`<h4>Notes</h4><div class="note">${esc(S.notes)}</div>`:''}
<div class="cgtools"><button class="btn sm gh" data-t="sk">+ Skill</button><button class="btn sm gh" data-t="ch">± Characteristic</button><button class="btn sm gh" data-t="as">+ Associate</button><button class="btn sm gh" data-t="it">+ Item/Note</button><button class="btn sm gh" data-t="cash">± Cash</button></div>`}
async function sheetTool(t){if(!S)return;if(/^q\d+$/.test(t)){await rollQuirk(+t.slice(1));renderLog();return}
if(t==='sk'){const b=await pick('Skill',ALLSK);const l=await pick(`${b}: set level`,['+1','0','1','2','3']);await addSkill(b,l==='+1'?undefined:+l,'manual')}
if(t==='ch'){const c=await pick('Characteristic',[...CH6,'PSI']);const d=await pick(`${c} change`,['-3','-2','-1','+1','+2','+3']);chg(c,+d,'manual')}
if(t==='as'){const a=await pick('Associate type',ASSOC);await addAssoc(a)}
if(t==='it'){const v=await askText('Item or note','','e.g. Autopistol');if(v){S.items.push(v);L(`Gained: ${esc(v)}`,'fx');renderSheet()}}
if(t==='cash'){const v=await askText('Cash change','','e.g. 5000 or -2000');if(v&&!isNaN(+v)){S.cash+=+v;L(`Cash ${+v>0?'+':''}${cr(+v)}`,'fx');renderSheet()}}}
async function addAssoc(a,who){const c=S.cur?CBY[S.cur.id].name:(S.edu||'youth');const d=who||await askText(`${a}: who are they?`,`${a} from ${c}, age ${S.age}`)||`${a} from ${c}`;S.assoc.push([a,d]);L(`${a}: ${esc(d)}`,'fx');renderSheet()}
function fxButtons(t){const fx=[];const seen=new Set();const add=(k,label,fn)=>{if(seen.has(k))return;seen.add(k);fx.push([label,fn])};
for(const m of t.matchAll(/([A-Z][A-Za-z\-]*(?:[ \-](?:of|all|Trades|Suit|Combat|Weapons|[A-Z][a-z]+))*(?: \([^)]+\))?) ([0-3])(?![0-9])/g)){const[b]=skBase(m[1]);if(b in SPEC||PLAIN.includes(b)||TALENTS.includes(b))add('s'+m[0],`+ ${m[1]} ${m[2]}`,()=>addSkill(m[1],+m[2],'event'))}
for(const m of t.matchAll(/\b(STR|DEX|END|INT|EDU|SOC|PSI) ?([+-]\d)\b/g))add('c'+m[0],`${m[1]} ${m[2]}`,()=>chg(m[1],+m[2],'event'));
for(const m of t.matchAll(/(?:[Rr]educe|[Ll]ose)(?: your)? (?:one )?(STR|DEX|END|INT|EDU|SOC|PSI)(?: or (STR|DEX|END|INT|EDU|SOC|PSI))?(?: by (\d))?/g)){const n=+(m[3]||1);add('r'+m[0],`${m[1]}${m[2]?'/'+m[2]:''} -${n}`,async()=>chg(m[2]?await pick('Which?',[m[1],m[2]]):m[1],-n,'event'))}
for(const m of t.matchAll(/(?:Lose|lose) (\d|one) (STR|DEX|END|INT|EDU|SOC|PSI)/g))add('l'+m[0],`${m[2]} -${m[1]==='one'?1:m[1]}`,()=>chg(m[2],-(m[1]==='one'?1:+m[1]),'event'));
for(const a of ASSOC){const re=new RegExp('\\b'+(a==='Ally'?'(Ally|Allies)':a==='Enemy'?'(Enemy|Enemies)':`(${a}s?)`)+'\\b');if(re.test(t))add('a'+a,`+ ${a}`,()=>addAssoc(a))}
for(const m of t.matchAll(/DM\+(\d) to (?:your )?next advancement/g))add('adv'+m[1],`DM+${m[1]} next advancement`,()=>{S.cur&&(S.cur.advDM=(S.cur.advDM||0)+ +m[1]);L(`DM+${m[1]} to next advancement roll.`,'fx')});
for(const m of t.matchAll(/DM\+(\d) to (?:any )?one Benefit/g))add('ben'+m[1],`DM+${m[1]} one Benefit roll`,()=>{S.benDM=Math.max(S.benDM,+m[1]);L(`DM+${m[1]} to one Benefit roll.`,'fx')});
for(const m of t.matchAll(/DM\+(\d) to your next qualification/g))add('q'+m[1],`DM+${m[1]} next qualification`,()=>{S.qualDM+=+m[1];L(`DM+${m[1]} to next qualification roll.`,'fx')});
if(/extra Benefit roll/.test(t))add('xb','+1 Benefit roll',()=>{if(S.cur){S.cur.xben=(S.cur.xben||0)+1;L('+1 Benefit roll.','fx')}});
if(/[Ll]ose (?:one|a) Benefit roll/.test(t))add('lb','-1 Benefit roll',()=>{if(S.cur){S.cur.xben=(S.cur.xben||0)-1;L('-1 Benefit roll.','fx')}});
if(/lose all (?:the wagered )?Benefit rolls/.test(t))add('la','Lose all Benefit rolls (this career)',()=>{if(S.cur){S.cur.xben=-99;L('All Benefit rolls from this career lost.','fx')}});
if(/Prisoner career/.test(t))add('pr','Prisoner next term',()=>{S.forcePrison=true;S.cur&&(S.cur.leave=true);L('You must take the Prisoner career next term.','bad')});
if(/Drifter career next term/.test(t))add('dr','Drifter next term',()=>{S.forceDrift=true;L('You will be a Drifter next term.','fx')});
if(/(?:leave|ejected from|forced to leave|must leave|ending your career|job is gone|ruining your career)/.test(t)&&S.cur&&!S.cur.leave)add('lv','Leave career after this term',()=>{S.cur.leave=true;L('You will leave this career after this term.','fx')});
if(/may not re-enlist/.test(t))add('nr','Cannot re-enlist',()=>{S.cur.leave=true;L('You may not re-enlist.','fx')});
if(/Parole Threshold/.test(t)&&S.cur&&S.cur.id==='prisoner'){for(const m of t.matchAll(/Parole Threshold (?:by )?([+-]\d)/g))add('pt'+m[1],`Parole ${m[1]}`,()=>{S.cur.parole=Math.min(12,S.cur.parole+ +m[1]);L(`Parole Threshold → ${S.cur.parole}`,'fx')});if(/Parole Threshold by 1D/.test(t))add('pt1d','Parole -1D',async()=>{const r=await cgr(1,'Parole reduction');S.cur.parole-=r.tot;L(`Parole Threshold → ${S.cur.parole}`,'fx')});if(/Re-roll your Parole/.test(t))add('ptr','Re-roll Parole',async()=>{const r=await cgr(1,'Parole Threshold',2);S.cur.parole=r.tot})}
for(const m of t.matchAll(/(?:[Rr]oll|roll either) ([A-Z][A-Za-z\-]*(?: [A-Za-z\-]+?)*?(?: \([^)]*\))?)(?: or ([A-Z][A-Za-z\-]*(?: [A-Za-z\-]+?)*?(?: \([^)]*\))?))? (\d+)\+/g)){const opts=[m[1],m[2]].filter(Boolean).map(x=>x.replace(/^either /,''));add('k'+m[0],`Roll ${opts.join(' or ')} ${m[3]}+`,async()=>{const w=opts.length>1?opts.reduce((a,b)=>checkDM(b)>checkDM(a)?b:a):opts[0];await cgr(2,`${w} check`,checkDM(w),+m[3])})}
if(/Injury table/.test(t))add('inj','Roll on Injury table',()=>injury());
if(/twice on the Injury table/.test(t)){add('inj2l','Injury: roll twice, take lower',()=>injury('low'));add('inj2h','Injury: roll twice, take higher',()=>injury('high'))}
if(/Severely injured/.test(t))add('inj2','Severely injured (Injury 2)',()=>injury(2));
if(/Mishap table/.test(t)&&!/^Disaster/.test(t))add('mis','Roll on Mishap table (stay in career)',()=>mishap(true));
if(/Life Event/.test(t)&&!/^Life Event/.test(t))add('le','Roll Life Event',()=>lifeEvent());
if(/automatically promoted/.test(t))add('ap','Automatic promotion',()=>{S.cur.autoPromo=true;L('You will be automatically promoted.','fx')});
if(/(?:any|one) skill of your choice|any one skill/.test(t))add('anys','+ Any skill',async()=>{const b=await pick('Skill',ALLSK);await addSkill(b,/at level 0/.test(t)?0:undefined,'event')});
if(/increase any skill by one level|increase Science by one level|one level in any skill/.test(t))add('inc','+1 level to a skill',async()=>{const b=/Science/.test(t)&&!/any skill/.test(t)?'Science':await pick('Skill',ALLSK);await addSkill(b,undefined,'event')});
if(/test your Psionic Strength|test your PSI|test PSI/.test(t))add('psi','Psion career allowed',()=>{S.psiOK=true;L('You may test PSI and enter the Psion career.','fx')});
return fx}
let cgDepth=0;
function textHTML(title,t,fx){return `<h3>${title}</h3><p class="cgtxt">${esc(t)}</p>${fx.length?'<div class="note">Apply effects (click each that applies; use the sheet tools for anything else):</div>':''}<div class="cgbtns cgfx">${fx.map((f,i)=>`<button class="btn sm gh" data-f="${i}">${esc(f[0])}</button>`).join('')}</div><div class="cgbtns"><button class="btn" data-a="go">Continue</button></div>`}
async function resolveText(title,t){const fx=fxButtons(t);const nested=cgDepth>0;let p;
if(nested){p=document.getElementById('cgm2');p.innerHTML=`<div class="cgm-box">${textHTML(title,t,fx)}</div>`;p.classList.add('open')}else{p=document.getElementById('cgstep');p.innerHTML=textHTML(title,t,fx)}
return new Promise(res=>{p.onclick=async e=>{const f=e.target.closest('[data-f]');if(f){f.disabled=true;f.classList.add('used');cgDepth++;try{await fx[+f.dataset.f][1]()}finally{cgDepth--}renderSheet();return}if(e.target.closest('[data-a="go"]')){p.onclick=null;if(nested){p.classList.remove('open');p.innerHTML=''}res()}}})}
async function injury(mode){let n;if(typeof mode==='number')n=mode;else if(mode){const a=(await cgr(1,'Injury (first)',0,null,v=>INJURY[v-1])).tot,b=(await cgr(1,'Injury (second)',0,null,v=>INJURY[v-1])).tot;n=mode==='low'?Math.min(a,b):Math.max(a,b)}else n=(await cgr(1,'Injury',0,null,v=>INJURY[v-1])).tot;
const txt=INJURY[n-1];L(`Injury ${n}: ${esc(txt)}`,'bad');const red=[];
const hit=async(c,amt)=>{const before=S.ch[c];chg(c,-amt,'injury');red.push([c,before-S.ch[c]])};
if(n===1){const c=await pick('Nearly killed: characteristic to lose 1D',PHYS);await hit(c,(await cgr(1,'Damage')).tot);for(const o of PHYS.filter(x=>x!==c))await hit(o,2)}
if(n===2){const c=await pick('Severely injured: characteristic to lose 1D',PHYS);await hit(c,(await cgr(1,'Damage')).tot)}
if(n===3)await hit(await pick('Missing eye or limb',['STR','DEX']),2);
if(n===4)await hit(await pick('Scarred: lose 2 from',PHYS),2);
if(n===5)await hit(await pick('Injured: lose 1 from',PHYS),1);
for(const r of red)if(r[1]>0)S.injuries.push({c:r[0],n:r[1],career:S.cur?S.cur.id:null});checkCrisis()}
function checkCrisis(){for(const c of CH6)if(S.ch[c]<=0){const n=cgd6();S.debt+=n*10000;S.ch[c]=1;S.crisis=true;L(`Crisis! ${c} fell to 0. Emergency medical care costs ${cr(n*10000)} (added to debt); ${c} restored to 1. You now automatically fail qualification rolls.`,'bad')}renderSheet()}
async function lifeEvent(){const r=await cgr(2,'Life Event',0,null,v=>LIFE_EVENTS[v-2]);const t=LIFE_EVENTS[r.tot-2];if(r.tot===12){const u=await cgr(1,'Unusual Event',0,null,v=>UNUSUAL[v-1]);await resolveText('Unusual Event',UNUSUAL[u.tot-1]);return}await resolveText('Life Event',t)}
async function mishap(stay){const cd=CBY[S.cur.id];const r=await cgr(1,`${cd.name} Mishap`,0,null,v=>cd.mishap[v-1]);const t=cd.mishap[r.tot-1];L(`Mishap: ${esc(t)}`,'bad');
if(!stay&&!(cd.mStay||[]).includes(r.tot)&&cd.id!=='prisoner'){S.cur.leave=true;S.cur.lostBen=true}
if(r.tot===1&&/Severely injured/.test(t)){const c=await ask(`<h3>Mishap</h3><p class="cgtxt">${esc(t)}</p>`,[['2','Take Injury result 2'],['low','Roll twice, take lower']]);await injury(c==='2'?2:'low');return}
await resolveText('Mishap',t)}
async function cgRoll(c,label,dm=0,tg=null,res=null){return cgr(2,label,dm,tg,res)}
function nextRankTxt(c){const cd=CBY[c.id];if(c.officer){if(c.orank>=6)return'Already at the top rank';const o=cd.oranks[c.orank+1];return`Promoted to ${o[0]||'officer rank '+(c.orank+1)}${o[1]?' · bonus: '+o[1]:''}`}if(c.rank>=6)return'Already at the top rank';const r=(cd.ranks[c.assign]||cd.ranks.all)[c.rank+1];return`Promoted to rank ${c.rank+1}${r[0]?' ('+r[0]+')':''}${r[1]?' · bonus: '+r[1]:''}`}
async function rollChars(){const m=await ask(`<h3>1 · Characteristics</h3><p>Roll 2D for each characteristic.</p>`,[['order','Roll in order (STR to SOC)'],['assign','Roll six and assign'],['manual','Enter manually',1]]);
if(m==='manual'){const p=document.getElementById('cgstep');await new Promise(res=>{p.innerHTML=`<h3>Enter characteristics</h3><div class="cgassign">${CH6.map(c=>`<label>${c} <input type="number" min="1" max="15" value="7" data-c="${c}" style="width:60px"></label>`).join('')}</div><div class="cgbtns"><button class="btn" id="cgmn">Confirm</button></div>`;document.getElementById('cgmn').onclick=()=>{p.querySelectorAll('input[data-c]').forEach(i=>S.ch[i.dataset.c]=Math.max(1,Math.min(15,+i.value||7)));res()}});renderSheet();return}
const vals=[];if(cgUse3D()){const ds=CH6.map(()=>[cgd6(),cgd6()]);await new Promise(res=>roll3D({onClose:res,waves:CH6.map((c,i)=>({label:m==='order'?c:`Roll ${i+1}`,dice:ds[i].map(v=>({v}))})),sum:`<b>${ds.map(d=>d[0]+d[1]).join(' · ')}</b><small>Characteristics</small>`,good:true,hud:`<div class="r3-for">Rolling for</div><div class="r3-what">Characteristics</div><div class="r3-need">2D for each of ${m==='order'?CH6.join(', '):'six scores'}</div>`}));ds.forEach((d,i)=>{vals.push(d[0]+d[1]);L(`${m==='order'?CH6[i]:'Roll '+(i+1)} [${d.join(', ')}] = <b>${d[0]+d[1]}</b>`)})}
else for(let i=0;i<6;i++)vals.push((await cgr(2,m==='order'?CH6[i]:`Roll ${i+1}`)).tot);
if(m==='order'){CH6.forEach((c,i)=>S.ch[c]=vals[i]);renderSheet();return}
const p=document.getElementById('cgstep');await new Promise(res=>{p.innerHTML=`<h3>Assign your rolls</h3><p>Rolled: <b>${vals.join(', ')}</b></p><div class="cgassign">${CH6.map((c,i)=>`<label>${c} <select data-c="${c}">${vals.map((v,j)=>`<option value="${j}"${j===i?' selected':''}>${v}</option>`).join('')}</select></label>`).join('')}</div><div class="cgbtns"><button class="btn" id="cgas">Confirm</button></div><p class="note" id="cgaserr"></p>`;
document.getElementById('cgas').onclick=()=>{const sel=[...p.querySelectorAll('select')].map(s=>+s.value);if(new Set(sel).size!==6){document.getElementById('cgaserr').textContent='Use each roll once.';return}p.querySelectorAll('select').forEach(s=>S.ch[s.dataset.c]=vals[+s.value]);res()}});renderSheet()}
async function background(){const n=Math.max(0,cdm(S.ch.EDU)+3);const p=document.getElementById('cgstep');
await new Promise(res=>{p.innerHTML=`<h3>2 · Background skills</h3><p>Pick ${n} skill${n===1?'':'s'} at level 0 (EDU DM + 3).</p><div class="cgchk">${BG_SKILLS.map(s=>`<label><input type="checkbox" value="${s}"> ${s}</label>`).join('')}</div><label>Homeworld <input id="cghw" placeholder="optional" value="${esc(S.home)}"></label><div class="cgbtns"><button class="btn" id="cgbg">Confirm</button></div><p class="note" id="cgbgerr"></p>`;
document.getElementById('cgbg').onclick=()=>{const ch=[...p.querySelectorAll('input[type=checkbox]:checked')].map(x=>x.value);if(ch.length!==n){document.getElementById('cgbgerr').textContent=`Choose exactly ${n}.`;return}ch.forEach(s=>{if(!(s in S.sk))S.sk[s]=0});S.home=document.getElementById('cghw').value;L(`Background skills: ${ch.join(', ')||'none'} (all 0)`,'fx');res()}});renderSheet()}
async function education(){const t=S.terms+1;const a=await ask(`<h3>Pre-career education (term ${t})</h3><p>University: EDU 6+ (DM-${t-1} for later terms, DM+1 if SOC 9+). Military Academy: Army END 7+, Marines END 8+, Navy INT 8+ (DM-${(t-1)*2} for later terms). One attempt per term; on failure you go straight to a career.</p>`,[['uni','University'],['army','Army Academy'],['marine','Marine Academy'],['navy','Naval Academy'],['skip','Skip to a career',1]]);
if(a==='skip')return false;
if(a==='uni'){const r=await cgRoll('EDU','University entry',cdm(S.ch.EDU)-(t-1)+(S.ch.SOC>=9?1:0),6,(v,ok)=>ok?'Accepted into university':'Not accepted, on to a career');if(!r.ok){L('Not accepted. On to a career.');return false}
S.terms++;S.age+=4;S.edu='University';const l0=await pick('University: choose a skill at level 0',UNI_SKILLS);await addSkill(l0,0,'university');const l1=await pick('University: choose a skill at level 1',UNI_SKILLS.filter(x=>x!==l0));await addSkill(l1,1,'university');chg('EDU',1,'university');
await eduEvent();if(S.eduFail){S.eduFail=false;S.edu='University (did not graduate)';return true}
const g=await cgRoll('INT','Graduation',cdm(S.ch.INT),6,(v,ok)=>ok?(v>=10?'Graduated with honours':'Graduated'):'Failed to graduate');if(g.ok){const hon=g.tot>=10;S.edu=hon?'University graduate (honours)':'University graduate';await addSkill(l0,undefined,'graduation');await addSkill(l1,undefined,'graduation');chg('EDU',1,'graduation');UNI_CAREERS.forEach(c=>S.gradDM[c]=hon?2:1);S.commDM=hon?2:0;S.uniComm=true;L(`Graduated${hon?' with honours':''}! DM+${hon?2:1} to qualify for ${UNI_CAREERS.map(c=>CBY[c].name).join(', ')}; may roll for a commission before a first military term.`,'ok')}else{S.edu='University (did not graduate)';L('Did not graduate.','bad')}return true}
const cd=CBY[a];const[ch,tg]=ACADEMY[a];const r=await cgRoll(ch,`${cd.name} Academy entry`,cdm(S.ch[ch])-(t-1)*2,tg,(v,ok)=>ok?`Accepted into the ${cd.name} academy`:'Not accepted, on to a career');if(!r.ok){L('Not accepted. On to a career.');return false}
S.terms++;S.age+=4;S.edu=`${cd.name} Academy`;for(const s of cd.ss)await gain(s,'academy',1);
await eduEvent();if(S.eduFail){S.eduFail=false;S.edu+=' (did not graduate)';return true}
const g=await cgRoll('INT','Graduation',cdm(S.ch.INT)+(S.ch.END>=8?1:0)+(S.ch.SOC>=8?1:0),7,(v,ok)=>ok?(v>=11?'Graduated with honours':'Graduated'):'Failed to graduate');
if(g.ok){const hon=g.tot>=11;S.edu=`${cd.name} Academy graduate${hon?' (honours)':''}`;S.academy={id:a,grad:true,hon};chg('EDU',1,'graduation');if(hon)chg('SOC',1,'honours');L(`Graduated${hon?' with honours':''}! Automatic entry to the ${cd.name}${hon?' with an automatic commission':', commission roll at DM+2'}; pick three Service Skills to raise to 1 if you join.`,'ok')}
else{S.academy={id:a,grad:false,auto:g.raw>2};L(g.raw>2?`Did not graduate, but you may still enter the ${cd.name} automatically (no first-term commission).`:'Did not graduate.','bad')}return true}
async function eduEvent(){const r=await cgr(2,'Pre-career event',0,null,v=>PRECAREER_EVENTS[v-2]);const t=PRECAREER_EVENTS[r.tot-2];if(r.tot===7){await lifeEvent();return}if(r.tot===3)S.eduFail=true;
if(r.tot===4){const s=await cgRoll('SOC','SOC check',cdm(S.ch.SOC),8,(v,ok,raw)=>raw===2?'Expelled: prisoner career next term':ok?'Gain a Rival':'Gain an Enemy');if(s.raw===2){S.eduFail=true;S.forcePrison=true;L('Expelled. Prisoner career next term.','bad')}else await addAssoc(s.ok?'Rival':'Enemy');return}
if(r.tot===11){const c=await ask(`<h3>Pre-career event</h3><p class="cgtxt">${esc(t)}</p>`,[['soc','Roll SOC 9+ to dodge'],['draft','Accept the draft'],['drift','Flee (Drifter)']]);
if(c==='soc'){const s=await cgRoll('SOC','Dodge the draft',cdm(S.ch.SOC),9,(v,ok)=>ok?'You dodge the draft':'You must go: Drifter or the Draft');if(s.ok)return}S.eduFail=true;if(c==='drift'){S.forceDrift=true;return}const d=(await cgr(1,'Draft',0,null,v=>v<=3?'Army':v<=5?'Marines':'Navy')).tot;S.forceDraft=d<=3?'army':d<=5?'marine':'navy';S.draftUsed=true;L(`Drafted into the ${CBY[S.forceDraft].name}.`,'fx');return}
await resolveText('Pre-career event',t)}
function prevCareers(){return new Set(S.careers.map(c=>c.id)).size}
async function chooseCareer(){
if(S.forcePrison){S.forcePrison=false;return startCareer('prisoner',await pickAssign('prisoner'),true)}
if(S.forceDrift){S.forceDrift=false;return startCareer('drifter',await pickAssign('drifter'),true)}
if(S.forceDraft){const id=S.forceDraft;S.forceDraft=null;return startCareer(id,await pickAssign(id),true)}
if(S.academy&&(S.academy.grad||S.academy.auto)&&!S.careers.length){const a=S.academy;const c=await ask(`<h3>Choose a career</h3><p>Your academy offers automatic entry to the ${CBY[a.id].name}.</p>`,[['yes',`Join the ${CBY[a.id].name}`],['no','Choose another career',1]]);if(c==='yes'){const as=await pickAssign(a.id);await startCareer(a.id,as,true);if(a.grad){const ss=CBY[a.id].ss.slice();for(let i=0;i<3;i++){const s=await pick(`Academy graduate: Service Skill ${i+1} of 3 to level 1`,ss);ss.splice(ss.indexOf(s),1);await gain(s.replace(/ or .*/,''),'academy');}}S.academyEntry=true;return}}
const list=CAREERS.filter(c=>!c.forced&&(c.id!=='psion'||S.psiOK));
const p=document.getElementById('cgstep');
const id=await new Promise(res=>{p.innerHTML=`<h3>Term ${S.terms+1}: choose a career</h3><div class="cggrid">${list.map(c=>{const q=c.qual?`${c.qual[0].replace('|',' or ')} ${c.qual[1]}+`:'automatic';const blocked=S.lastLeft===c.id&&c.id!=='drifter';return`<button class="cgcar${blocked?' dis':''}" data-c="${c.id}" ${blocked?'disabled':''}><b>${c.name}</b><small>Qualify: ${q}${c.autoQual?` (auto at ${c.autoQual[0]} ${c.autoQual[1]}+)`:''}</small><span>${esc(c.desc)}</span></button>`}).join('')}</div>${S.lastLeft?`<p class="note">You cannot return to ${CBY[S.lastLeft].name} straight away.</p>`:''}`;
p.onclick=e=>{const b=e.target.closest('[data-c]');if(b&&!b.disabled){p.onclick=null;res(b.dataset.c)}}});
const cd=CBY[id];const as=await pickAssign(id);
if(!cd.qual||(cd.autoQual&&S.ch[cd.autoQual[0]]>=cd.autoQual[1]))return startCareer(id,as);
let ch=cd.qual[0];if(ch.includes('|')){const o=ch.split('|');ch=o.reduce((a,b)=>charDMof(b)>charDMof(a)?b:a)}
if(id==='psion'&&S.psi===null){const pr=await cgr(2,'Psionic Strength',-S.terms);S.psi=Math.max(0,pr.tot);L(`PSI ${S.psi}`,'fx');renderSheet()}
let dm=charDMof(ch)-prevCareers()+S.qualDM+(S.gradDM[id]||0);if(cd.ageDM&&S.age>=cd.ageDM[0])dm+=cd.ageDM[1];
const r=S.crisis?{ok:false}:await cgRoll(ch,`${cd.name} qualification`,dm,cd.qual[1],(v,ok)=>ok?`Accepted into the ${cd.name}`:'Not accepted: Drifter or the Draft');S.qualDM=0;
if(r.ok)return startCareer(id,as);
L(S.crisis?'Automatic failure (ageing crisis).':`Rejected by the ${cd.name}.`,'bad');
const c=await ask(`<h3>Rejected</h3><p>Submit to the draft${S.draftUsed?' (already used)':''} or become a Drifter this term.</p>`,S.draftUsed?[['drift','Become a Drifter']]:[['draft','Submit to the draft'],['drift','Become a Drifter']]);
if(c==='drift')return startCareer('drifter',await pickAssign('drifter'),true);
S.draftUsed=true;const d=(await cgr(1,'Draft',0,null,v=>CBY[DRAFT[v-1]].name)).tot;const did=DRAFT[d-1];L(`Drafted: ${CBY[did].name}`,'fx');return startCareer(did,DRAFT_ASSIGN[did]||await pickAssign(did),true)}
async function pickAssign(id){const cd=CBY[id];const p=document.getElementById('cgstep');return new Promise(res=>{p.innerHTML=`<h3>${cd.name}: choose an assignment</h3><div class="cggrid">${cd.assign.map(a=>`<button class="cgcar" data-s="${a.id}"><b>${a.n}</b><small>Survival ${a.surv[0]} ${a.surv[1]}+ · Advancement ${a.adv[0]} ${a.adv[1]}+</small><span>${esc(a.d)}</span></button>`).join('')}</div>`;p.onclick=e=>{const b=e.target.closest('[data-s]');if(b){p.onclick=null;res(b.dataset.s)}}})}
async function startCareer(id,as,auto){const cd=CBY[id];let c=S.careers.find(x=>x.id===id&&!x.left);
if(!c){c={id,assign:as,terms:0,rank:0,orank:0,officer:false,xben:0,lostBen:false,benLost:0,left:false,parole:0,firstTerm:true};S.careers.push(c)}
S.cur=c;L(`<b>Joined the ${cd.name} (${cd.assign.find(a=>a.id===as).n})${auto?'':''}.</b>`,'hd');
if(id==='prisoner'){const r=await cgr(1,'Parole Threshold',2);c.parole=r.tot}
const r0=(cd.ranks[as]||cd.ranks.all)[0];if(r0&&r0[1])await gain(r0[1],'rank 0');
if(cd.oranks&&S.academy&&S.academy.id===id&&S.academy.hon&&S.careers.length===1){c.officer=true;c.orank=1;L('Commissioned on entry (academy honours).','ok');if(cd.oranks[1][1])await gain(cd.oranks[1][1],'commission')}}
function tables(){const c=S.cur,cd=CBY[c.id];const t=[['pd','Personal Development',cd.pd],['ss','Service Skills',cd.ss],['at',cd.assign.find(a=>a.id===c.assign).n,cd.at[c.assign]]];if(cd.ae&&S.ch.EDU>=(cd.aeMin||8))t.push(['ae',`Advanced Education`,cd.ae]);if(c.officer&&cd.off)t.push(['off','Officer',cd.off]);return t}
async function skillRoll(why){const t=tables();const p=document.getElementById('cgstep');
const k=await new Promise(res=>{p.innerHTML=`<h3>${why}: choose a skill table</h3><div class="cgtables">${t.map(x=>`<button class="cgtab" data-k="${x[0]}"><b>${x[1]}</b><ol>${x[2].map(s=>`<li>${esc(s)}</li>`).join('')}</ol></button>`).join('')}</div>`;p.onclick=e=>{const b=e.target.closest('[data-k]');if(b){p.onclick=null;res(b.dataset.k)}}});
const tb=t.find(x=>x[0]===k);const r=await cgr(1,`${tb[1]} table`,0,null,v=>tb[2][v-1]);await gain(tb[2][r.tot-1],tb[1])}
async function basicTraining(){const c=S.cur,cd=CBY[c.id];const first=S.careers.length===1&&!S.basicDone;const src=(cd.basicFromAssign||c.id==='psion')?cd.at[c.assign]:cd.ss;
if(first){L('Basic training: all skills on the table at level 0.','fx');for(const s of src)await gain(s.replace(/^(STR|DEX|END|INT|EDU|SOC|PSI) ?\+\d$/,''),'basic training',1);S.basicDone=true}
else{const s=await pick('Basic training: choose one skill at level 0',src);await gain(s,'basic training',1)}}
async function term(){const c=S.cur,cd=CBY[c.id],as=cd.assign.find(a=>a.id===c.assign);const tn=c.terms+1;
L(`<b>Term ${S.terms+1} · ${cd.name} term ${tn} · age ${S.age}</b>`,'hd');
if(c.firstTerm){c.firstTerm=false;await basicTraining();if(cd.oranks&&!c.officer&&(S.uniComm||S.academyEntry)&&S.careers.length===1){const hon=S.academy&&S.academy.hon;if(!hon){const g=await ask(`<h3>Graduate commission</h3><p>Roll for a commission before your first term (${cd.comm[0]} ${cd.comm[1]}+, DM+${S.academyEntry?2:S.commDM}).</p>`,[['y','Roll for commission'],['n','Skip',1]]);if(g==='y'){const r=await cgRoll(cd.comm[0],'Commission',charDMof(cd.comm[0])+(S.academyEntry?2:S.commDM),cd.comm[1],(v,ok)=>ok?`Commissioned as ${cd.oranks[1][0]||'an officer'}`:'No commission. You start in the ranks');if(r.ok){c.officer=true;c.orank=1;L('Commissioned as an officer!','ok');if(cd.oranks[1][1])await gain(cd.oranks[1][1],'commission')}}}S.uniComm=false;S.academyEntry=false}}
else await skillRoll('Skill training');
const sdm=charDMof(as.surv[0])+(c.survDM||0);const sv=await cgRoll(as.surv[0],'Survival',sdm,as.surv[1],(v,ok)=>ok?'You survive the term. Next: event roll':'Mishap! Next: mishap roll, then you leave this career');
if(!sv.ok){await mishap(false)}else{const er=await cgr(2,`${cd.name} Event`,0,null,v=>cd.events[v-2]);const t=cd.events[er.tot-2];
if(er.tot===2){L(`Event: ${esc(t)}`);await mishap(true)}else if(/^Life Event/.test(t))await lifeEvent();else await resolveText(`${cd.name} event`,t)}
c.terms++;S.terms++;S.age+=4;
if(sv.ok||cd.id==='prisoner')await advancement();
if(cd.id==='prisoner'&&!c.leave&&c.released){c.leave=true}
await ageing()}
async function advancement(){const c=S.cur,cd=CBY[c.id],as=cd.assign.find(a=>a.id===c.assign);
if(c.autoPromo){c.autoPromo=false;L('Automatic promotion!','ok');return promote()}
if(cd.oranks&&!c.officer&&(c.terms===1||S.ch.SOC>=9)){const g=await ask(`<h3>Commission</h3><p>Try for a commission? ${cd.comm[0]} ${cd.comm[1]}+${c.terms>1?`, DM-${c.terms-1}`:''}. If you succeed you skip advancement this term.</p>`,[['y','Roll for commission'],['n','Roll for advancement instead',1]]);
if(g==='y'){const r=await cgRoll(cd.comm[0],'Commission',charDMof(cd.comm[0])-(c.terms-1)+(c.advDM||0),cd.comm[1],(v,ok)=>ok?`Commissioned as ${cd.oranks[1][0]||'an officer'}${cd.oranks[1][1]?' · bonus: '+cd.oranks[1][1]:''}`:'No commission. Next: advancement roll');if(r.ok){c.advDM=0;c.officer=true;c.orank=1;L('Commissioned as an officer!','ok');if(cd.oranks[1][1])await gain(cd.oranks[1][1],'commission');return}}}
const r=await cgRoll(as.adv[0],cd.id==='prisoner'?'Advancement / parole':'Advancement',charDMof(as.adv[0])+(c.advDM||0),as.adv[1],(v,ok,raw)=>{const o=[ok?nextRankTxt(c)+'. Then roll on a skill table':'No promotion this term'];if(cd.id==='prisoner'){if(v>c.parole)o.push(`Beats Parole Threshold ${c.parole}: released`)}else if(raw===12)o.push('Natural 12: you must stay in this career');else if(v<=c.terms)o.push(`${v} is not above terms served (${c.terms}): you must leave this career`);return o.join('. ')});c.advDM=0;
if(cd.id==='prisoner'&&r.tot>c.parole){c.released=true;L(`Roll beats Parole Threshold ${c.parole}: released!`,'ok')}
if(r.ok)await promote();
if(cd.id!=='prisoner'){if(r.raw===12){c.mustStay=true;L('Natural 12: you must continue in this career.','fx')}else if(r.tot<=c.terms){c.leave=true;L(`Advancement roll ${r.tot} ≤ terms served (${c.terms}): you must leave this career.`,'bad')}}}
async function promote(){const c=S.cur,cd=CBY[c.id];if(c.officer){if(c.orank<6){c.orank++;const o=cd.oranks[c.orank];L(`Promoted to ${o[0]||'officer rank '+c.orank}.`,'ok');if(o[1])await gain(o[1],'rank bonus')}}else if(c.rank<6){c.rank++;const r=(cd.ranks[c.assign]||cd.ranks.all)[c.rank];L(`Promoted to rank ${c.rank}${r[0]?' ('+r[0]+')':''}.`,'ok');if(r[1])await gain(r[1],'rank bonus')}await skillRoll('Promotion')}
async function ageing(){if(S.terms<4)return;const r=await cgr(2,'Ageing',-S.terms,null,v=>AGEING[String(Math.max(-6,Math.min(1,v)))]);const k=String(Math.max(-6,Math.min(1,r.tot)));const[ph,me]=AGEING_FX[k];L(`Ageing: ${AGEING[k]}`,ph.length?'bad':'ok');
const used=[];for(const n of ph.sort((a,b)=>b-a)){const c=await pick(`Ageing: reduce a physical characteristic by ${n}`,PHYS.filter(x=>!used.includes(x)));used.push(c);chg(c,-n,'ageing')}
for(const n of me){const c=await pick(`Ageing: reduce a mental characteristic by ${n}`,MENT);chg(c,-n,'ageing')}checkCrisis()}
async function musterOut(){const c=S.cur,cd=CBY[c.id];c.left=true;S.lastLeft=c.id;S.cur=null;
const hr=c.officer?c.orank:c.rank;const bonus=hr>=5?3:hr>=3?2:hr>=1?1:0;let n=Math.max(0,c.terms-(c.lostBen?1:0)+bonus+(c.xben||0));if(c.xben<=-99)n=0;
L(`<b>Mustering out of the ${cd.name}: ${n} Benefit roll${n===1?'':'s'}${bonus?` (incl. ${bonus} for rank)`:''}.</b>`,'hd');S.cur=c;
const seen={};for(let i=0;i<n;i++){const canCash=S.cashRolls<3;const col=await ask(`<h3>Benefit roll ${i+1} of ${n}</h3><p>Cash rolls used: ${S.cashRolls}/3.${hr>=5?' DM+1 for high rank.':''}${S.benDM?` You may apply your DM+${S.benDM} to one roll.`:''}</p><div class="cg2col"><div><b>Cash</b><ol>${cd.cash.map(v=>`<li>${v?cr(v):'None'}</li>`).join('')}</ol></div><div><b>Benefits</b><ol>${cd.ben.map(v=>`<li>${esc(v)}</li>`).join('')}</ol></div></div>`,
[...(canCash?[['cash','Roll Cash'+(S.benDM?'':'')],...(S.benDM?[['cashdm',`Cash with DM+${S.benDM}`]]:[])]:[]),['ben','Roll Benefits'],...(S.benDM?[['bendm',`Benefits with DM+${S.benDM}`]]:[])]);
let dm=hr>=5?1:0;if(col.endsWith('dm')){dm+=S.benDM;S.benDM=0}
if(col.startsWith('cash')){S.cashRolls++;if(skLvl('Gambler')!==null)dm++;const r=await cgr(1,'Cash',dm,null,v=>cr(cd.cash[Math.min(7,v)-1]));const v=cd.cash[Math.min(7,r.tot)-1];S.cash+=v;L(`+${cr(v)}`,'ok')}
else{for(let k=0;k<20;k++){const r=await cgr(1,'Benefit',dm,null,v=>cd.ben[Math.min(7,v)-1]);const b=cd.ben[Math.min(7,r.tot)-1];seen[b]=(seen[b]||0)+1;if(await benefit(b,seen[b]>1)!=='reroll')break}}renderSheet()}
if(c.terms>=5&&!NO_PENSION.includes(c.id)){const p=c.terms>=9?16000+2000*(c.terms-8):PENSION[c.terms];S.pension+=p;L(`Pension: ${cr(p)} per year.`,'ok')}
await medical(c);S.cur=null;renderSheet()}
async function benefit(b,again){let m=b.match(/^(STR|DEX|END|INT|EDU|SOC|PSI) ?\+(\d)$/);if(m)return chg(m[1],+m[2],'benefit');
if(/ or /.test(b)&&!/^Weapon|^Armour/.test(b)){const o=b.split(/,? or |, /);const pk=await pick('Choose benefit',o);return benefit(pk,again)}
if(/ and /.test(b)){for(const x of b.split(/, | and /))await gain(x,'benefit');return}
m=b.match(/^(\d+|1D|2D|Two)? ?Ship Shares?$/);if(m){let n=1;if(m[1]==='1D')n=(await cgr(1,'Ship Shares')).tot;else if(m[1]==='2D')n=(await cgr(2,'Ship Shares')).tot;else if(m[1]==='Two')n=2;else if(m[1])n=+m[1];S.shares+=n;L(`+${n} Ship Share${n>1?'s':''}`,'ok');return}
if(b==='Contact'||b==='Ally')return addAssoc(b);
if(b==='TAS Membership'&&S.items.includes('TAS Membership')){S.shares+=2;L('Already a TAS member: +2 Ship Shares instead.','ok');return}
if(['Deception','Persuade','Stealth','Melee','Recon','Streetwise'].includes(b))return addSkill(b,undefined,'benefit');
if(SHIPS[b])return shipBenefit(b);
const d=OTHER_BENEFITS[b]||OTHER_BENEFITS[b.replace(/s$/,'')]||(b==='Gun'?OTHER_BENEFITS.Gun:'');
S.items.push(b+(again?' (again)':''));L(`Benefit: <b>${esc(b)}</b>${d?` <span class="note">${esc(d)}</span>`:''}`,'ok')}
async function shipBenefit(b){S.ships=S.ships||[];const ex=S.ships.find(x=>x.base===b),sd=SHIPS[b];
if(b==='Scout Ship'&&ex){L('Scout ship already received: re-roll this Benefit.','fx');return 'reroll'}
if(b==="Ship's Boat"&&ex){const c=await pick("Ship's boat again",['Pilot (small craft)','Ship Share']);if(c==='Ship Share'){S.shares++;L('+1 Ship Share','ok')}else await addSkill('Pilot (small craft)',undefined,'benefit');return}
if(sd.mort&&ex){ex.paid=Math.min(100,ex.paid+25);L(ex.paid>=100?`${esc(ex.name)}: mortgage paid off. The ship is all yours!`:`${esc(ex.name)}: another 25% of the mortgage paid (${ex.paid}% paid).`,'ok');renderSheet();return}
let name=b;if(sd.alt)name=await pick(`${b} benefit: choose your ship`,[b,sd.alt]);
const sh={base:b,name,paid:sd.mort?25:100,quirks:[]};S.ships.push(sh);
L(`Benefit: <b>${esc(name)}</b> (${esc(SHIPS[name].t)})${sd.mort?', 25% of the mortgage paid':b==='Scout Ship'?', on loan from the Scout Service':''}.`,'ok');renderSheet();
if(sd.mort){const n=(await cgr(1,`${name} quirks`,0,null,v=>`Roll ${v} time${v>1?'s':''} on the Spacecraft Quirks table`)).tot;for(let i=0;i<n;i++)await rollQuirk(S.ships.length-1)}}
async function rollQuirk(i){const sh=S.ships[i];if(!sh)return;const col=SHIPS[sh.name].q;const r=await cgr(2,`${sh.name} quirk (${QUIRK_COLS[col]})`,0,null,v=>QUIRKS[v-2][col]);const q=QUIRKS[r.tot-2][col];sh.quirks.push(q);L(`Quirk: ${esc(q)}`,'fx');renderSheet()}
function shipStats(sh){const d=SHIPS[sh.name];return[`${d.t}, ${d.tons}, Hull ${d.hull}, Armour ${d.armour}`,`Thrust ${d.thrust}${d.jump?`, Jump-${d.jump}`:''}, Power ${d.power}, Fuel ${d.fuel} tons, ${d.comp}, ${d.sens} sensors`,`Weapons: ${d.weap}`,`Systems: ${d.sys}`,[d.rooms,d.cargo?'Cargo '+d.cargo:''].filter(Boolean).join(' · '),`Crew: ${d.crew}`,sh.base==='Scout Ship'?'Owned by the Scout Service; may be recalled for missions':d.mort?`Mortgage ${sh.paid}% paid${sh.paid<100?` · price MCr${d.cost} · maintenance Cr${d.maint}/month`:` · maintenance Cr${d.maint}/month`}`:`Owned outright · maintenance Cr${d.maint}/month`].filter(Boolean)}
async function medical(c){const inj=S.injuries.filter(x=>x.career===c.id&&!x.done);const pts=inj.reduce((a,x)=>a+x.n,0);if(!pts)return;
const g=await ask(`<h3>Medical care</h3><p>You lost ${pts} characteristic point${pts>1?'s':''} to injuries in the ${CBY[c.id].name}. Restoring costs Cr5000 per point; roll 2D + rank to see how much your employer pays.</p>`,[['y','Get medical care'],['n','Live with it',1]]);
inj.forEach(x=>x.done=true);if(g==='n')return;const grp=Object.values(MED_BILLS).find(x=>x.c.includes(c.id))||MED_BILLS.fringe;const r=await cgr(2,'Medical bills',c.officer?c.orank:c.rank);const pct=r.tot>=12?grp.r[2]:r.tot>=8?grp.r[1]:r.tot>=4?grp.r[0]:0;
const cost=pts*5000*(100-pct)/100;inj.forEach(x=>{S.ch[x.c]=Math.min(15,S.ch[x.c]+x.n)});L(`Employer covers ${pct}%. Characteristics restored; you owe ${cr(cost)}.`,cost?'fx':'ok');
if(cost){const pay=Math.min(S.cash,cost);S.cash-=pay;S.debt+=cost-pay;if(pay)L(`Paid ${cr(pay)} from cash.`);if(cost-pay)L(`Medical debt: ${cr(cost-pay)}.`,'bad')}renderSheet()}
const CHANGE_ASSIGN=['army','marine','navy','noble','rogue','scholar','scout'];
async function continueStep(){const c=S.cur,cd=CBY[c.id];
if(c.id==='prisoner'&&!c.released){L('You remain imprisoned.','fx');return 'stay'}
const forced=c.leave&&!c.mustStay,must=c.mustStay;c.mustStay=false;
const opts=[];if(!forced)opts.push(['stay',`Another term in the ${cd.name}`]);if(!must){opts.push(['new','Leave and try a new career']);opts.push(['finish','Muster out and start adventuring'])}
if(!forced&&CHANGE_ASSIGN.includes(c.id))opts.push(['assign','Try to change assignment',1]);
const a=await ask(`<h3>End of term ${S.terms} · age ${S.age}</h3><p>${forced?'You must leave this career.':must?'You must continue in this career.':'What next?'}</p>`,opts);
if(a==='assign'){const as=await pickAssign(c.id);const r=cd.qual?await cgRoll(cd.qual[0].split('|')[0],'Change assignment',charDMof(cd.qual[0].split('|')[0]),cd.qual[1],(v,ok)=>ok?'Transfer approved':'Transfer denied'):{ok:true};if(r.ok){c.assign=as;L(`Now assigned to ${cd.assign.find(x=>x.id===as).n} (rank kept).`,'ok')}else L('Transfer denied; you stay in your assignment.');return 'stay'}
c.leave=false;return a}
async function packageStep(){const a=await ask(`<h3>Skill package</h3><p>Groups pick one package and share its skills out. Playing solo, take two skills from one package at level 1 (or skip).</p>`,[...SKILL_PACKAGES.map(p=>[p[0],p[0]]),['skip','Skip',1]]);if(a==='skip')return;
const pk=SKILL_PACKAGES.find(p=>p[0]===a);const opts=[...new Set(pk[2])];for(let i=0;i<2;i++){const s=await pick(`${pk[0]} package: skill ${i+1} of 2 (level 1)`,opts);opts.splice(opts.indexOf(s),1);await addSkill(s,1,'skill package')}}
function ckpt(){try{localStorage.setItem(CG_CK,JSON.stringify(S))}catch(e){}}
async function runGen(resume){const my=++cgRun;const alive=()=>my===cgRun&&document.getElementById('cgstep');
if(!resume){await rollChars();if(!alive())return;await background();if(!alive())return;S.phase='edu';ckpt()}
while(alive()&&!S.done){
if(S.phase==='edu'){if(S.terms<3&&!S.careers.length&&!S.edu){const did=await education();if(did){S.phase='edu2';ckpt();continue}}S.phase='career';ckpt();continue}
if(S.phase==='edu2'){S.phase='career';continue}
if(S.phase==='career'){await chooseCareer();S.phase='term';ckpt();continue}
if(S.phase==='term'){await term();if(!alive())return;const a=await continueStep();if(a==='stay'){ckpt();continue}await musterOut();if(a==='new'){S.phase='career';ckpt();continue}S.phase='final';ckpt();continue}
if(S.phase==='final'){await packageStep();S.done=true;localStorage.removeItem(CG_CK);saveRoster();showFinal();return}}}
function saveRoster(){const r=JSON.parse(localStorage.getItem(CG_KEY)||'[]');S.saved=S.saved||Date.now();const i=r.findIndex(x=>x.saved===S.saved);if(i>=0)r[i]=S;else r.unshift(S);localStorage.setItem(CG_KEY,JSON.stringify(r.slice(0,40)))}
function sheetText(){const lines=[`${S.name||'Unnamed Traveller'}  ${upp()}  Age ${S.age}`,CH6.map(c=>`${c} ${S.ch[c]} (${cdm(S.ch[c])>=0?'+':''}${cdm(S.ch[c])})`).join('  ')+(S.psi!==null?`  PSI ${S.psi}`:''),
`Careers: ${S.careers.map(c=>`${CBY[c.id].name} (${CBY[c.id].assign.find(a=>a.id===c.assign).n}) ${c.terms} terms, ${rankName(c)}`).join('; ')}${S.edu?'; '+S.edu:''}`,`Skills: ${skillList().join(', ')}`,`Cash ${cr(S.cash)}  Ship Shares ${S.shares}${S.pension?`  Pension ${cr(S.pension)}/yr`:''}${S.debt?`  Debt ${cr(S.debt)}`:''}`,
S.items.length?`Benefits: ${S.items.join(', ')}`:'',(S.gear||[]).length?`Equipment: ${S.gear.map(g=>g.n+(g.tl?` (TL${g.tl})`:'')).join(', ')} [${gearKg().toFixed(1)} of ${carryLimit()} kg]`:'',...(S.ships||[]).flatMap(sh=>[`Ship: ${sh.name}`,...shipStats(sh).map(x=>'  '+x),...(sh.quirks.length?['  Quirks: '+sh.quirks.join(' ')]:[])]),S.assoc.length?`Associates: ${S.assoc.map(a=>`${a[0]}: ${a[1]}`).join('; ')}`:'',S.home?`Homeworld: ${S.home}`:'',S.notes?`Notes: ${S.notes}`:''].filter(Boolean);return lines.join('\n')}
function carryLimit(){return S.ch.STR+S.ch.END+Math.max(0,skLvl('Athletics (strength)')||0)+Math.max(0,skLvl('Athletics (endurance)')||0)}
function gearKg(){return(S.gear||[]).reduce((a,g)=>a+(g.cat==='armour'?g.kg*0.25:g.kg),0)}
let shopCat='armour',shopTL=12,shopQ='';
function showShop(){const p=document.getElementById('cgstep');if(!p||!S)return;S.gear=S.gear||[];const c=EQUIP.find(x=>x.id===shopCat)||EQUIP[0];const q=shopQ.toLowerCase();
const rows=(q?EQUIP.flatMap(x=>x.rows.map((r,i)=>({r,c:x,i}))).filter(o=>(o.r.n+' '+o.r.v.join(' ')+' '+o.r.d).toLowerCase().includes(q)):c.rows.map((r,i)=>({r,c,i}))).filter(o=>o.r.tl<=shopTL);
const lim=carryLimit(),kg=gearKg();
p.innerHTML=`<h3>Equipment shop</h3><p>Cash <b>${cr(S.cash)}</b> · Carrying ${kg.toFixed(1)} of ${lim} kg${kg>lim?` <span class="bad">${kg>2*lim?'too heavy to carry':'overloaded: DM-2 to physical actions'}</span>`:''}</p>
<div class="shopbar"><label>Max TL <select id="shtl">${[6,7,8,9,10,11,12,13,14,15,16].map(t=>`<option${t===shopTL?' selected':''}>${t}</option>`).join('')}</select></label><input id="shq" type="search" placeholder="Search all equipment" value="${esc(shopQ)}"></div>
<div class="shoptabs">${EQUIP.map(x=>`<button class="btn sm${x.id===shopCat&&!q?'':' gh'}" data-sc="${x.id}">${esc(x.cat)}</button>`).join('')}</div>
${q?'':`${c.skill?`<p class="shopnote">Skill: ${esc(c.skill)}</p>`:''}${c.note?`<p class="shopnote">${esc(c.note)}</p>`:''}`}
<div class="shopwrap"><table class="shop"><thead><tr><th>Item</th><th>TL</th><th>Kg</th><th>Cost</th>${q?'<th>Details</th>':c.cols.map(h=>`<th>${esc(h)}</th>`).join('')}<th></th></tr></thead><tbody>${rows.map(o=>`<tr><td class="l"><b>${esc(o.r.n)}</b>${o.r.d?`<div class="sd">${esc(o.r.d)}</div>`:''}</td><td>${o.r.tl||'—'}</td><td>${o.r.kg||'—'}</td><td>${o.r.cost?cr(o.r.cost):'—'}</td>${q?`<td class="l">${esc(o.r.v.filter(v=>v&&v!=='—').join(' · '))}</td>`:o.r.v.map(v=>`<td>${esc(v)}</td>`).join('')}<td><button class="btn sm" data-buy="${o.c.id}:${o.i}"${o.r.cost>S.cash?' disabled':''}>Buy</button></td></tr>`).join('')||'<tr><td colspan="9">Nothing at this Tech Level.</td></tr>'}</tbody></table></div>
<h4>Your equipment</h4>${S.gear.length?`<div class="shopgear">${S.gear.map((g,i)=>`<div>${esc(g.n)}${g.tl?` <small>TL${g.tl}</small>`:''} <small>${g.kg?g.kg+' kg · ':''}${cr(g.cost)}</small> <button class="btn sm gh" data-ret="${i}">Return (refund)</button> <button class="btn sm gh" data-sell="${i}">Sell (half)</button></div>`).join('')}</div>`:'<p>Nothing bought yet.</p>'}
<div class="cgbtns"><button class="btn" id="shdone">Done shopping</button></div><p class="src">Source: Core Rulebook pp. 97-135</p>`;
document.getElementById('shtl').onchange=e=>{shopTL=+e.target.value;showShop()};
const qi=document.getElementById('shq');qi.oninput=()=>{shopQ=qi.value;const pos=qi.selectionStart;showShop();const n=document.getElementById('shq');n.focus();n.setSelectionRange(pos,pos)};
p.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>{shopCat=b.dataset.sc;shopQ='';showShop()});
p.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const[cid,i]=b.dataset.buy.split(':');const cc=EQUIP.find(x=>x.id===cid),r=cc.rows[+i];if(r.cost>S.cash)return;S.cash-=r.cost;S.gear.push({n:r.n,tl:r.tl,kg:r.kg,cost:r.cost,cat:cid});L(`Bought ${esc(r.n)}${r.tl?` (TL${r.tl})`:''} for ${cr(r.cost)}.`,'fx');renderSheet();showShop()});
p.querySelectorAll('[data-ret]').forEach(b=>b.onclick=()=>{const g=S.gear.splice(+b.dataset.ret,1)[0];S.cash+=g.cost;L(`Returned ${esc(g.n)} (+${cr(g.cost)}).`,'fx');renderSheet();showShop()});
p.querySelectorAll('[data-sell]').forEach(b=>b.onclick=()=>{const g=S.gear.splice(+b.dataset.sell,1)[0];const v=Math.floor(g.cost/2);S.cash+=v;L(`Sold ${esc(g.n)} for ${cr(v)}.`,'fx');renderSheet();showShop()});
document.getElementById('shdone').onclick=()=>showFinal();renderSheet()}
function showFinal(){const p=document.getElementById('cgstep');if(!p)return;p.innerHTML=`<h3>Traveller complete</h3><p>Saved to your roster in this browser. If you have cash left you may buy personal equipment worth up to Cr10,000 before play.</p><pre class="cgpre">${esc(sheetText())}</pre><div class="cgbtns"><button class="btn" id="cgshop">Buy equipment</button><button class="btn gh" id="cgcopy">Copy as text</button><button class="btn gh" id="cgprint">Print sheet</button><button class="btn gh" id="cgphist">Print history</button><button class="btn gh" id="cgnew">New Traveller</button><button class="btn gh" id="cgsave">Save edits</button><button class="btn gh" id="cgjson">Save as .json</button></div><p class="src">Source: Core Rulebook pp. 8-57, 236-237</p>`;
document.getElementById('cgcopy').onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(sheetText());document.getElementById('cgshop').onclick=()=>showShop();document.getElementById('cgprint').onclick=()=>{document.body.classList.remove('phist');window.print()};document.getElementById('cgphist').onclick=cgPrintHistory;document.getElementById('cgnew').onclick=()=>{S=null;localStorage.removeItem('trav_cg_view');showChargen()};if(S.saved)localStorage.setItem('trav_cg_view',S.saved);document.getElementById('cgsave').onclick=()=>{saveRoster();showFinal()};document.getElementById('cgjson').onclick=()=>cgExport(S);renderSheet();renderLog()}
function cgPrintHistory(){let h=document.getElementById('cghist');if(!h){h=document.createElement('div');h.id='cghist';document.body.appendChild(h)}h.innerHTML=`<h1>${esc(S.name||'Unnamed Traveller')}: Service History</h1><pre>${esc(sheetText())}</pre><h2>Creation history</h2><div class="hlog">${S.log.join('')}</div>`;document.body.classList.add('phist');const done=()=>{document.body.classList.remove('phist');window.removeEventListener('afterprint',done)};window.addEventListener('afterprint',done);window.print()}
function cgExport(c){const d={app:'traveller-chargen',v:1,character:c};const b=new Blob([JSON.stringify(d,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=((c.name||'traveller').replace(/[^\w\- ]+/g,'').trim()||'traveller').replace(/\s+/g,'_')+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function cgClean(o){if(typeof o==='string')return o.replace(/[<>]/g,'');if(Array.isArray(o))return o.map(cgClean);if(o&&typeof o==='object'){const r={};for(const k in o)r[k]=k==='log'?o[k]:cgClean(o[k]);return r}return o}
function cgCleanLog(h){if(typeof h!=='string')return'';const d=new DOMParser().parseFromString('<div>'+h+'</div>','text/html');const w=n=>{for(const c of [...n.childNodes]){if(c.nodeType===1){if(!/^(SPAN|B|I|DIV|SMALL|EM|STRONG|BR)$/.test(c.tagName)){c.replaceWith(document.createTextNode(c.textContent));continue}for(const a of [...c.attributes])if(a.name!=='class')c.removeAttribute(a.name);w(c)}else if(c.nodeType!==3)c.remove()}};const r=d.body.firstChild;w(r);return r.innerHTML}
async function cgImport(f){if(!f)return;let c;try{const d=JSON.parse(await f.text());c=d&&d.character?d.character:d;if(!c||!c.ch||!CH6.every(k=>typeof c.ch[k]==='number')||!Array.isArray(c.careers)||!c.careers.every(x=>CBY[x.id]))throw 0}catch(e){await pick('That file is not a Traveller character saved from this app.',['OK']);return}c=cgClean(c);c.saved=Date.now();c.done=true;c.log=Array.isArray(c.log)?c.log.map(cgCleanLog):[];S=c;saveRoster();showFinal()}
let cgBoot=true;
function showChargen(){cgRun++;const boot=cgBoot;cgBoot=false;const roster=JSON.parse(localStorage.getItem(CG_KEY)||'[]');const ck=localStorage.getItem(CG_CK);
main.innerHTML=`<h2 class="ch">Character Generator</h2><div class="cgwrap"><div class="cgleft"><div class="cgstep" id="cgstep"></div><div class="cglog" id="cglog"></div></div><div class="cgsheet" id="cgsheet"></div></div><div id="cgm2" class="cgmod"></div><div id="cgm"></div>`;
setOn('[href="#chargen"]');window.scrollTo(0,0);
document.getElementById('cgsheet').onclick=e=>{const t=e.target.closest('[data-t]');if(t)sheetTool(t.dataset.t)};
if(S&&S.done){showFinal();return}
const p=document.getElementById('cgstep');S=null;
p.innerHTML=`<h3>Create a Traveller</h3><p>Step through the Core Rulebook creation sequence: characteristics, background, optional education, career terms with survival, events, advancement and ageing, then mustering out. Events show their effects as buttons; use the sheet tools for anything the generator can't do itself.</p><p class="src">Source: Core Rulebook pp. 8-57, 236-237</p>
<label>Name <input id="cgnm" placeholder="Name your Traveller first"></label> <label><input type="checkbox" id="cg3d" ${localStorage.getItem(CG_PREF)!=='0'?'checked':''}> Roll with 3D dice</label>
<div class="cgbtns"><button class="btn" id="cggo">Start</button>${ck?'<button class="btn gh" id="cgres">Resume unfinished Traveller</button>':''}<button class="btn gh" id="cgimp">Load .json</button><input type="file" id="cgfile" accept=".json,application/json" hidden></div>
${roster.length?`<h3>Roster</h3><div class="cgroster">${roster.map((r,i)=>`<div><a data-r="${i}">${esc(r.name||'Unnamed')}</a> <small>${CH6.map(c=>hex(r.ch[c])).join('')} · age ${r.age} · ${r.careers.map(c=>CBY[c.id].name).join(', ')}</small> <button class="btn sm gh" data-j="${i}">.json</button> <button class="btn sm gh" data-d="${i}">Delete</button></div>`).join('')}</div>`:''}`;
document.getElementById('cg3d').onchange=e=>localStorage.setItem(CG_PREF,e.target.checked?'1':'0');
document.getElementById('cggo').onclick=()=>{S=newS();S.name=document.getElementById('cgnm').value.trim();renderSheet();runGen(false)};
if(ck)document.getElementById('cgres').onclick=()=>{S=JSON.parse(ck);S.log.push('<div class="hd">Resumed from the start of the last step.</div>');if(S.phase==='term'&&S.cur){S.cur=S.careers.find(c=>!c.left)||null}renderSheet();renderLog();runGen(true)};
p.querySelectorAll('[data-r]').forEach(a=>a.onclick=()=>{S=roster[+a.dataset.r];S.done=true;showFinal()});
p.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>cgExport(roster[+b.dataset.j]));document.getElementById('cgimp').onclick=()=>document.getElementById('cgfile').click();document.getElementById('cgfile').onchange=e=>cgImport(e.target.files[0]);
p.querySelectorAll('[data-d]').forEach(b=>b.onclick=async()=>{if(await pick('Delete this Traveller?',['Delete','Cancel'])==='Delete'){roster.splice(+b.dataset.d,1);localStorage.setItem(CG_KEY,JSON.stringify(roster));showChargen()}})
if(boot){if(ck)document.getElementById('cgres').click();else{const v=localStorage.getItem('trav_cg_view'),f=roster.find(x=>String(x.saved)===v);if(f){S=f;S.done=true;showFinal()}}}}
