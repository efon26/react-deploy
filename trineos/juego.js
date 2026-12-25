'use strict';
const $=i=>document.getElementById(i),W=360,LARGO=19000,VB=330,VT=560,PY=.27;
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const lim=(v,a,b)=>Math.max(a,Math.min(b,v)),ahora=()=>performance.now();
let yo;try{yo=sessionStorage.tri_id}catch(e){}
const PRUEBA=new URLSearchParams(location.search).get('prueba');if(PRUEBA)yo='prueba'+PRUEBA;
if(!yo){yo=Math.random().toString(36).slice(2,10);try{sessionStorage.tri_id=yo}catch(e){}}
const guard=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
let ch=guard('tri_ch');if(!PERS.some(p=>p.id===ch))ch='gato';
let sala=null,creador=false,entre=0,modo='inicio',pares=new Map(),car=null;
const nomPers=c=>(PERS.find(p=>p.id===c)||PERS[0]).n;
const minom=()=>$('nom').value.trim().slice(0,12);
const rot=p=>p.nom||nomPers(p.ch);

/* ---------- sonido ---------- */
let ac=null,mudo=guard('tri_mudo')==='1',musT=0,musI=0;
function audio(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume()}catch(e){}}
function nota(f,d,t,tipo,vol){if(!ac||mudo||ac.state!=='running')return;const o=ac.createOscillator(),g=ac.createGain(),i=ac.currentTime+(t||0);o.type=tipo||'triangle';o.frequency.value=f;g.gain.setValueAtTime(vol||.12,i);g.gain.exponentialRampToValueAtTime(.001,i+d);o.connect(g).connect(ac.destination);o.start(i);o.stop(i+d+.02)}
const son={regalo(){nota(880,.12);nota(1320,.16,.07)},choque(){nota(110,.3,0,'sawtooth',.14);nota(70,.35,.04,'square',.09)},turbo(){[330,440,590,790].forEach((f,i)=>nota(f,.16,i*.05,'square',.05))},bola(){nota(520,.1,0,'sine',.16);nota(300,.18,.06,'sine',.16)},splat(){nota(170,.25,0,'square',.12)},cuenta(){nota(520,.18,0,'triangle',.2)},ya(){nota(1040,.5,0,'triangle',.22)},salto(){nota(380,.12);nota(620,.2,.08)}};
// Jingle Bells (1857, dominio público)
const JB=[[4,1],[4,1],[4,2],[4,1],[4,1],[4,2],[4,1],[7,1],[0,1.5],[2,.5],[4,4],[5,1],[5,1],[5,1.5],[5,.5],[5,1],[4,1],[4,1],[4,.5],[4,.5],[4,1],[2,1],[2,1],[4,1],[2,2],[7,2]];
function musica(){if(!ac||mudo||ac.state!=='running'||modo!=='carrera')return;const t=ac.currentTime;if(musT<t)musT=t+.05;while(musT<t+.3){const[n,d]=JB[musI++%JB.length];nota(523.25*2**(n/12),d*.23+.1,musT-t,'triangle',.055);nota(130.8*(musI%2?1:1.5),.12,musT-t,'triangle',.05);musT+=d*.23}}
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
function pMute(){$('bMute').textContent=mudo?'🔇':'🔊'}
$('bMute').onclick=()=>{mudo=!mudo;guard('tri_mudo',mudo?'1':'0');pMute();audio()};pMute();

/* ---------- pantalla de inicio ---------- */
PERS.forEach(p=>{const b=document.createElement('button');b.type='button';b.append(retrato(p.id,150));const s=document.createElement('span');s.textContent=p.n;b.append(s);b.dataset.c=p.id;b.setAttribute('aria-label',p.n);b.onclick=()=>{ch=p.id;guard('tri_ch',ch);marca()};$('pers').append(b)});
function marca(){document.querySelectorAll('#pers button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===ch))}marca();
$('nom').value=guard('tri_nom')||'';
const limpia=s=>(s||'').toUpperCase().replace(/[^A-Z]/g,'').slice(0,4);
let codUrl=limpia(location.hash.slice(1));
function pIni(){const c=codUrl.length===4;$('conCod').hidden=!c;$('sinCod').hidden=c;$('bEntrarCod').textContent='Entrar a la sala '+codUrl}
pIni();addEventListener('hashchange',()=>{const c=limpia(location.hash.slice(1));if(c===sala)return;codUrl=c;if(modo==='inicio')pIni();else if(c.length===4){salir();codUrl=c;pIni()}});
$('bOtra').onclick=()=>{codUrl='';history.replaceState(null,'',location.pathname+location.search);pIni()};
$('bCrear').onclick=()=>{const L='BCDFGHJKLMNPRSTVWXZ';let c='';const r=crypto.getRandomValues(new Uint32Array(4));for(const v of r)c+=L[v%L.length];entrar(c,true)};
$('bEntrarCod').onclick=()=>entrar(codUrl,guard('tri_cre')===codUrl);
$('bEntrar').onclick=()=>{const c=limpia($('cod').value);if(c.length<4){$('err').textContent='El código tiene 4 letras.';return}entrar(c,guard('tri_cre')===c)};
$('cod').onkeydown=e=>{if(e.key==='Enter')$('bEntrar').click()};
function entrar(c,cre){audio();$('err').textContent='';guard('tri_nom',minom());document.activeElement&&document.activeElement.blur();
 sala=c;creador=cre;if(cre)guard('tri_cre',c);entre=Date.now();pares.clear();history.replaceState(null,'',location.pathname+location.search+'#'+c);Red.sala(c);
 $('codG').textContent=c;const q=qrcode(0,'M');q.addData(enlace());q.make();$('qr').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true});
 ver('sala');presencia();setTimeout(presencia,700);despierto()}
const enlace=()=>location.origin+location.pathname+'?v='+VER+'#'+sala;
function salir(){if(sala)Red.env({t:'chau'});sala=null;Red.sala(null);car=null;ver('inicio');codUrl=limpia(location.hash.slice(1));pIni()}
$('bSalir').onclick=salir;
$('bInv').onclick=async()=>{const u=enlace(),t='¡Carrera de trineos! Entrá desde tu celular (sala '+sala+')';
 if(navigator.share){try{await navigator.share({title:'Carrera de trineos',text:t,url:u});return}catch(e){if(e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(t+' '+u);$('bInv').textContent='Link copiado'}catch(e){$('bInv').textContent='Copiá el link de arriba del navegador'}
 setTimeout(()=>$('bInv').textContent='Invitar a la familia',2500)};
let wl=null;async function despierto(){try{wl=await navigator.wakeLock.request('screen')}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&sala){despierto();presencia()}});
function ver(m){modo=m;$('inicio').hidden=m!=='inicio';$('sala').hidden=m!=='sala';$('hud').hidden=m!=='carrera';$('fin').hidden=m!=='fin';if(m!=='carrera')aviso('');if(m==='sala')pSala()}

// Si hay una versión más nueva publicada, recarga sola (solo en la pantalla de inicio)
async function alDia(){if(modo!=='inicio'&&modo!=='sala'||Red.LOCAL||PRUEBA)return;try{const r=await fetch('version.txt?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const v=(await r.text()).trim();
 if(!/^\d+$/.test(v)||+v<=+VER||modo!=='inicio'&&modo!=='sala'||new URLSearchParams(location.search).get('v')===v)return;guard('tri_nom',minom());if(modo==='sala')try{sessionStorage.tri_auto=sala}catch(e){}
 location.replace(location.pathname+'?v='+v+location.hash)}catch(e){}}
alDia();setInterval(()=>{if(modo==='sala')alDia()},45000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)alDia()});

/* ---------- presencia y sala ---------- */
function presencia(){if(!sala)return;Red.env({t:'p',ve:3,pi:demora,nom:minom(),ch,cr:creador?1:0,en:entre,mo:modo,ca:car?car.id:'',fi:car&&car.yo.fin||0})}
setInterval(presencia,1500);
function vivos(){const t=ahora();return[...pares.values()].filter(p=>t-p.visto<7000)}
function lider(){const a=[{id:yo,cr:creador,en:entre,nom:minom(),ch},...vivos()];a.sort((x,y)=>(y.cr?1:0)-(x.cr?1:0)||x.en-y.en||(x.id<y.id?-1:1));return a[0]}
function item(p,cl){const l=document.createElement('li');if(p.id===yo)l.className='yo';l.append(retrato(p.ch,88));const s=document.createElement('span');s.className='n';s.textContent=rot(p)+(p.id===yo?' (vos)':'');l.append(s);return l}
let firma='';
function pSala(){if(modo!=='sala')return;const v=vivos(),a=[{id:yo,nom:minom(),ch},...v.sort((x,y)=>x.en-y.en)],L=lider(),corren=v.some(p=>p.mo==='carrera');
 const viejos=v.filter(p=>p.ve<3).map(rot),f=JSON.stringify([a.map(p=>[p.id,p.nom,p.ch,Math.round((p.id===yo?demora:p.pi||0)/20)]),L.id,corren,Red.ok()>0,viejos]);if(f===firma&&$('lista').children.length)return;firma=f;
 $('lista').replaceChildren(...a.map(p=>{const l=item(p),z=p.id===yo?demora:p.pi;if(z>0){const e=document.createElement('span');e.className='ms';e.textContent=z+' ms';l.append(e)}return l}));
 $('con').textContent=!Red.ok()?'Conectando…':viejos.length?viejos.join(' y ')+(viejos.length>1?' tienen':' tiene')+' una versión vieja del juego. Para verse sin demora, hay que recargar la página.':'';
 const soy=L.id===yo;$('bLargar').hidden=!soy;$('bLargar').disabled=corren;$('bLargar').textContent=a.length>1?'¡Largar!':'Practicar solo';
 $('espera').textContent=corren?'Hay una carrera en curso. Entrás en la próxima.':soy?(a.length>1?'Son '+a.length+'. Largá cuando estén todos.':'Todavía no entró nadie más.'):'Larga '+rot(L)+' cuando estén todos.'}
setInterval(()=>{pSala();if(modo==='fin')pFin()},500);

/* ---------- reloj común: cada celular mide su diferencia de hora con el que larga ---------- */
const rel=new Map();let demora=0,ultPing=0,nPing=0,pingA='';
function desfase(id){const a=rel.get(id);if(!a||!a.length)return null;let b=a[0];for(const q of a)if(q.r<b.r)b=q;return b}
function ping(){if(!sala)return;const L=lider();if(L.id===yo){demora=0;return}if(L.id!==pingA){pingA=L.id;nPing=0}const t=ahora();if(nPing>7&&t-ultPing<2500)return;ultPing=t;nPing++;Red.env({t:'q',a:L.id,c:t})}
setInterval(ping,350);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){rel.clear();nPing=0}});
function medida(id,m){const t=ahora(),r=t-m.c;if(!(r>=0&&r<6000)||!Number.isFinite(m.h))return;let a=rel.get(id);if(!a)rel.set(id,a=[]);a.push({r,o:m.h-(m.c+r/2),t});while(a.length>14||a[0].t<t-90000)a.shift();
 if(id===pingA)demora=Math.round(desfase(id).r/2);
 if(car&&car.de===id&&car.g&&t<car.t0-250)car.t0=car.g-desfase(id).o}
const num=(v,a,b)=>Number.isFinite(v)?lim(v,a,b):a;
Red.conectar(yo,(id,m)=>{
 if(!sala)return;
 if(m.t==='chau'){pares.delete(id);pSala();return}
 if(m.t==='p'){const nuevo=!pares.has(id),p=pares.get(id)||{id};if(nuevo&&pares.size>=24)return;p.visto=ahora();p.nom=String(m.nom||'').slice(0,12);p.ch=PERS.some(x=>x.id===m.ch)?m.ch:'gato';p.cr=!!m.cr;p.en=num(m.en,0,9e15);p.mo=m.mo;p.ca=m.ca;p.ve=m.ve|0;p.pi=num(m.pi,0,9999);pares.set(id,p);
  if(nuevo)setTimeout(presencia,100+Math.random()*400);
  if(car&&m.ca===car.id){const r=rival(id);if(r&&m.fi>0&&!r.fin)llego(r,num(m.fi,1,999999))}
  pSala();return}
 const p=pares.get(id);if(p)p.visto=ahora();
 if(m.t==='q'){if(m.a===yo&&Number.isFinite(m.c))Red.env({t:'s',a:id,c:m.c,h:ahora()});return}
 if(m.t==='s'){if(m.a===yo)medida(id,m);return}
 if(m.t==='largar'){if(car&&car.id===m.r)return;if(!p&&!Array.isArray(m.js))return;if(modo==='carrera'&&car&&!car.yo.fin&&car.t0<ahora())return;
  if(modo==='carrera'&&car&&car.t0>=ahora()&&String(m.r)>car.id)return;
  const df=desfase(id),conG=df&&Number.isFinite(m.g),en=conG?m.g-df.o-ahora():num(m.en,0,6000)-90;
  empezar(String(m.r).slice(0,20),num(m.s,0,2**31),num(en,-3000,6000),(m.js||[]).slice(0,25));car.de=id;car.g=Number.isFinite(m.g)?m.g:0;return}
 if(!car||m.r!==car.id)return;
 if(m.t==='x'){const r=rival(id);if(!r||m.n<r.n)return;r.n=m.n;r.tr=ahora();const nv=Number.isFinite(m.k);
  const q=r.q={d:num(m.d,0,LARGO+400),x:num(m.x,0,W),v:num(m.v,0,900),ob:nv?num(m.o,0,W):num(m.x,0,W),tu:nv?num(m.u,0,2000)/1e3:(m.e===1?.3:0),go:nv?num(m.h,0,2000)/1e3:(m.e===2?.2:0),ai:nv?num(m.i,0,2000)/1e3:0,ca:nv?num(m.ca,900,1200)/1e3:1};
  let f=nv?lim((ahora()-car.t0-Math.max(0,m.k))/1e3,0,1.5):ahora()<car.t0?0:.1;while(f>0){const h=Math.min(f,1/60);fisica(q,h);q.x=mover(q.x,q.ob,h);f-=h}
  if(!r.hay){r.hay=1;r.d=q.d;r.x=q.x;r.ed=r.ex=0}else{r.ed=r.d-q.d;r.ex=r.x-q.x;if(Math.abs(r.ed)>900){r.ed=0;r.d=q.d}}}
 else if(m.t==='bola'){const T=ahora()-car.t0,k=Number.isFinite(m.k)?lim(m.k,T,T+1500):T+380;car.vuelan.push({de:id,a:m.a,i:Math.min(T,k-1),k});if(m.a===yo){const c=car;setTimeout(()=>car===c&&meDieron(id),k-T)}}
 else if(m.t==='tiro'){if([m.k,m.x,m.d,m.v].every(Number.isFinite)&&car.tiros.length<40){const T=ahora()-car.t0;if(T-m.k<VIDA*1e3){const d0=num(m.d,0,LARGO);car.tiros.push({id:String(m.b).slice(0,20),de:id,k:Math.min(m.k,T),x:num(m.x,0,W),d0,v:num(m.v,300,1300),p:d0})}}}
 else if(m.t==='pego'){car.tiros=car.tiros.filter(b=>b.id!==m.b);if(m.de===yo){const r=rival(id);if(r)leDi(r)}}
 else if(m.t==='fin'){const r=rival(id);if(r&&!r.fin)llego(r,num(m.ti,1,999999))}
});
function rival(id){let r=car.riv.get(id);if(!r){const p=pares.get(id);if(!p||p.ca!==car.id&&!car.js.some(j=>j[0]===id))return null;r=nuevoRiv(id,p.nom,p.ch);}return r}
function nuevoRiv(id,nom,c){const r={id,nom,ch:c,d:0,x:180,rd:0,rx:180,v:0,e:0,n:0,tr:0,fin:0,col:COL[(car.riv.size+1)%COL.length]};car.riv.set(id,r);barra();return r}

/* ---------- largada ---------- */
function largar(){audio();const v=vivos(),r=Date.now().toString(36)+yo.slice(0,3),s=Math.random()*2**31|0,js=[[yo,minom(),ch],...v.map(p=>[p.id,p.nom,p.ch])],t0=ahora()+3800;
 const e=()=>Red.env({t:'largar',r,s,en:Math.max(0,Math.round(t0-ahora())),g:t0,js});e();[250,600,1100,1800].forEach(d=>setTimeout(e,d));
 empezar(r,s,3800,js)}
$('bLargar').onclick=largar;$('bRev').onclick=largar;$('bSala').onclick=()=>{car=null;ver('sala');presencia()};

function pista(s){const R=rnd(s),o=[];const xs=[50,115,180,245,310];let y=900,i=0;
 while(y<LARGO-500){const pr=y/LARGO,k=R();const ord=xs.slice().sort(()=>R()-.5),j=()=>(R()-.5)*26;
  if(k<.13)o.push({k:'rampa',x:lim(ord[0],70,290),y});
  else{const c=k<.45-pr*.2?1:k<.93-pr*.13?2:3;let puesto=0;
   for(let q=0;q<c;q++){const z=R();if(z<.22&&!puesto&&c<3){o.push({k:'tronco',x:lim(ord[q],85,275),y:y+j()});puesto=1}else o.push({k:z<.68?'pino':'roca',x:ord[q]+j()*.6,y:y+j()})}
   if(R()<.62)o.push({k:R()<.62?'regalo':'bola',x:ord[4],y:y+(R()-.5)*50})}
  y+=205-pr*55+R()*55;i++}
 o.sort((a,b)=>a.y-b.y);o.forEach((a,i)=>a.i=i);return o}

function empezar(id,s,en,js){audio();
 js=js.filter(j=>Array.isArray(j)&&typeof j[0]==='string').map(j=>[j[0],String(j[1]||'').slice(0,12),PERS.some(p=>p.id===j[2])?j[2]:'gato']);
 car={id,s,t0:ahora()+en,js,riv:new Map(),obs:pista(s),usado:new Set(),vuelan:[],tiros:[],part:[],conf:[],cuenta:9,solo:js.length<2,
  yo:{id:yo,nom:minom(),ch,d:0,x:180,obj:180,v:0,turbo:0,golpe:0,inm:0,aire:0,mareo:0,nT:1,nB:0,fin:0,col:COL[0],rot:0}};
 const mi=Math.max(0,js.findIndex(j=>j[0]===yo));car.yo.col=COL[mi%COL.length];
 js.forEach((j,i)=>{if(j[0]===yo)return;const r=nuevoRiv(j[0],j[1],j[2]);r.col=COL[i%COL.length];r.x=r.rx=60+240*(i/(Math.max(1,js.length-1)))});
 car.yo.x=car.yo.obj=js.length>1?60+240*(mi/(js.length-1)):180;
 if(car.solo){PERS.filter(p=>p.id!==ch).sort(()=>Math.random()-.5).slice(0,3).forEach((p,i)=>{const r=nuevoRiv('bot'+i,p.n,p.id);r.bot=.86+i*.045+Math.random()*.03;r.x=r.rx=[60,270,120][i];r.hay=1;r.col=COL[i+1]})}
 ver('carrera');barra();botones();presencia();despierto()}

function barra(){if(!car)return;const a=[...car.riv.values(),car.yo];$('barra').replaceChildren(...a.map(r=>{r.ic=retrato(r.ch,80);return r.ic}))}
function botones(){const y=car.yo;$('nTurbo').textContent=y.nT;$('nBola').textContent=y.nB;$('bTurbo').classList.toggle('vacio',!y.nT);$('bBola').classList.toggle('vacio',!y.nB)}
let avT=0;function aviso(t,ms,gr){clearTimeout(avT);const a=$('aviso');a.textContent=t;a.className=gr?'gr':'';if(ms)avT=setTimeout(()=>a.textContent='',ms)}

/* ---------- controles ---------- */
const cv=$('c'),g=cv.getContext('2d');let esc=1,vw=W,vh=640,ox=0,dedo=null,tec=0;
function medir(){const d=Math.min(devicePixelRatio||1,2),w=innerWidth,h=innerHeight;cv.width=w*d;cv.height=h*d;const e=Math.min(w/W,h/520);esc=e*d;vw=w/e;vh=h/e;ox=(vw-W)/2;cv._e=e}
addEventListener('resize',medir);medir();
cv.addEventListener('pointerdown',e=>{audio();if(modo!=='carrera'||dedo)return;dedo={id:e.pointerId,x:e.clientX};e.preventDefault()});
addEventListener('pointermove',e=>{if(!dedo||dedo.id!==e.pointerId||!car)return;car.yo.obj=lim(car.yo.obj+(e.clientX-dedo.x)/cv._e*1.45,24,W-24);dedo.x=e.clientX});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(dedo&&dedo.id===e.pointerId)dedo=null});
addEventListener('keydown',e=>{if(modo!=='carrera'||e.repeat)return;if(e.key==='ArrowLeft')tec=-1;else if(e.key==='ArrowRight')tec=1;else if(e.key===' '||e.key==='ArrowDown'){turbo();e.preventDefault()}else if(e.key==='x'||e.key==='ArrowUp')tirar()});
addEventListener('keyup',e=>{if(e.key==='ArrowLeft'&&tec<0||e.key==='ArrowRight'&&tec>0)tec=0});
$('bTurbo').addEventListener('pointerdown',e=>{e.preventDefault();turbo()});$('bBola').addEventListener('pointerdown',e=>{e.preventDefault();tirar()});
document.addEventListener('contextmenu',e=>{if(modo==='carrera')e.preventDefault()});
document.addEventListener('touchmove',e=>{if(modo==='carrera')e.preventDefault()},{passive:false});
function turbo(){const y=car&&car.yo;if(!y||y.fin||!y.nT||ahora()<car.t0)return;y.nT--;y.turbo=1.5;urge=1;y.golpe=0;son.turbo();vib(30);botones()}
// La bola sale recta. Decide si pegó el celular del que la recibe, con la hora común de la carrera, y avisa a todos.
function tirar(){const y=car&&car.yo;if(!y||y.fin||!y.nB||ahora()<car.t0)return;y.nB--;botones();son.bola();
 const b={id:yo+(car.nt=(car.nt||0)+1),de:yo,k:ahora()-car.t0,x:y.x,d0:y.d+34,v:Math.max(y.v,VB)+560};car.tiros.push({...b,p:b.d0});
 if(!car.solo)Red.env({t:'tiro',r:car.id,b:b.id,k:Math.round(b.k),x:Math.round(b.x),d:Math.round(b.d0),v:Math.round(b.v)})}
const VIDA=1.15;
function tiros(){const y=car.yo,T=ahora()-car.t0;
 for(const b of car.tiros){const e=(T-b.k)/1e3,p=b.d0+b.v*Math.min(e,VIDA),de=b.p;b.p=p;if(e>VIDA){b.fin=1;continue}
  const cruza=(d,x,m)=>de-24<=d&&p+24>=d&&Math.abs(x-b.x)<m;
  if(b.de!==yo&&!y.fin&&y.aire<=0&&ahora()>=(y.inmB||0)&&cruza(y.d,y.x,34)){b.fin=1;Red.env({t:'pego',r:car.id,b:b.id,de:b.de});meDieron(b.de);continue}
  for(const r of car.riv.values()){if(r.id===b.de||r.fin||r.ai>0||!cruza(r.d,r.x,r.bot?34:28))continue;b.fin=1;chispa(b.x,r.d,12,'#fff');if(r.bot){r.golpe=1.3;leDi(r)}break}}
 car.tiros=car.tiros.filter(b=>!b.fin)}
function leDi(r){son.splat();aviso('¡Le diste a '+rot(r)+'!',1000)}
function meDieron(de){const y=car&&car.yo;if(!y||y.fin||ahora()<y.inmB)return;y.inmB=ahora()+3500;y.golpe=1;y.turbo=0;y.v=Math.min(y.v,120);urge=1;y.mareo=1.5;son.splat();vib([60,40,60]);const r=car.riv.get(de);aviso(r?'¡Te tiró '+rot(r)+'!':'¡Bolazo!',1200);chispa(y.x,y.d,14,'#fff')}
function chispa(x,d,n,c){for(let i=0;i<n;i++)car.part.push({x,d,vx:(Math.random()-.5)*230,vd:(Math.random()-.5)*230,t:.6,c})}

/* ---------- simulación ---------- */
let envT=0,urge=0;
function fisica(o,dt){const m=o.go>0?95:o.tu>0?VT:VB*o.ca;o.v+=(m-o.v)*(1-Math.exp(-dt*(m>o.v?2.6:6)));o.tu-=dt;o.go-=dt;o.ai-=dt;o.d+=o.v*dt}
const mover=(x,ob,dt)=>lim(x+lim(ob-x,-620*dt,620*dt)*(1-Math.exp(-dt*22))/(1-Math.exp(-.35)),24,W-24);
function paso(dt,t){const y=car.yo,c=(t-car.t0)/1000;
 if(c<0){const k=Math.ceil(-c);if(k!==car.cuenta){car.cuenta=k;if(k<=3){aviso(String(k),0,1);son.cuenta()}else aviso('Deslizá para manejar')}}
 else{if(car.cuenta!==0){car.cuenta=0;aviso('¡Ya!',800,1);son.ya();vib(80)}
  if(!y.fin){
   if(tec)y.obj=lim(y.obj+tec*330*dt,24,W-24);
   const px=y.x;y.x=mover(y.x,y.obj,dt);y.rot+=(lim((px-y.x)/dt/900,-.35,.35)-y.rot)*.2;
   let max=0;for(const r of car.riv.values())if(r.d>max)max=r.d;
   y.ca=1+lim((max-y.d)/9000,0,.12);const m=y.golpe>0?95:y.turbo>0?VT:VB*y.ca;
   y.v+=(m-y.v)*(1-Math.exp(-dt*(m>y.v?2.6:6)));y.turbo-=dt;y.golpe-=dt;y.inm-=dt;y.mareo-=dt;y.aire-=dt;
   const d0=y.d;y.d+=y.v*dt;
   for(const o of car.obs){if(o.y<d0-40)continue;if(o.y>y.d+40)break;if(car.usado.has(o.i))continue;const dx=Math.abs(o.x-y.x),dy=Math.abs(o.y-y.d);
    if(o.k==='regalo'||o.k==='bola'){if(dx<34&&dy<30){car.usado.add(o.i);if(o.k==='regalo')y.nT=Math.min(3,y.nT+1);else y.nB=Math.min(3,y.nB+1);son.regalo();botones();chispa(o.x,o.y,8,'#ffd35a')}}
    else if(o.k==='rampa'){if(dx<40&&dy<20&&y.aire<=0){car.usado.add(o.i);y.aire=.95;y.v=Math.max(y.v,460);urge=1;son.salto();vib(20)}}
    else if(y.aire<=0&&y.inm<=0&&dx<(o.k==='tronco'?43:o.k==='roca'?29:25)&&dy<15){car.usado.add(o.i);
     if(y.turbo>0&&o.k==='pino'){y.turbo=0}else y.turbo=0;
     y.golpe=.55;y.v=60;y.inm=1.5;urge=1;son.choque();vib(120);chispa(y.x,y.d,14,'#fff');car.temb=.3}}
   if(y.d>=LARGO){y.fin=Math.max(1,Math.round(t-car.t0));y.d=LARGO;Red.env({t:'fin',r:car.id,ti:y.fin});presencia();aviso('¡Llegaste!',1500);[523,659,784,1047].forEach((f,i)=>nota(f,.35,i*.12,'triangle',.16));for(let i=0;i<90;i++)car.conf.push({x:Math.random()*W,y:-Math.random()*300,v:120+Math.random()*160,c:COL[i%10],r:Math.random()*6});
    const id=car.id;setTimeout(()=>{if(car&&car.id===id&&modo==='carrera'){ver('fin');firF='';pFin()}},1900)}
  }else y.d=Math.min(LARGO+95,y.d+150*dt);
  for(const r of car.riv.values()){
   if(r.bot){if(r.fin){r.d=Math.min(LARGO+120,r.d+150*dt);continue}r.golpe=(r.golpe||0)-dt;const m=r.golpe>0?95:VB*(r.bot+.1*Math.sin(c*.7+r.bot*40));r.v+=(m-r.v)*(1-Math.exp(-dt*3));r.d+=r.v*dt;r.e=r.golpe>0?2:0;
    if(!(r.ct>0)){r.ct=.7+Math.random();r.rx=40+Math.random()*280}r.ct-=dt;for(const o of car.obs)if(o.y>r.d&&o.y<r.d+110&&Math.abs(o.x-r.rx)<45&&/pino|roca|tronco/.test(o.k)){r.rx=o.x>180?o.x-75:o.x+75;break}
    r.x+=(r.rx-r.x)*(1-Math.exp(-dt*5));if(r.d>=LARGO)llego(r,Math.round(t-car.t0));continue}
   if(r.fin){r.d=Math.min(LARGO+120,Math.max(r.d,LARGO-60)+150*dt);r.e=0;r.ai=0;continue}
   if(!r.hay)continue;const q=r.q;if(t-r.tr<2500){fisica(q,dt);q.d=Math.min(q.d,LARGO-2);q.x=mover(q.x,q.ob,dt)}
   r.ed*=Math.exp(-dt*9);r.ex*=Math.exp(-dt*10);r.d=Math.max(r.d,Math.min(LARGO-2,q.d+r.ed));r.x=q.x+r.ex;r.e=q.go>0?2:q.ai>0?3:q.tu>0?1:0;r.ai=q.ai}
 }
 if((t-envT>(car.riv.size>6?170:115)||urge&&t-envT>25)&&!car.solo&&!y.fin){envT=t;urge=0;const p=z=>Math.max(0,Math.round(z*1000));Red.env({t:'x',r:car.id,k:Math.round(t-car.t0),d:Math.round(y.d),x:Math.round(y.x),o:Math.round(y.obj),v:c<0?0:Math.round(y.v),u:p(y.turbo),h:p(y.golpe),i:p(y.aire),ca:p(y.ca||1),e:y.golpe>0?2:y.aire>0?3:y.turbo>0?1:0})}
}
function llego(r,ti){r.fin=ti;if(modo==='carrera'&&!car.yo.fin)aviso('Llegó '+rot(r),1100)}
function orden(){return[...car.riv.values(),car.yo].sort((a,b)=>(a.fin||1e9)-(b.fin||1e9)||b.d-a.d)}
let firF='';
function pFin(){if(!car)return;const o=orden(),L=lider(),v=new Set(vivos().map(p=>p.id)),faltan=o.filter(r=>!r.fin&&(r.bot||v.has(r.id))).length;
 const f=o.map(r=>r.id+r.fin+v.has(r.id)).join()+L.id+faltan;if(f===firF)return;firF=f;
 const i=o.indexOf(car.yo);$('finT').textContent=i===0?'¡Ganaste!':i===1?'¡Segundo puesto!':i===2?'¡Tercer puesto!':'Llegaste en el puesto '+(i+1);
 $('res').replaceChildren(...o.map((r,k)=>{const l=item(r);const p=document.createElement('span');p.className='p';p.textContent=r.fin?(['🥇','🥈','🥉'][k]||k+1):'·';l.prepend(p);const t=document.createElement('span');t.className='t';t.textContent=r.fin?(r.fin/1000).toFixed(2).replace('.',',')+' s':r.bot||v.has(r.id)?'corriendo…':'se fue';l.append(t);return l}));
 const soy=L.id===yo;$('bRev').hidden=!soy;$('bRev').disabled=faltan>0&&!car.solo;$('espera2').textContent=soy?(faltan&&!car.solo?'Esperá a que lleguen todos.':''):rot(L)+' larga la revancha.'}

/* ---------- dibujo ---------- */
const copos=[...Array(46)].map(()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*2.2,v:.05+Math.random()*.09}));
let demo=0;
function dibujar(t,dt){
 g.setTransform(esc,0,0,esc,0,0);g.fillStyle='#e9f1fb';g.fillRect(0,0,vw,vh);
 const y=car&&(modo==='carrera'||modo==='fin')?car.yo:null;demo+=dt*70;const cam=y?y.d-vh*PY:demo;
 g.save();g.translate(ox,0);if(car&&car.temb>0){car.temb-=dt;g.translate((Math.random()-.5)*9,(Math.random()-.5)*9)}
 // surcos
 g.fillStyle='#f8fbff';g.fillRect(0,-10,W,vh+20);g.strokeStyle='#dbe7f6';g.lineWidth=3;g.lineCap='round';
 for(let i=Math.floor(cam/90)-1;i<(cam+vh)/90+1;i++){const s=(i*137%W+W)%W,yy=i*90-cam;g.beginPath();g.moveTo(s,yy);g.quadraticCurveTo(s+22,yy+7,s+46,yy);g.stroke()}
 if(y){const Y=d=>d-cam;
  franja(Y(60),0);franja(Y(LARGO),1);
  for(const o of car.obs){const yy=Y(o.y);if(yy<-60)continue;if(yy>vh+60)break;if(car.usado.has(o.i)&&(o.k==='regalo'||o.k==='bola'))continue;
   if(o.k==='rampa')rampa(g,o.x,yy);else if(o.k==='regalo')regalo(g,o.x,yy,t/1000,o.i);else if(o.k==='bola')bola(g,o.x,yy,t/1000)}
  if(Y(LARGO)<vh+20)arbol(180,Y(LARGO)+345,t);
  const cosas=[];for(const o of car.obs){const yy=Y(o.y);if(yy>-60&&yy<vh+60&&/pino|roca|tronco/.test(o.k))cosas.push([o.y,()=>o.k==='pino'?pino(g,o.x,yy+8,1.05):o.k==='roca'?roca(g,o.x,yy):tronco(g,o.x,yy)])}
  for(const r of car.riv.values()){const yy=Y(r.d);if(yy<-70||yy>vh+70||!r.hay&&car.cuenta===0)continue;cosas.push([r.d-1,()=>{const a=r.ai>0?Math.sin((1-lim(r.ai/.95,0,1))*Math.PI)*46*.86:r.e===3?18:0;g.globalAlpha=.9;if(r.e===1)estela(r.x,yy);el(g,r.x,yy+30,22,6,'#a9bfdf');trineo(g,r.ch,r.col,r.x,yy-a,.86,r.e===2?Math.sin(t/60)*.4:0);g.globalAlpha=1;etiqueta(rot(r),r.x,yy-a-52)}])}
  cosas.push([y.d,()=>{const yy=Y(y.d),h=y.aire>0?Math.sin((1-y.aire/.95)*Math.PI)*46:0;if(y.turbo>0)estela(y.x,yy);el(g,y.x,yy+31,24-h*.15,7,'#a9bfdf');g.globalAlpha=y.inm>0&&y.golpe<=0&&(t/90|0)%2?.55:1;trineo(g,y.ch,y.col,y.x,yy-h,1+h/220,y.golpe>0?Math.sin(t/50)*.45:y.rot);g.globalAlpha=1}]);
  cosas.sort((a,b)=>a[0]-b[0]).forEach(c=>c[1]());
  for(const v of car.vuelan){v.t=(t-car.t0-v.i)/(v.k-v.i);const a=v.de===yo?y:car.riv.get(v.de),b=v.a===yo?y:car.riv.get(v.a);if(!a||!b||v.t>=1)continue;const k=Math.max(0,v.t);bola(g,a.x+(b.x-a.x)*k,Y(a.d+(b.d-a.d)*k)-Math.sin(k*3.14)*60,0,10)}
  for(const b of car.tiros){const yy=Y(b.p);el(g,b.x,yy+16,9,3,'#a9bfdf');bola(g,b.x,yy,0,11)}
  car.vuelan=car.vuelan.filter(v=>v.t<1);
  for(const p of car.part){p.t-=dt;p.x+=p.vx*dt;p.d+=p.vd*dt;el(g,p.x,Y(p.d),4*Math.max(0,p.t/.6)+1,4*Math.max(0,p.t/.6)+1,p.c==='#fff'?'#9cc3ec':p.c)}car.part=car.part.filter(p=>p.t>0)}
 g.restore();
 // bosque a los costados
 for(let i=Math.floor(cam/74)-1;i<(cam+vh)/74+2;i++){const h=Math.abs(Math.sin(i*91.7))*10;for(let k=0;k<=ox/44;k++){pino(g,ox-10-k*46-h,i*74-cam+(k%2)*36,.95);pino(g,ox+W+10+k*46+h,i*74-cam+18+(k%2)*36,.95)}}
 if(!y){g.fillStyle='rgba(13,34,68,.72)';g.fillRect(0,0,vw,vh)}
 g.fillStyle=y?'#b5cdec':'#fff';for(const c of copos){c.y+=c.v*dt*(y?2:1);if(c.y>1)c.y-=1;g.beginPath();g.arc((c.x+Math.sin(t/1900+c.r*9)*.02)*vw,c.y*vh,c.r,0,7);g.fill()}
 if(y&&y.mareo>0){g.globalAlpha=Math.min(1,y.mareo);for(const[a,b,r]of[[.25,.5,62],[.72,.62,78],[.5,.85,55],[.85,.4,40]]){el(g,vw*a,vh*b,r,r*.86,'#cfe0f5');el(g,vw*a-4,vh*b-5,r*.9,r*.76,'#fff')}g.globalAlpha=1}
 if(car&&y)for(const c of car.conf){c.y+=c.v*dt;c.r+=dt*5;g.save();g.translate(ox+c.x,c.y);g.rotate(c.r);g.fillStyle=c.c;g.fillRect(-4,-6,8,12);g.restore()}
}
function franja(y,fin){if(y<-40||y>vh+40)return;const n=18,w=W/n;for(let i=0;i<n;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?(fin?'#17315c':'#c4262e'):'#fff';g.fillRect(i*w,y+j*w-w,w,w)}g.font='700 20px "Trebuchet MS",sans-serif';g.textAlign='center';g.lineWidth=6;g.strokeStyle='#fff';g.fillStyle=fin?'#17315c':'#c4262e';const s=fin?'LLEGADA':'LARGADA';g.strokeText(s,W/2,y+42);g.fillText(s,W/2,y+42)}
function arbol(x,y,t){el(g,x,y+4,95,14,'#a9bfdf');g.fillStyle='#6b4a2f';g.fillRect(x-13,y-24,26,28);[[0,92,70],[-48,72,62],[-92,52,56]].forEach(([d,w,h])=>pol(g,[[x-w,y-20+d],[x+w,y-20+d],[x,y-20+d-h]],'#1c7a4d'));const L=[[-62,-28],[-28,-34],[8,-26],[44,-32],[-44,-78],[-8,-72],[30,-80],[-24,-124],[14,-120],[0,-150]];L.forEach((p,i)=>el(g,x+p[0],y+p[1],6,6,(Math.floor(t/350)+i)%3?COL[[0,2,4,5][i%4]]:'#ffd35a'));g.save();g.translate(x,y-172);g.beginPath();for(let i=0;i<10;i++){const r=i%2?8:19,a=i*Math.PI/5-Math.PI/2;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fillStyle='#ffd35a';g.fill();g.restore()}
function estela(x,y){for(let i=0;i<5;i++){const h=20+Math.random()*32;lin(g,[[x-20+i*10,y-34],[x-20+i*10,y-34-h]],i%2?'#ffd35a':'#e08a00',5)}}
function etiqueta(s,x,y){g.font='700 13px "Trebuchet MS",sans-serif';g.textAlign='center';g.lineWidth=4;g.lineJoin='round';g.strokeStyle='#fff';g.strokeText(s,x,y);g.fillStyle='#17315c';g.fillText(s,x,y)}

let ult=ahora(),hudT=0;
function cuadro(){const t=ahora();let dt=Math.min(.5,(t-ult)/1000);ult=t;
 if(car&&(modo==='carrera'||modo==='fin')){let q=dt;while(q>0){const p=Math.min(q,1/60);paso(p,t);q-=p}
  if(t-hudT>140&&modo==='carrera'){hudT=t;const o=orden();$('pos').textContent=car.cuenta===0?(o.indexOf(car.yo)+1)+'º de '+o.length:'';for(const r of o)if(r.ic)r.ic.style.left=lim(r.d/LARGO,0,1)*100+'%'}
  if(car.cuenta===0)tiros();musica()}
 dibujar(t,Math.min(dt,.05));requestAnimationFrame(cuadro)}
requestAnimationFrame(cuadro);
// Vuelve sola a la sala después de actualizarse
try{const a=sessionStorage.tri_auto;delete sessionStorage.tri_auto;if(a&&a===codUrl)entrar(a,guard('tri_cre')===a)}catch(e){}
if(Red.LOCAL||PRUEBA)window.__t={get car(){return car},get modo(){return modo},pares};
