'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const stage=$('#stage'), slides=$$('.slide');
let cur=0, sound=true, audio;

/* ---------- sound ---------- */
function beep(notes=[660,880]){
  if(!sound) return;
  try{
    audio=audio||new AudioContext(); audio.resume();
    notes.forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.13;
      o.frequency.value=f; g.gain.setValueAtTime(.12,t); g.gain.exponentialRampToValueAtTime(.001,t+.12);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t+.13);});
  }catch{}
}

/* ---------- virtual devices ---------- */
const ART={
  rgb:['RGB LED','<div class="lamp"></div>'],
  led:['LED','<div class="lamp"></div>'],
  servo:['Servo','<svg class="ic" viewBox="0 0 60 44"><rect x="12" y="26" width="36" height="18" rx="3" fill="#80604a"/><g class="arm"><path d="M30 34H6" stroke="#e8751a" stroke-width="6" stroke-linecap="round"/></g><circle cx="30" cy="34" r="5" fill="#4a2f1f"/></svg>'],
  spk:['Speaker','<svg class="ic" viewBox="0 0 60 44"><path d="M10 16h8l12-10v32L18 28h-8z" fill="#4a2f1f"/><path class="wave" d="M36 14q6 8 0 16M43 8q11 14 0 28" fill="none" stroke="#e8751a" stroke-width="4"/></svg>'],
  vib:['Vibration','<svg class="ic" viewBox="0 0 60 44"><g class="shake"><rect x="18" y="8" width="24" height="28" rx="8" fill="#4a2f1f"/><path d="M10 12v20M50 12v20" stroke="#e8751a" stroke-width="3"/></g></svg>']
};
const OFF={rgb:'ดับ',led:'ดับ',servo:'0°',spk:'เงียบ',vib:'หยุด'};
$$('[data-dev]').forEach(box=>box.innerHTML=box.dataset.dev.split(' ').map(k=>
  `<div class="dev" data-d="${k}">${ART[k][0]}${ART[k][1]}<small>${OFF[k]}</small></div>`).join(''));

const COLOR={blue:['var(--blue)','น้ำเงิน'],green:['var(--green)','เขียว'],yellow:['var(--yellow)','เหลือง'],red:['var(--red)','แดง'],orange:['var(--orange)','ติด']};
function setDevices(id,state){
  $$('.dev',$(id)).forEach(d=>{
    const k=d.dataset.d, v=state[k], label=$('small',d), was=d.classList.contains('on');
    d.classList.toggle('on',!!v);
    if(k==='rgb'||k==='led'){const l=$('.lamp',d);l.classList.toggle('on',!!v);if(v)l.style.setProperty('--c',COLOR[v][0]);else l.style.removeProperty('--c');label.textContent=v?COLOR[v][1]:'ดับ';}
    if(k==='servo'){const a=v||0;$('.arm',d).style.transform=`rotate(${a}deg)`;label.textContent=a+'°';}
    if(k==='spk'){label.textContent=v?'ส่งเสียง':'เงียบ';if(v&&!was){$('.wave',d).style.animation='none';d.offsetWidth;$('.wave',d).style.animation='';beep();}}
    if(k==='vib'){label.textContent=v?'สั่น':'หยุด';}
  });
}
const lit=(sel,i)=>$$(sel).forEach((e,n)=>e.classList.toggle('lit',n===i));
const pick=(group,btn)=>$$('button',group).forEach(b=>b.classList.toggle('sel',b===btn));
const onChoose=(id,fn)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(b){pick($(id),b);fn(b.dataset);}});

/* ---------- slide 5 ---------- */
const tryState={}; let rgbStep=0;
$$('.try').forEach(b=>b.onclick=()=>{
  const k=b.dataset.try, cols=['green','yellow','red','blue',0];
  if(k==='rgb') tryState.rgb=cols[rgbStep++%cols.length];
  else if(k==='servo') tryState.servo=((tryState.servo||0)+90)%270;
  else if(k==='led') tryState.led=tryState.led?0:'orange';
  else {tryState[k]=1;setTimeout(()=>{tryState[k]=0;setDevices('#d5',tryState)},1400);}
  setDevices('#d5',tryState);
});

/* ---------- slide 6 ---------- */
onChoose('#c6',({n})=>{const i=Math.min(+n,2);lit('#code6 div',i);setDevices('#d6',{rgb:['blue','green','yellow'][i]});});

/* ---------- animated sequences ---------- */
const timers={};
function sequence(key,sel,done){
  clearInterval(timers[key]); let i=0; lit(sel,0); beep([520]);
  timers[key]=setInterval(()=>{ if(++i>=$$(sel).length){clearInterval(timers[key]);done&&done();return;} lit(sel,i);beep([520+i*60]);},900);
}
$('#runPipe').onclick=()=>{$('#pipeMsg').textContent='กำลังทำงาน…';sequence('p','#pipe .card',()=>$('#pipeMsg').textContent='พบ 1 ใบหน้า → เงื่อนไขเป็นจริง → ไฟเขียว และ Servo หมุนไป 90°');};
$('#runFlow').onclick=()=>sequence('f','#flow div');

/* ---------- mission 01 ---------- */
function faces(n){
  const xs=n===1?[210]:n?[90,210,330]:[];
  $('#faces').innerHTML=xs.length?xs.map((x,i)=>`<circle class="sk" cx="${x}" cy="105" r="36"/><path class="sk" d="M${x-14} 95h2M${x+12} 95h2M${x-14} 118q14 12 28 0M${x-46} 210q0-55 46-55t46 55"/><rect class="box" x="${x-48}" y="55" width="96" height="100"/><text x="${x-48}" y="45" font-size="15" style="color:#7fe0a0">face ${i+1}</text>`).join(''):'<text x="210" y="122" text-anchor="middle" font-size="22">ไม่พบใบหน้า</text>';
}
onChoose('#c8',({n})=>{n=+n;const i=Math.min(n,2);faces(n);lit('#t8 tr',i);
  setDevices('#d8',[{rgb:'blue'},{rgb:'green',servo:90},{rgb:'yellow',spk:1}][i]);});
faces(0);lit('#t8 tr',0);setDevices('#d8',{rgb:'blue'});

/* ---------- mission 02 ---------- */
const HAND={
  open:'M70 130V70M95 122V40M120 122V34M145 126V52M70 130q0 70 55 70t45-55l30-45',
  fist:'M70 110q0-30 20-25t20 5q12-14 24 0 16-10 22 8v45q0 45-45 45t-41-50z',
  thumb:'M90 105V45q22-22 26 8l-6 45h55q16 3 10 22l-14 55q-6 15-24 15H90zM66 105v85',
};
onChoose('#c9',({g})=>{
  $('#hand').innerHTML=g==='none'?'<text x="120" y="115" text-anchor="middle" font-size="20">ไม่พบมือ</text>':`<path class="sk" style="stroke-width:10" d="${HAND[g]}"/><rect class="box" x="30" y="10" width="180" height="200"/>`;
  lit('#t9 tr',['open','fist','thumb'].indexOf(g));
  setDevices('#d9',{open:{led:'orange',rgb:'green'},fist:{rgb:'red'},thumb:{servo:90,spk:1},none:{}}[g]);
});
$('#c9 [data-g=none]').click();

/* ---------- mission 03 ---------- */
let zone=-1;
function arm(a){
  const r=a*Math.PI/180, ex=220, ey=120, wx=ex-110*Math.cos(r), wy=ey-110*Math.sin(r);
  $('#armPath').setAttribute('d',`M90 120H220L${wx} ${wy}`);
  $('#wr').setAttribute('cx',wx);$('#wr').setAttribute('cy',wy);
  $('#wl').setAttribute('x',wx+16);$('#wl').setAttribute('y',wy+(a>150?-16:5));
  $('#arc').setAttribute('d',`M180 120A40 40 0 0 1 ${ex-40*Math.cos(r)} ${ey-40*Math.sin(r)}`);
  $('#deg').textContent=`มุมข้อศอก ${a}°`;
  const z=a<45?0:a<=135?1:2; lit('#t10 tr',z);
  setDevices('#d10',{...[{rgb:'red',vib:1},{rgb:'yellow'},{rgb:'green',spk:zone>=0&&1}][z],servo:a});
  zone=z;
}
$('#ang').oninput=e=>arm(+e.target.value);
arm(160);

/* ---------- mission choice, checklists, reveals ---------- */
function choose(m){
  $$('#choose button').forEach(b=>b.classList.toggle('sel',b.dataset.m===m));
  if(m) $('#chosen').innerHTML=`ภารกิจของฉันคือ <em>${m}</em> · ต้องใช้ข้อมูลอะไรจาก AI เพื่อควบคุมอุปกรณ์?`;
}
$$('#choose button').forEach(b=>b.onclick=()=>{choose(b.dataset.m);store.set('mission',b.dataset.m);beep();});
const saved=store.get('mission'); if($$('#choose button').some(b=>b.dataset.m===saved)) choose(saved);
$$('.check').forEach(b=>{b.setAttribute('aria-pressed','false');b.onclick=()=>{
  b.setAttribute('aria-pressed',b.classList.toggle('sel'));
  const n=$$('#checks .sel').length;$('#checkBar').style.width=n/6*100+'%';
  $('#checkMsg').textContent=n===6?'ครบทั้ง 6 ข้อแล้ว พร้อมนำเสนอ!':n?`ทำแล้ว ${n} จาก 6 ข้อ`:'กดติ๊กเมื่อทำเสร็จแต่ละข้อ';
  if(b.classList.contains('sel'))beep([700]);
};});
$$('[data-reveal]').forEach(b=>b.onclick=()=>$('.answer',b).classList.toggle('show'));

/* ---------- planner ---------- */
const areas=$$('#plan textarea');
areas.forEach(t=>{t.value=store.get('plan:'+t.dataset.k)||'';t.oninput=()=>store.set('plan:'+t.dataset.k,t.value);});
$('#save').onclick=()=>{
  const text=`AI SMART INTERACTION - แผนการทำงาน\n${store.get('mission')||''}\n\n`+areas.map(t=>`[${t.dataset.k}]\n${t.value}\n`).join('\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/plain;charset=utf-8'}));
  a.download='my-plan.txt';a.click();URL.revokeObjectURL(a.href);
};
$('#clear').onclick=()=>{if(confirm('ล้างข้อความในแผนทั้งหมด?'))areas.forEach(t=>{t.value='';t.oninput();});};

/* ---------- timer ---------- */
let left=3600, tick=null, end=0;
const mins=()=>Math.min(240,Math.max(1,Math.round(+$('#mins').value)||60));
const paint=()=>$('#clock').textContent=`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;
function stop(){clearInterval(tick);tick=null;$('#go').textContent='เริ่ม';}
$('#go').onclick=()=>{
  if(tick) return stop();
  if(!left) left=mins()*60;
  end=Date.now()+left*1000;$('#go').textContent='หยุด';beep();
  tick=setInterval(()=>{left=Math.max(0,Math.round((end-Date.now())/1000));paint();if(!left){stop();beep([880,660,880,660,880]);$('#clock').textContent='หมดเวลา';}},250);
};
$('#reset').onclick=$('#mins').onchange=()=>{stop();left=mins()*60;paint();};

/* ---------- navigation ---------- */
function confetti(){
  const c=['#e8751a','#4a2f1f','#f2b807','#c9a57b'];
  for(let i=0;i<60;i++){const s=document.createElement('i');s.className='conf';
    s.style.cssText=`left:${Math.random()*100}%;background:${c[i%4]};animation-delay:${Math.random()}s`;
    $('#ready').append(s);setTimeout(()=>s.remove(),4200);}
}
function show(i){
  cur=Math.max(0,Math.min(slides.length-1,i));
  slides.forEach((s,n)=>{s.classList.toggle('on',n===cur);s.inert=n!==cur;});
  const s=slides[cur];
  $('#count').textContent=cur<16?`${cur+1} / 16`:`เสริม ${'ABC'[cur-16]}`;
  $('#prog').style.width=(cur+1)/slides.length*100+'%';
  $('#notes').textContent=s.dataset.note||'หน้านี้ไม่มีโน้ตประกอบ';
  $$('#overview .grid button').forEach((b,n)=>b.classList.toggle('sel',n===cur));
  history.replaceState(null,'','#'+(cur+1));
  scrollTo(0,0);
  if(s.id==='ready') confetti();
}
const toggle=id=>{const p=$(id), open=!p.classList.contains('show');$$('.panel').forEach(x=>x.classList.remove('show'));p.classList.toggle('show',open);};
slides.forEach((s,i)=>{const b=document.createElement('button');b.className='btn';b.textContent=`${i<16?i+1:'ABC'[i-16]} · ${s.dataset.title}`;
  b.onclick=()=>{toggle('#overview');show(i);};$('#overview .grid').append(b);});
$$('[data-go]').forEach(b=>b.onclick=()=>show(cur+(b.dataset.go==='next'?1:-1)));
const full=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
$('#bMenu').onclick=()=>toggle('#overview');
$('#bNote').onclick=()=>toggle('#notes');
$('#bFull').onclick=full;
$('#bSound').onclick=e=>{sound=!sound;e.target.textContent='เสียง: '+(sound?'เปิด':'ปิด');};

addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,textarea')) return;
  if((e.key===' '||e.key==='Enter')&&e.target.closest('button,summary')) return;
  const k=e.key.toLowerCase();
  if(['arrowright','pagedown',' '].includes(k)){e.preventDefault();show(cur+1);}
  else if(['arrowleft','pageup'].includes(k)){e.preventDefault();show(cur-1);}
  else if(k==='home')show(0); else if(k==='end')show(15);
  else if(e.code==='KeyG')toggle('#overview'); else if(e.code==='KeyN')toggle('#notes');
  else if(e.code==='KeyF')full(); else if(k==='escape')$$('.panel').forEach(x=>x.classList.remove('show'));
});
let tx=null,ty=0;
stage.addEventListener('touchstart',e=>{tx=e.target.closest('input,textarea,.panel')?null:e.touches[0].clientX;ty=e.touches[0].clientY;},{passive:true});
stage.addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;
  if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)show(cur+(dx<0?1:-1));},{passive:true});

function fit(){const s=Math.min(innerWidth/1280,innerHeight/720);stage.style.transform=`translate(-50%,-50%) scale(${s})`;}
addEventListener('resize',fit);fit();
addEventListener('hashchange',()=>show((parseInt(location.hash.slice(1))||1)-1));
show((parseInt(location.hash.slice(1))||1)-1);
