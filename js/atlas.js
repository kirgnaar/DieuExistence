const $=i=>document.getElementById(i),cv=$('globe'),g=cv.getContext('2d'),rad=Math.PI/180;
let lon=38,lat=28,zoom=1,year=2026,figure='Abraham',W,R;
const NIV={t:['#f2c66d','dans un texte'],r:['#8fc7e8','selon une tradition'],h:['#7fd6b0','constat historique']};
function proj(a,o){const f=a*rad,d=(o-lon)*rad,p=lat*rad;let x=Math.cos(f)*Math.sin(d),y=Math.cos(p)*Math.sin(f)-Math.sin(p)*Math.cos(f)*Math.cos(d);
const v=Math.sin(p)*Math.sin(f)+Math.cos(p)*Math.cos(f)*Math.cos(d)>0;if(!v){const n=Math.hypot(x,y)||1;x/=n;y/=n}return[W/2+x*R,W/2-y*R,v]}
function globe(){const d=devicePixelRatio||1;W=cv.clientWidth;cv.width=cv.height=W*d;g.setTransform(d,0,0,d,0,0);R=W*.46*zoom;
const q=g.createRadialGradient(W/2-R/3,W/2-R/3,R/10,W/2,W/2,R);q.addColorStop(0,'#2b5f9e');q.addColorStop(1,'#08142f');g.fillStyle=q;g.beginPath();g.arc(W/2,W/2,R,0,7);g.fill();
g.fillStyle='#4f8a6c';for(const a of TERRE){const s=a.map(([o,f])=>proj(f,o));if(!s.some(p=>p[2]))continue;g.beginPath();s.forEach(p=>g.lineTo(p[0],p[1]));g.fill()}
g.lineWidth=2;g.strokeStyle='#f2c66d';for(const[a,b,y]of ROUTES){if(y>year)continue;g.beginPath();let pen=false;for(let i=0;i<=30;i++){const p=proj(a[0]+(b[0]-a[0])*i/30,a[1]+(b[1]-a[1])*i/30);if(p[2]){pen?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}pen=p[2]}g.stroke()}
g.font='13px Georgia';for(const l of LIEUX){if(l[3]>year)continue;const p=proj(l[1],l[2]);if(!p[2])continue;g.fillStyle='#fff';g.beginPath();g.arc(p[0],p[1],5,0,7);g.fill();if(zoom>1.6)g.fillText(l[0],p[0]+8,p[1]+4)}}
const an=y=>y<0?`${-y} av. n. è.`:`${y}`;
function lieu(i){const l=LIEUX[i];lon=l[2];lat=l[1];zoom=Math.max(zoom,1.8);globe();$('info').innerHTML=`<h3>${l[0]}</h3><p>${l[5]}</p><p class="m">Repère : ${an(l[3])} · certitude : ${l[4]}</p>${l[6]?`<button onclick="voir('${l[6]}');$('reseau').scrollIntoView()">Ouvrir le réseau de ${l[6]}</button>`:'<p class="m">Figures pas encore intégrées.</p>'}`}
function temps(y){year=+y;$('info').innerHTML='';$('an').textContent=an(year);$('lieux').innerHTML=LIEUX.map((l,i)=>l[3]<=year?`<button onclick="lieu(${i})">${l[0]}</button>`:'').join('');
$('routes').textContent=ROUTES.filter(r=>r[2]<=year).map(r=>`${r[3]} (vers ${an(r[2])})`).join(' · ');globe()}
function voir(n){figure=n;$('choix').value=n;const l=LIENS.filter(e=>e[0]==n||e[2]==n);
$('reseau').innerHTML=`<h2>${n}</h2><p class="m">Touchez un nom pour suivre le lien.</p>`+l.map(e=>{const autre=e[0]==n?e[2]:e[0];return`<div class="lien" style="border-color:${NIV[e[3]][0]}"><button data-n="${autre}">${autre}</button><p>${e[0]} <b>${e[1].replace(/’$/,'’')}</b>${e[1].endsWith('’')?'':' '}${e[2]}</p><p class="m">${NIV[e[3]][1]} · ${e[4]}</p></div>`}).join('');
$('reseau').querySelectorAll('button').forEach(b=>b.onclick=()=>voir(b.dataset.n))}
const noms=[...new Set(LIENS.flatMap(e=>[e[0],e[2]]))].sort((a,b)=>a.localeCompare(b,'fr'));
$('choix').innerHTML=noms.map(n=>`<option>${n}</option>`).join('');$('choix').value=figure;$('choix').onchange=e=>voir(e.target.value);
$('comparer').innerHTML=COMPARER.map(([t,l])=>`<details><summary>${t}</summary>${l.map(v=>`<p><b>${v[0]} :</b> ${v[1]}</p>`).join('')}</details>`).join('');
let drag;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,e.clientX,e.clientY]};
cv.onpointermove=e=>{if(!drag)return;lon-=(e.clientX-drag[0])*.35/zoom;lat=Math.max(-85,Math.min(85,lat+(e.clientY-drag[1])*.35/zoom));drag[0]=e.clientX;drag[1]=e.clientY;globe()};
cv.onpointerup=e=>{if(drag&&Math.hypot(e.clientX-drag[2],e.clientY-drag[3])<8){let best=-1,m=24;LIEUX.forEach((l,i)=>{const p=proj(l[1],l[2]),d=Math.hypot(p[0]-e.offsetX,p[1]-e.offsetY);if(l[3]<=year&&p[2]&&d<m){m=d;best=i}});if(best>=0)lieu(best)}drag=null};
const zm=f=>{zoom=Math.max(1,Math.min(5,zoom*f));globe()};$('plus').onclick=()=>zm(1.4);$('moins').onclick=()=>zm(1/1.4);
cv.addEventListener('wheel',e=>{e.preventDefault();zm(Math.exp(-e.deltaY*.001))},{passive:false});
$('frise').oninput=e=>temps(e.target.value);addEventListener('resize',globe);temps(2026);voir(figure);
