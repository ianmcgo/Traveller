const fs=require('fs'),path=require('path');
const D=path.join(__dirname,'..');
eval(fs.readFileSync(path.join(D,'data/equipment.js'),'utf8').replace(/^const /gm,'var '));
const imgs=fs.readdirSync('/home/claude/traveller/assets/images');
const used=new Set();
const pick=(a,b)=>{const r=[];for(const f of imgs){const m=f.match(/^p(\d+)-\d+\.jpg$/);if(m&&+m[1]>=a&&+m[1]<=b&&!used.has(f)){r.push(f);used.add(f);if(r.length==2)break}}return r.map(f=>`<img class="wimg" src="assets/images/${f}" alt="">`).join('')};
const cr=n=>n?'Cr'+n.toLocaleString('en-GB'):'—';
const kg=n=>n?String(n):'—';
const tbl=(h,rows)=>'<table><tr class="hd">'+h.map(c=>`<td>${c}</td>`).join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(c=>`<td>${c}</td>`).join('')+'</tr>').join('')+'</table>';
const pp=s=>s.includes('-')?'pp. '+s:'p. '+s;
const sec=(t,src,body)=>`<section data-t="${t}" data-src="${src}">\n${body}\n</section>\n`;
let out='';
out+=sec('Buying and Carrying Gear','97-98',pick(97,99)+
'<p>Every item lists the TL needed to make it, its mass and its cost. Unlisted mass or cost means roughly 10 of them make 1 kg or Cr1. Items stay available for several TLs after they appear, but low-tech gear is hard to find on high-tech worlds.</p>'+
'<p><b>Money</b>: Cr1, KCr1 = Cr1,000, MCr1 = Cr1,000,000. On TL8+ worlds most payments are electronic, but with no faster-than-light communication your bank balance can be left behind when you jump; arrange a line of credit ahead or carry cash or trade goods.</p>'+
'<p><b>Selling</b>: an undamaged item sells for about half its price, less where nobody can use it.</p>'+
'<p><b>Encumbrance</b>: a sensible load (armour, main weapon, pistol, a few grenades, a pack) needs no tracking. Otherwise you carry STR + END kg, plus your Athletics (strength) and (endurance) levels, freely. Up to double that gives DM-2 to physical actions and counts as heavy labour for Fatigue. Worn armour counts as a quarter of its mass.</p>'+
tbl(['Standard of living','Cost per month','Suits SOC'],LIVING.map(l=>[l[0],cr(l[1])+(l[0].startsWith('Ludic')?'+':''),String(l[2])]))+
'<p>Living aboard ship covers food and lodging. Living below your SOC standard for long can cost you standing.</p>'+
tbl(['Expense','Cost'],[['Fast food','Cr2-3'],['Standard meal','Cr5-50'],['Fine meal at a TAS hostel','Cr20'],['Lavish feast','Cr500+'],['Cheap hotel','Cr10 per night'],['Good hotel','Cr50-100 per night'],['Luxury hotel','Cr300+ per night'],['TAS hostel (members and guests)','Cr20 per night']]));
for(const c of EQUIP){
  const hasD=c.rows.some(r=>r.d);
  const h=['Item','TL','Kg','Cost',...c.cols,...(hasD?['Description']:[])];
  const rows=c.rows.map(r=>[`<b>${r.n}</b>`,r.tl,kg(r.kg),cr(r.cost),...r.v,...(hasD?[r.d||'']:[])]);
  const [a,b]=c.src.split('-').map(Number);
  let body=pick(a,b||a);
  if(c.skill)body+=`<p><b>Skill</b>: ${c.skill}</p>`;
  if(c.note)body+=`<p>${c.note}</p>`;
  body+=tbl(h,rows);
  out+=sec(c.cat,c.src,body);
}
fs.writeFileSync(path.join(D,'wiki/c5.html'),out);
console.log(EQUIP.length+1,'sections',out.length,'bytes');
