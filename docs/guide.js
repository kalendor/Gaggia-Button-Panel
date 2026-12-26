'use strict';
const $ = id => document.getElementById(id);
function table(id, rows) {
  const t=document.createElement('table');
  rows.forEach((row,i)=>{
    const tr=t.insertRow();
    row.forEach(v=>{
      const cell=document.createElement(i?'td':'th');
      cell.textContent=v;
      tr.append(cell);
    });
  });
  $(id).className='scroll';
  $(id).append(t);
}
table('bom',board.bom);
table('ics',[['ID','Function','1 · Anode','2 · Cathode','3 · Emitter','4 · Collector'],...board.units.map(u=>[u.id,u.function,...u.pins])]);
table('passives',[['ID','Value','Lead 1','Lead 2','Notes'],...board.parts.map(p=>[p.id,p.kind,p.a,p.b,p.extra])]);
for(const [id,start,end] of [['jumpers',165,189],['external',200,220]])
  table(id,[['ID','From','To'],...board.steps.slice(start,end).map(r=>r.slice(2,5))]);
function lookup() {
  const h=$('hole').value.trim().toUpperCase();
  const row=board.holes.find(x=>x[0]===h);
  $('lookup').textContent=row ? [h,...row[2].split(', ')].map(x=>x+' · '+board.holes.find(y=>y[0]===x)[1]).join('\n') : 'Use A through J and 1 through 30.';
}
$('hole').oninput=lookup;
lookup();
function channel(i) {
  const [input,led,relay]=[i,i+3,i+6].map(j=>board.units[j]);
  const a=input.row,l=led.row,r=relay.row;
  const path=(label,text)=>'<h4>'+label+'</h4><div class="trace">'+text.split('|').map(s=>'<div>'+s+'</div>').join('')+'</div>';
  const output=(u,pin,load)=>path(u.id+' · '+u.function,
    pin+' → 330 Ω → pin 1 → internal LED → pin 2 → GND|47 kΩ across pins 1 and 2|'+load+' → pin 4 → pin 3 → GND');
  $('paths').innerHTML=path(input.id+' · '+input.function,
    '5 V → 680 Ω → pin 1 → internal LED → pin 2 → A'+(a+1)+' → NO switch → GND|1N4148 band at C'+a+' · other end C'+(a+1)+'|3.3 V → 10 kΩ → pin 4 → pin 3 → GND|Pin 4 → 1 kΩ → D'+i+' (J'+(30-i)+') → 100 nF → GND')+
    output(led,'D'+(i+3),'5 V → resistor-equipped LED → J'+l)+
    output(relay,['D10','D7','D8'][i],['IN1 + IN4','IN2','IN3'][i]+' at J'+r)+
    '<p>Relay pull-up &nbsp; 5 V → 10 kΩ → J'+r+'. The arrow paths through pins 4 and 3 conduct when the optocoupler is on.</p>';
  [...$('channels').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
}
[...$('channels').children].forEach((b,i)=>b.onclick=()=>channel(i));
channel(0);
const key='gaggia-d10-v5-checks';
let done=new Set();
try {done=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
const stages=[...new Set(board.steps.map(r=>r[1]))];
stages.forEach(s=>$('stage').add(new Option(s,s)));
const checks=board.steps.map(([id,stage,title,a,b,notes])=>{
  const label=document.createElement('label');
  label.className='step';
  const box=document.createElement('input');
  box.type='checkbox';
  box.checked=done.has(id);
  box.onchange=()=>{
    box.checked?done.add(id):done.delete(id);
    try {localStorage.setItem(key,JSON.stringify([...done]))} catch {alert('Browser storage unavailable. Export your progress before leaving.')}
    filter();
  };
  const body=document.createElement('div');
  const heading=document.createElement('b');
  heading.textContent=id+' · '+title+'   '+[a,b].filter(Boolean).join(' → ');
  body.append(heading,document.createTextNode(notes));
  label.append(box,body);
  return {label,id,stage,search:label.textContent.toLowerCase()};
});
const groups=stages.map(s=>{
  const group=document.createElement('details');
  const head=document.createElement('summary');
  group.append(head);
  const items=checks.filter(c=>c.stage===s);
  items.forEach(c=>group.append(c.label));
  $('list').append(group);
  return {group,head,s,items};
});
function filter(event){
  const q=$('query').value.trim().toLowerCase(),stage=$('stage').value;
  $('progress').value=done.size;
  let total=0;
  groups.forEach(({group,head,s,items})=>{
    let visible=0;
    items.forEach(c=>{
      c.label.hidden=($('hide').checked&&done.has(c.id))||!c.search.includes(q);
      if(!c.label.hidden) visible++;
    });
    head.textContent=s+' · '+items.filter(c=>done.has(c.id)).length+' / '+items.length;
    group.hidden=!!(stage&&stage!==s)||!visible;
    if(!group.hidden)total+=visible;
    if(event)group.open=!!(q||stage);
  });
  $('count').textContent=done.size+' / '+checks.length+' complete · '+total+' shown';
}
for(const id of ['stage','query','hide'])$(id).oninput=filter;
filter();
groups.find(g=>g.items.some(c=>!done.has(c.id)))?.group.setAttribute('open','');
$('export').onclick=()=>{
  const rows=[['Done','Step','Stage','Item','From','To','Instructions'],...board.steps.map(r=>[done.has(r[0])?'Yes':'No',...r])];
  const csv=rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv'}));
  a.download='Gaggia-D10-checklist.csv';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),5000);
};
