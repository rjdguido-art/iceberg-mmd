// Mapa de referencias tipo grafo. Los datos vienen cifrados en datos.js y se abren con la clave del link.
{
const $=i=>document.getElementById(i),mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const COL={'Gente':'#f4ece6','Frases':'#ffe14d','El server':'#6fe3f5','Nicaragua Twt':'#ff8fd6','Momentos':'#86ee74','Elecciones y peleas':'#ffb04d','Emojis':'#c3adff','Deacapoints':'#ff8a78'};
const color=c=>COL[c]||'#cfd8dc',KEY='mapa-mmd-clave',calma=matchMedia('(prefers-reduced-motion: reduce)');
const norm=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),veces=n=>n==null?'':n+(n===1?' vez':' veces');
const MIN=[0,2,5,10,20,50,100];

// ---------- entrar ----------
const b64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function abrir(k){
  const key=await crypto.subtle.importKey('raw',b64(k),'AES-GCM',false,['decrypt']);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(MAPA.iv)},key,b64(MAPA.ct))));
}
const sacar=s=>(s.trim().split('#').pop().match(/[\w-]{22}/)||[''])[0];
async function entrar(k,avisa){
  if(k)try{const d=await abrir(k);try{localStorage.setItem(KEY,k)}catch{}$('puerta').hidden=true;armar(d);return}catch{}
  $('puerta').hidden=false;$('panel').hidden=$('abrir').hidden=true;if(avisa)$('mal').textContent='Esa clave no abre el mapa. Pedí el link completo en el server.';
}
$('puerta').onsubmit=e=>{e.preventDefault();entrar(sacar($('llave').value),true)};
let guardada='';try{guardada=localStorage.getItem(KEY)||''}catch{}
entrar(sacar(location.hash)||guardada,false);

// ---------- mapa ----------
function armar(D){
$('panel').hidden=$('abrir').hidden=false;
const cv=$('lienzo'),g=cv.getContext('2d'),N=[],E=[],P=new Map();
const total=new Map();D.refs.forEach(r=>total.set(r.q,(total.get(r.q)||0)+1));
// personas en circulo, sus referencias alrededor
const gente=D.gente.filter(p=>total.get(p.n)).sort((a,b)=>total.get(b.n)-total.get(a.n));
gente.forEach((p,i)=>{
  const n={p:1,t:p.n,a:p.a,k:total.get(p.n),r:20+Math.sqrt(total.get(p.n))*3.6,x:Math.cos(i*2.4)*190*Math.sqrt(i+.3),y:Math.sin(i*2.4)*150*Math.sqrt(i+.3),vx:0,vy:0,fa:Math.random()*6.28,w:.25+Math.random()*.2,on:true};
  const im=new Image;im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=176;const q=c.getContext('2d');q.beginPath();q.arc(88,88,88,0,7);q.clip();q.drawImage(im,0,0,176,176);n.c=c};im.src=p.a;
  P.set(p.n,n);N.push(n);
});
D.refs.forEach((r,i)=>{
  const o=P.get(r.q),a=i*2.399,n={...r,dueno:o,r:4.5+Math.min(17,Math.sqrt(r.v||1)*.62),x:(o?o.x:0)+Math.cos(a)*70,y:(o?o.y:0)+Math.sin(a)*70,vx:0,vy:0,fa:Math.random()*6.28,w:.35+Math.random()*.45,on:true,b:norm(r.t+' '+r.d+' '+r.q)};
  N.push(n);if(o)E.push({a:o,b:n,l:0});r.m.forEach(m=>P.get(m)&&E.push({a:P.get(m),b:n,l:1}));
});
const vec=new Map(N.map(n=>[n,new Set]));E.forEach(e=>{vec.get(e.a).add(e.b);vec.get(e.b).add(e.a)});

// ---------- filtros ----------
const quien=new Set(),fuera=new Set();let q='',hal=null,sel=null,hover=null,alfa=1,aire=1;
function filtrar(calienta=true){
  const min=MIN[$('min').value],l=$('lazos').checked;
  for(const n of N)if(!n.p)n.on=(!quien.size||quien.has(n.q))&&!fuera.has(n.c)&&(!min||(n.v||0)>=min);
  for(const n of P.values()){const uso=[...vec.get(n)].some(v=>v.on&&(v.q===n.t||l));n.on=quien.size?quien.has(n.t)||(l&&uso):uso}
  q=norm($('q').value.trim());hal=q?new Set(N.filter(n=>n.on&&(n.p?norm(n.t).includes(q):n.b.includes(q)))):null;
  const v=N.filter(n=>!n.p&&n.on),h=hal?[...hal]:[];
  $('cuenta').textContent=hal?(h.length===1?'1 resultado':h.length+' resultados'):v.length===D.refs.length?v.length+' referencias':v.length+' de '+D.refs.length+' referencias';
  $('mino').textContent=min?min+' o más':'todas';
  $('res').hidden=!hal;$('filtros').hidden=!!hal;
  $('res').replaceChildren(...h.sort((a,b)=>(b.p||0)-(a.p||0)||(b.v||0)-(a.v||0)).slice(0,60).map(n=>{const li=mk('li');li.append(fila(n));return li}));
  if(sel&&!sel.on)mostrar(null);if(calienta)alfa=Math.max(alfa,.6);
}
function fila(n){const b=mk('button');const d=mk('span','punto');d.style.background=n.p?'#ff5a3c':color(n.c);b.append(d,mk('span','',n.t),mk('small','',n.p?n.k+(n.k===1?' referencia':' referencias'):veces(n.v)));b.onclick=()=>ir(n);return b}
gente.forEach(p=>{const b=mk('button'),i=mk('img');i.src=p.a;i.alt='';b.append(i,p.n,mk('small','',total.get(p.n)));b.setAttribute('aria-pressed','false');
  b.onclick=()=>{quien.has(p.n)?quien.delete(p.n):quien.add(p.n);b.setAttribute('aria-pressed',quien.has(p.n));filtrar();sigue=true;encuadrar()};$('gente').append(b)});
[...new Set(D.refs.map(r=>r.c))].forEach(c=>{const b=mk('button'),d=mk('span','punto');d.style.background=color(c);b.append(d,c);b.setAttribute('aria-pressed','true');
  b.onclick=()=>{fuera.has(c)?fuera.delete(c):fuera.add(c);b.setAttribute('aria-pressed',!fuera.has(c));filtrar();sigue=true};$('cats').append(b)});
$('q').oninput=()=>filtrar(false);$('min').oninput=$('lazos').onchange=()=>{filtrar();sigue=true};
$('q').onkeydown=e=>{if(e.key==='Enter'&&hal?.size){e.preventDefault();$('res').querySelector('button')?.click()}};
$('aire').oninput=()=>{aire=$('aire').value/100;alfa=1;sigue=true};
$('centrar').onclick=()=>{sigue=true;encuadrar()};
$('limpiar').onclick=()=>{quien.clear();fuera.clear();$('min').value=0;$('q').value='';document.querySelectorAll('#gente button').forEach(b=>b.setAttribute('aria-pressed','false'));document.querySelectorAll('#cats button').forEach(b=>b.setAttribute('aria-pressed','true'));mostrar(null);filtrar();sigue=true;encuadrar()};
$('abrir').onclick=()=>{const s=document.body.classList.toggle('solo');$('abrir').textContent=s?'Buscar y filtrar':'Ocultar panel';$('abrir').setAttribute('aria-expanded',!s);if(!sel){sigue=true;encuadrar()}};

// ---------- ficha ----------
const chapa=n=>{const b=mk('button','quien'),i=mk('img');i.src=n.a;i.alt='';b.append(i,n.t);b.onclick=()=>ir(n);return b};
function mostrar(n){
  sel=n;$('ficha').hidden=!n;const c=$('cuerpo');c.replaceChildren();if(!n)return;
  if(n.p){
    const h=mk('div','cara'),i=mk('img'),d=mk('div');i.src=n.a;i.alt='Foto de '+n.t;d.append(mk('h3','',n.t),mk('span','meta',n.k+(n.k===1?' referencia':' referencias')));h.append(i,d);c.append(h);
    const L=(t,l)=>{if(!l.length)return;const u=mk('ul','lista');l.sort((a,b)=>(b.v||0)-(a.v||0)).forEach(r=>{const li=mk('li');li.append(fila(r));u.append(li)});c.append(mk('h4','',t),u)};
    L('Las dijo primero',D2.filter(r=>r.q===n.t));L('Donde lo mencionan',D2.filter(r=>r.m.includes(n.t)));
  }else{
    const h=mk('h3','',n.t);h.style.color=color(n.c);c.append(h);if(n.d)c.append(mk('p','',n.d));
    c.append(mk('p','meta',[n.c,n.f,veces(n.v)].filter(Boolean).join(' · ')));
    if(n.dueno)c.append(mk('h4','','La dijo primero'),chapa(n.dueno));
    const m=n.m.map(x=>P.get(x)).filter(Boolean);if(m.length)c.append(mk('h4','','También salen'),...m.map(chapa));
  }
  $('ficha').scrollTop=0;
}
const D2=N.filter(n=>!n.p);
$('cerrar').onclick=()=>mostrar(null);
function ir(n){if(!n.on){$('limpiar').click()}sigue=false;mostrar(n);const z=Math.max(cam.z,n.p?1.1:1.5);vuelo={x:n.x,y:n.y,z,...hueco()}}

// ---------- camara ----------
let sigue=false,tic=0,W=0,H=0,dpr=1,cam={x:0,y:0,z:.5},vuelo=null;
const hueco=()=>{const m=innerWidth<=700,ab=!document.body.classList.contains('solo'),f=!$('ficha').hidden;return m?{ox:0,oy:ab||f?-H*.24:0}:{ox:((ab?312:0)-(f?332:0))/2,oy:0}};
let des={ox:0,oy:0};
function tam(){dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr}
addEventListener('resize',tam);tam();
function encuadrar(ya){
  const v=N.filter(n=>n.on);if(!v.length)return;let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const n of v){a=Math.min(a,n.x-n.r);b=Math.min(b,n.y-n.r);c=Math.max(c,n.x+n.r);d=Math.max(d,n.y+n.r)}
  const o=hueco(),m=innerWidth<=700,w=W-Math.abs(o.ox)*2-60,h=(m&&o.oy?H*.5:H)-90;
  vuelo={x:(a+c)/2,y:(b+d)/2,z:Math.max(.1,Math.min(1.5,w/(c-a),h/(d-b))),...o};if(ya){cam={x:vuelo.x,y:vuelo.y,z:vuelo.z};des={ox:o.ox,oy:o.oy};vuelo=null}
}
const mundo=(x,y)=>({x:(x-W/2-des.ox)/cam.z+cam.x,y:(y-H/2-des.oy)/cam.z+cam.y});

// ---------- fuerzas ----------
function paso(){
  const v=N.filter(n=>n.on),l=$('lazos').checked,k=alfa,A2=aire*aire;
  for(let i=0;i<v.length;i++){const a=v[i];
    for(let j=i+1;j<v.length;j++){const b=v[j],pp=a.p&&b.p;let dx=b.x-a.x,dy=b.y-a.y,d=dx*dx+dy*dy;if(!pp&&d>90000*A2)continue;if(d<1){dx=Math.random()-.5;dy=Math.random()-.5;d=1}
      const s=Math.sqrt(d),min=(a.r+b.r+(pp?70:12))*aire,suyo=a===b.dueno||b===a.dueno,primos=!a.p&&!b.p&&a.dueno===b.dueno;
      let f=(pp?(26000+a.k*b.k*420):a.p||b.p?(suyo?700:7000):primos?760:1900)*A2/d;if(s<min)f+=(min-s)*.3;f*=k/s;dx*=f;dy*=f;
      const ma=a.p?.5:1,mb=b.p?.5:1;a.vx-=dx*ma;a.vy-=dy*ma;b.vx+=dx*mb;b.vy+=dy*mb}
    a.vx-=a.x*(a.p?.011:.002)*k;a.vy-=a.y*(a.p?.0145:.0026)*k}
  for(const e of E){if(!e.a.on||!e.b.on||(e.l&&!l))continue;const dx=e.b.x-e.a.x,dy=e.b.y-e.a.y,s=Math.hypot(dx,dy)||1,L=(e.l?300:e.a.r+30+Math.sqrt(e.a.k)*15)*aire;if(e.l&&s<L)continue;const f=(s-L)/s*(e.l?.0016:.12)*k;
    e.b.vx-=dx*f;e.b.vy-=dy*f;e.a.vx+=dx*f*.1;e.a.vy+=dy*f*.1}
  for(const n of v){if(n===jala){n.vx=n.vy=0;continue}n.vx*=.76;n.vy*=.76;const s=Math.hypot(n.vx,n.vy);if(s>30){n.vx*=30/s;n.vy*=30/s}n.x+=n.vx;n.y+=n.vy}
  alfa=jala?Math.max(alfa,.35):alfa*.988;
}

// ---------- dibujo ----------
function pinta(t){
  g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#110c0d';g.fillRect(0,0,W,H);
  const Z=cam.z,X=n=>(n.x+n.dx-cam.x)*Z+W/2+des.ox,Y=n=>(n.y+n.dy-cam.y)*Z+H/2+des.oy,l=$('lazos').checked,todos=$('nombres').checked;
  const am=$('flota').checked&&!calma.matches?1:0;for(const n of N){const m=am*(n.p?3:6);n.dx=Math.cos(t*n.w+n.fa)*m;n.dy=Math.sin(t*n.w*.83+n.fa*1.7)*m}
  const foco=hover||sel,cerca=foco&&foco.on?vec.get(foco):null;
  const luz=n=>cerca?(n===foco||cerca.has(n)?1:.13):hal&&hal.size?(hal.has(n)?1:.13):1;
  g.lineCap='round';
  for(const e of E){if(!e.a.on||!e.b.on||(e.l&&!l))continue;const f=cerca&&(e.a===foco||e.b===foco);const o=cerca?(f?.9:.05):hal?.06:e.l?.26:.38;
    g.globalAlpha=o;g.strokeStyle=f?'#ff6a4a':e.l?'#8d6f74':'#a98a86';g.lineWidth=f?1.8:1;g.setLineDash(e.l?[4,5]:[]);g.beginPath();g.moveTo(X(e.a),Y(e.a));g.lineTo(X(e.b),Y(e.b));g.stroke()}
  g.setLineDash([]);
  for(const n of N){if(!n.on)continue;const x=X(n),y=Y(n),r=Math.max(n.p?9:1.8,n.r*Z);if(x<-60||y<-60||x>W+60||y>H+60)continue;const o=luz(n);g.globalAlpha=o;
    if(n.p){g.beginPath();g.arc(x,y,r+Math.max(1.5,2.5*Z),0,7);g.fillStyle=n===sel||quien.has(n.t)?'#ffb04d':'#e5301f';g.fill();if(n.c)g.drawImage(n.c,x-r,y-r,r*2,r*2);else{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle='#3a2829';g.fill()}}
    else{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=color(n.c);g.fill();if(n===sel){g.strokeStyle='#fff';g.lineWidth=2.5;g.stroke()}}}
  g.textAlign='center';g.textBaseline='top';g.lineJoin='round';g.strokeStyle='#110c0d';
  // nombres: primero los importantes, y ninguno encima de otro ni de una foto
  const caja=[];for(const n of P.values())if(n.on){const x=X(n),y=Y(n),r=Math.max(9,n.r*Z)+3;caja.push([x-r,y-r,x+r,y+r,n])}
  for(const n of N)if(!n.p&&n.on&&n.r*Z>9){const x=X(n),y=Y(n),r=n.r*Z;caja.push([x-r,y-r,x+r,y+r,n])}
  const libre=(b,n)=>caja.every(c=>c[4]===n||b[2]<c[0]||b[0]>c[2]||b[3]<c[1]||b[1]>c[3]);
  const pri=n=>n===foco?4:cerca&&cerca.has(n)?3:hal&&hal.has(n)?2.5:n.p?2:Math.min(1.9,(n.v||0)/600);
  for(const n of [...N].sort((a,b)=>pri(b)-pri(a)||(b.r-a.r))){if(!n.on)continue;const x=X(n),y=Y(n);if(x<-150||y<-40||x>W+150||y>H+40){n.lv=0;continue}
    const o=luz(n),cl=cerca&&(n===foco||cerca.has(n)),hl=hal&&hal.has(n);
    let a=n.p||todos||cl||hl?1:Math.min(1,Math.max(0,(n.r*Z-7.5)/2.5,(Z-.95)*3.5));
    const s=n.p?Math.max(12.5,Math.min(21,14*Math.sqrt(Z)+5)):Math.max(12,Math.min(16,12.5*Math.sqrt(Z)));
    if(a>.04||n.lv>.04){
      g.font=(n.p?'600 ':'500 ')+s+'px Fredoka,"Trebuchet MS",sans-serif';const T=n===foco||n.t.length<34?n.t:n.t.slice(0,32)+'…',w=n.tw&&n.ts===s+T?n.tw:(n.ts=s+T,n.tw=g.measureText(T).width),yy=y+Math.max(n.p?9:2,n.r*Z)+5,b=[x-w/2-3,yy-1,x+w/2+3,yy+s+1];
      if(a>.04&&(n===foco||libre(b,n)))caja.push([...b,null]);else a=0;
      n.lv=(n.lv||0)+(a-(n.lv||0))*.16;const al=n.lv*(o<1?o:1);
      if(al>.03){g.globalAlpha=al;g.lineWidth=4;g.strokeText(T,x,yy);g.fillStyle=n.p?'#fff':'#f0e0d8';g.fillText(T,x,yy)}
    }}
  g.globalAlpha=1;
}
let ant=0;
function cuadro(ms){
  const t=ms/1000;if(alfa>.012)paso();if(sigue){if(++tic%10===0)encuadrar();if(alfa<.05){encuadrar();sigue=false}}
  if(vuelo){const k=calma.matches?1:.14;cam.x+=(vuelo.x-cam.x)*k;cam.y+=(vuelo.y-cam.y)*k;cam.z+=(vuelo.z-cam.z)*k;des.ox+=(vuelo.ox-des.ox)*k;des.oy+=(vuelo.oy-des.oy)*k;if(Math.abs(vuelo.z-cam.z)<.002&&Math.hypot(vuelo.x-cam.x,vuelo.y-cam.y)<.5&&Math.hypot(vuelo.ox-des.ox,vuelo.oy-des.oy)<.5)vuelo=null}
  pinta(t);ant=ms;requestAnimationFrame(cuadro);
}

// ---------- mouse y dedos ----------
let jala=null,mano=null,movio=false;const dedos=new Map();
function bajo(x,y,extra=0){let m=null,md=1e9;for(const n of N){if(!n.on)continue;const w=mundo(x,y),d=Math.hypot(n.x+n.dx-w.x,n.y+n.dy-w.y)*cam.z,r=Math.max(n.p?12:7,n.r*cam.z)+4+extra;if(d<r&&d-r*.2*(n.p?0:1)<md){m=n;md=d}}return m}
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);dedos.set(e.pointerId,{x:e.clientX,y:e.clientY});movio=false;vuelo=null;sigue=false;
  if(dedos.size===2){jala=null;mano=null;return}
  const n=bajo(e.clientX,e.clientY,e.pointerType==='touch'?8:0),w=mundo(e.clientX,e.clientY);if(n){jala=n;jala.ax=n.x-w.x;jala.ay=n.y-w.y}else mano={x:e.clientX,y:e.clientY};jalado=n;x0=e.clientX;y0=e.clientY};
let x0=0,y0=0,jalado=null;
cv.onpointermove=e=>{
  const d=dedos.get(e.pointerId);
  if(!d){const n=bajo(e.clientX,e.clientY);if(n!==hover){hover=n;cv.classList.toggle('mano',!!n)}return}
  if(dedos.size===2){const [a,b]=[...dedos.values()],l0=Math.hypot(a.x-b.x,a.y-b.y),mx=(a.x+b.x)/2,my=(a.y+b.y)/2;d.x=e.clientX;d.y=e.clientY;const l1=Math.hypot(a.x-b.x,a.y-b.y);zoom((a.x+b.x)/2,(a.y+b.y)/2,l1/(l0||1));cam.x-=((a.x+b.x)/2-mx)/cam.z;cam.y-=((a.y+b.y)/2-my)/cam.z;movio=true;return}
  if(Math.hypot(e.clientX-x0,e.clientY-y0)>5)movio=true;
  if(jala&&movio){const w=mundo(e.clientX,e.clientY);jala.x=w.x+jala.ax;jala.y=w.y+jala.ay;alfa=Math.max(alfa,.35)}
  else if(mano&&movio){cam.x-=(e.clientX-d.x)/cam.z;cam.y-=(e.clientY-d.y)/cam.z}
  d.x=e.clientX;d.y=e.clientY;cv.classList.toggle('jala',movio);
};
const suelta=e=>{const uno=dedos.size===1;dedos.delete(e.pointerId);if(uno&&!movio&&e.type==='pointerup'){mostrar(jalado===sel?null:jalado)}jala=null;mano=null;cv.classList.remove('jala')};
cv.onpointerup=suelta;cv.onpointercancel=suelta;cv.onpointerleave=()=>hover=null;
function zoom(x,y,k){const a=mundo(x,y);cam.z=Math.max(.1,Math.min(5,cam.z*k));const b=mundo(x,y);cam.x+=a.x-b.x;cam.y+=a.y-b.y}
cv.addEventListener('wheel',e=>{e.preventDefault();vuelo=null;sigue=false;zoom(e.clientX,e.clientY,Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)))},{passive:false});
addEventListener('keydown',e=>{const w=/INPUT/.test(e.target.tagName)&&e.target.type!=='checkbox';if(e.key==='Escape'){if($('q').value){$('q').value='';filtrar(false)}else mostrar(null)}else if(e.key==='/'&&!w){e.preventDefault();if(document.body.classList.contains('solo'))$('abrir').click();$('q').focus()}});

for(const n of N)n.dx=n.dy=0;if(innerWidth<=700)$('abrir').click();filtrar();for(let i=0;i<420;i++){paso();alfa=Math.max(alfa,.08)}alfa=.1;sigue=false;encuadrar(true);
requestAnimationFrame(cuadro);
self.__mapa={N,E,cam:()=>cam,pos:n=>({x:(n.x+n.dx-cam.x)*cam.z+W/2+des.ox,y:(n.y+n.dy-cam.y)*cam.z+H/2+des.oy})};
}
}
