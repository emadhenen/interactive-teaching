{
const QZ=window.QZ||{},T=window.T;
document.querySelectorAll('.selftest').forEach(box=>{
 const qs=QZ[box.dataset.s]||[],wrap=box.querySelector('.stq'),sc=box.querySelector('.stscore');
 let got=0,done=0;
 function upd(){sc.textContent=done?T.st(got,done,qs.length):''}
 function render(){got=0;done=0;wrap.innerHTML='';qs.forEach((q,qi)=>{const d=document.createElement('div');d.className='qq';const p=document.createElement('p');p.className='qt';p.textContent=(qi+1)+'. '+q[0];const o=document.createElement('div');o.className='opts';const fb=document.createElement('div');fb.className='fb';fb.setAttribute('aria-live','polite');
  const ord=[...q[1].keys()].sort(()=>Math.random()-.5);const btn={};ord.forEach(i=>{const t=q[1][i];const b=document.createElement('button');btn[i]=b;b.type='button';b.textContent=t;b.onclick=()=>{if(d.dataset.a)return;d.dataset.a=1;done++;btn[q[2]].classList.add('ok');if(i===q[2]){got++;fb.textContent='✓ '+q[3]}else{b.classList.add('no');fb.textContent='✗ '+q[3]}upd()};o.append(b)});
  d.append(p,o,fb);wrap.append(d)});upd()}
 box.querySelector('.streset').onclick=render;render();
});
}

{
const ST=window.ST,T=window.T;
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const ck=store.get(T.ckKey)||{};
const lists=[...document.querySelectorAll('.checks')];
function prog(){lists.forEach(l=>{const b=l.querySelectorAll('input'),d=[...b].filter(x=>x.checked).length;let p=l.previousElementSibling;if(!p||!p.classList.contains('prog')){p=document.createElement('div');p.className='prog';l.before(p)}p.textContent=T.done(d,b.length)})}
document.querySelectorAll('.checks input').forEach(i=>{i.checked=!!ck[i.id];i.addEventListener('change',()=>{ck[i.id]=i.checked;store.set(T.ckKey,ck);prog()})});
prog();
const clean=s=>s.replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&amp;/g,'&');
const names=ST.map(s=>clean(s[1].replace(/^\d+\.\s*/,'')));
let order=[],qi=0,score=0,answered=false;
const $=id=>document.getElementById(id);
const qEl=$('qtext'),oEl=$('qopts'),fEl=$('qfb'),sEl=$('qscore'),nEl=$('qnext'),cEl=$('qcount');
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function start(){order=shuffle([...ST.keys()]);qi=0;score=0;show()}
function show(){answered=false;fEl.textContent='';cEl.textContent=T.qn(qi+1,ST.length);qEl.textContent=clean(ST[order[qi]][3]);sEl.textContent=`${score} / ${ST.length}`;
 oEl.innerHTML='';names.forEach((n,i)=>{const b=document.createElement('button');b.type='button';b.dataset.i=i;b.textContent=`${i+1}. ${n}`;oEl.append(b)});nEl.textContent=qi<ST.length-1?T.next:T.again;nEl.hidden=true}
oEl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||answered)return;answered=true;const right=order[qi],pick=+b.dataset.i;
 oEl.children[right].classList.add('ok');if(pick===right){score++;fEl.textContent=T.right(clean(ST[right][2]))}else{b.classList.add('no');fEl.textContent=T.wrong(names[right],clean(ST[right][0]),clean(ST[right][2]))}
 sEl.textContent=`${score} / ${ST.length}`;nEl.hidden=false;nEl.focus()});
nEl.addEventListener('click',()=>{if(qi<ST.length-1){qi++;show()}else start()});
start();
const pf=$('planner');const saved=store.get(T.planKey)||{};
pf.querySelectorAll('input,textarea').forEach(el=>{if(saved[el.id]!=null)el.value=saved[el.id];el.addEventListener('input',()=>{saved[el.id]=el.value;store.set(T.planKey,saved)})});
pf.addEventListener('submit',e=>e.preventDefault());
const msg=$('pmsg');
$('pcopy').addEventListener('click',async()=>{const L=[];pf.querySelectorAll('[data-label]').forEach(el=>{if(el.classList.contains('phase-t')){L.push('\n— '+el.dataset.label+' —');return}const f=$(el.dataset.for);L.push(el.dataset.label+': '+(f.value.trim()||'...'))});
 try{await navigator.clipboard.writeText(L.join('\n').trim());msg.textContent=T.copied}catch(e){msg.textContent=T.nocopy}});
$('pclear').addEventListener('click',()=>{if(msg.dataset.arm!=='1'){msg.dataset.arm='1';msg.textContent=T.confirm;return}msg.dataset.arm='';pf.querySelectorAll('input,textarea').forEach(el=>el.value='');for(const k in saved)delete saved[k];store.set(T.planKey,saved);msg.textContent=T.cleared});
}