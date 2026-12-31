// Dibuja el iceberg con lo que hay en datos.js
{
const $=i=>document.getElementById(i),mk=(t,x)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;return e};
const D=window.DATOS||{titulo:'Iceberg de MMD',niveles:[]},todas=[];let n=0;
const salto=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return(h>>>3)%15-7};   // sube o baja un poquito cada texto
document.title=D.titulo;$('titulo').textContent=D.titulo;
const cats=new Map();
D.niveles.forEach((v,i)=>{
  const s=mk('section'),d=mk('div'),l=mk('ul');l.className='refs';
  for(const r of v.refs){
    if(r.c)cats.set(r.c,r.color);
    const k=todas.push({...r,nivel:v.nombre})-1,li=mk('li'),b=mk('button',r.t);
    b.style.color=r.color;b.style.setProperty('--j',salto(r.t)+'px');b.onclick=()=>abrir(k);li.append(b);l.append(li);
  }
  d.append(mk('h2',v.nombre),l);s.append(d);
  if(v.imagen){const m=mk('img');m.src=v.imagen;m.alt='';s.append(m)}
  $(i?'abajo':'arriba').append(s);
});
if(todas.length)$('clave').replaceChildren(...[...cats].map(([c,k])=>{const e=mk('span',c);e.style.color=k;return e}));
else $('clave').textContent='Todavía lo estamos armando';
try{if(localStorage.getItem('mapa-mmd-clave')){const m=mk('a','Ver el mapa de referencias');m.className='mapa';m.href='mapa/';$('clave').after(m)}}catch{}   // solo le sale a quien ya abrio el mapa con el link
function abrir(k){
  n=(k+todas.length)%todas.length;const r=todas[n];
  $('ft').textContent=r.t;$('ft').style.color=r.color;$('fd').textContent=r.d||'';$('fd').hidden=!r.d;
  $('fm').textContent=[r.nivel,r.c,r.q&&'Empezó con '+r.q,r.f].filter(Boolean).join(' · ');
  if(!$('ficha').open)$('ficha').showModal();
}
$('antes').onclick=()=>abrir(n-1);$('sigue').onclick=()=>abrir(n+1);$('cerrar').onclick=()=>$('ficha').close();
$('ficha').onclick=e=>{if(e.target===$('ficha'))$('ficha').close()};
addEventListener('keydown',e=>{if(!$('ficha').open)return;if(e.key==='ArrowRight')abrir(n+1);if(e.key==='ArrowLeft')abrir(n-1)});
}
