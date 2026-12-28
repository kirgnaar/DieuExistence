// Phase 1 : mode Prophète. Religion fictive ; aucune tradition réelle n’est simulée.
const $=i=>document.getElementById(i),al=Math.random;
// nom, lat, lon, ouverture, pouvoir, tradition, voisins
const Z=[['Méditerranée',38,15,.7,.7,.5,[1,2,3]],['Proche-Orient',31,44,.5,.6,.8,[0,3,4]],['Europe du Nord',56,16,.5,.3,.4,[0]],['Afrique',4,20,.6,.3,.5,[0,1]],['Inde',22,78,.6,.5,.8,[1,5]],['Extrême-Orient',34,110,.4,.9,.7,[4]],['Amérique du Nord',42,-100,.5,.2,.5,[7]],['Amérique du Sud',-12,-60,.5,.5,.6,[6]]];
const VAL={Compassion:r=>.6,Savoir:r=>r[3],Ordre:r=>r[4],Crainte:r=>1-r[3]*.3};
const TRAIT={'fidèle':'garde l’unité','réformateur':'ouvre la doctrine, divise un peu','ambitieux':'courtise les princes, divise'};
const NOMS=['Aïsen','Mira','Tovan','Ilé','Sefa','Oren','Naïl','Calla','Ruo','Dima'];
let S;
const neuf=()=>({an:0,age:30,chef:'Vous',trait:null,v:[],dis:[],coh:80,txt:0,br:0,z:Z.map(()=>({f:0,res:0})),log:'',inf:10,succ:false,fin:null,depart:null});
const aff=i=>S.v.reduce((a,v)=>a+VAL[v](Z[i]),0)/2;
const lie=i=>S.z[i].f>0||Z[i][6].some(n=>S.z[n].f>.05);
const total=()=>S.z.reduce((a,z)=>a+z.f,0)/8;
function commencer(i){S.depart=i;S.z[i].f=.08;S.log=`Votre enseignement commence : ${Z[i][0]}.`}
const COUT={precher:5,aider:6,prince:10,texte:12,disciple:10,punir:8};
function agir(a,i){if(S.fin||S.succ||S.inf<COUT[a]||(a=='disciple'&&S.dis.length>2)||(a=='texte'&&S.txt>2))return;S.inf-=COUT[a];const z=S.z[i],portee=i!=null&&lie(i)?1:.35;let m='';
if(a=='precher'){z.f+=(.035+.06*aff(i))*(1-z.res)*portee;m=`Prédication : ${Z[i][0]}.`}
if(a=='aider'){z.res=Math.max(0,z.res-.25);z.f+=.03*portee;S.coh+=4;m=`Vos fidèles secourent : ${Z[i][0]}.`}
if(a=='prince'){z.f+=.2*Z[i][4]*portee*(S.trait=='ambitieux'?1.4:1);z.res+=.25;S.coh-=6;m=`Le pouvoir vous soutient : ${Z[i][0]}. Certains résistent.`}
if(a=='texte'){S.txt++;S.coh+=10;m='Vos paroles sont mises par écrit.'}
if(a=='disciple'){const t=Object.keys(TRAIT)[al()*3|0];S.dis.push({n:NOMS[al()*NOMS.length|0],t});m=`Un disciple ${t} vous rejoint.`}
if(a=='punir'){S.coh+=18;S.z.forEach(z=>{z.res+=.15;z.f*=.96});m='Les dissidents sont punis. L’ordre revient, la peur aussi.'}
S.coh=Math.min(100,S.coh);S.log=m}
// une année
function annee(){if(S.fin||S.succ||S.depart==null)return;S.an++;S.age++;S.inf=Math.min(30,S.inf+.75+total()*2.4);const av=S.z.map(z=>z.f);let m='';
S.z.forEach((z,i)=>{const avant=z.res;if(z.f>0)z.f+=(.002+.007*aff(i))*z.f*(1-z.f)*(1-z.res)*(S.trait=='réformateur'?1+Z[i][3]*.4:1);
if(Z[i][6].some(n=>av[n]>.2))z.f+=.0012*(1-z.res);
z.res+=(z.f>.4?.01*Z[i][5]:0)-.006+(S.v.includes('Crainte')&&z.f>.1?.005:0);
if(z.res>.6){z.f-=.01;if(avant<=.6)m=`Persécutions : ${Z[i][0]}.`}
z.res=Math.max(0,Math.min(1,z.res));z.f=Math.max(0,Math.min(1,z.f))});
S.coh-=S.z.filter(z=>z.f>.1).length*.28*(1-S.txt*.22);
if(S.coh<35&&al()<.11){S.br++;S.coh=62;S.z.forEach(z=>z.f*=.82);m=`Schisme : les « ${NOMS[al()*NOMS.length|0]}ites » s’en vont.`}
if(al()<.05){const c=S.z.map((z,i)=>i).filter(i=>S.z[i].f>.03);if(c.length){const i=c[al()*c.length|0],z=S.z[i],e=al()*3|0;
if(e==0){const bon=S.v.includes('Compassion');z.f=Math.max(0,z.f+(bon?.06:-.02));m=`Famine (${Z[i][0]}) : ${bon?'votre entraide attire':'des fidèles partent'}.`}
if(e==1){z.f=Math.min(1,z.f*(S.v.includes('Crainte')?1.1:.88));m=`Épidémie (${Z[i][0]}).`}
if(e==2){z.res=Math.max(0,z.res-.3);z.f*=.92;m=`Guerre (${Z[i][0]}) : l’ancien ordre vacille.`}}}
S.coh=Math.max(0,Math.min(100,S.coh));if(m)S.log=m;
if(total()<.004)S.fin=['Disparition','Plus personne ne transmet votre parole.'];
else if(S.an>=200){const n=S.z.filter(z=>z.f>.5).length,p=S.z.reduce((a,z)=>a+z.res,0)/8;S.fin=[n>=4?(p>.35?'Victoire amère':'Tradition mondiale'):n>=2?'Grande tradition':'Survivance',`${n} région(s) majoritaire(s), ${S.br} schisme(s).${S.br>=3?' Le fondateur ne reconnaîtrait plus sa doctrine.':''}`]}
else if(S.age>=55&&al()<(S.age-50)/150)S.succ=true}
function heriter(k){const d=S.dis.splice(k,1)[0];S.succ=false;S.age=30+(al()*4|0)*5;
if(!d){S.chef='Personne';S.trait=null;S.coh=Math.max(0,S.coh-40);S.log='Aucun héritier : les communautés se dispersent.'}else{S.chef=d.n;S.trait=d.t;S.coh=Math.max(0,Math.min(100,S.coh+{'fidèle':12,'réformateur':-10,'ambitieux':-16}[d.t]));S.log=`${d.n}, ${d.t}, prend la suite.`}}
// Interface
const cv=$('ciel'),g=cv.getContext('2d'),view={lat:30,lon:30};let sel=null,W,H;
const save=()=>{try{localStorage.setItem('jeu2',JSON.stringify(S))}catch(e){}};
const B=(t,js,on,c)=>`<button onclick="${js}" ${c?`data-c="${c}"`:''} ${on?'aria-pressed="true" style="background:#eae6f5;color:#050819"':''}>${t}</button>`;
let vit=1,pause=false,acc=0,last=0,cle='';
Z.forEach((z,i)=>{const b=document.createElement('button');b.onclick=()=>{if(S.v.length<2)return;if(S.depart==null){commencer(i);pause=false}sel=i;view.lat=z[1];view.lon=z[2];maj()};z.el=b;$('labels').append(b)});
function ui(){const p=$('panel');let h;
if(S.v.length<2)h=`<h3>1. Choisissez deux valeurs</h3><p class="m">Votre religion est fictive.</p><div class="row">${Object.keys(VAL).map(v=>B(v,`val('${v}')`,S.v.includes(v))).join('')}</div><p class="m">Compassion : solide partout. Savoir : sociétés ouvertes. Ordre : pouvoirs forts. Crainte : rapide, mais nourrit la révolte.</p>`;
else if(S.depart==null)h='<h3>2. Touchez la région où vous naissez</h3><p class="m">Le temps démarre aussitôt. Vous pouvez le mettre en pause et agir pendant la pause.</p>';
else if(S.fin)h=`<h3>${S.fin[0]}</h3><p>${S.fin[1]}</p><p>${S.log}</p>`;
else if(S.succ)h=`<h3>${S.chef=='Vous'?'Vous mourez':'Le guide meurt'}. Qui succède ?</h3>`+(S.dis.length?S.dis.map((d,k)=>`<p>${B(d.n+', '+d.t,`heriter(${k});maj()`)} <span class="m">${TRAIT[d.t]}</span></p>`).join(''):B('Personne n’a été formé',"heriter(0);maj()"));
else h=`<p id="log" style="min-height:3em"></p>`+(sel==null?'<p>Touchez une région pour y agir.</p>':`<h3>${Z[sel][0]}</h3><p class="m" id="reg"></p><div class="row">${B('Prêcher · 5',"act('precher')",0,'precher')}${B('Secourir · 6',"act('aider')",0,'aider')}${B('Prince · 10',"act('prince')",0,'prince')}</div>`)+`<div class="row">${B(`Écrire ${S.txt}/3 · 12`,"act('texte')",0,'texte')}${B(`Disciple ${S.dis.length}/3 · 10`,"act('disciple')",0,'disciple')}${B('Punir · 8',"act('punir')",0,'punir')}</div><p class="m">Le chiffre est le coût en influence. La partie s’arrête à l’an 200.</p>`;
p.innerHTML=h}
function live(){const k=[S.v.join(),S.depart,!!S.fin,S.succ,S.dis.length,S.txt,sel].join('|');if(k!=cle){cle=k;ui()}
$('etat').innerHTML=S.depart==null?'':`<b>An ${S.an}</b> · fidèles ${(total()*100).toFixed(0)} % · unité ${S.coh.toFixed(0)} · <b>influence ${S.inf.toFixed(0)}</b><br>guide : ${S.chef}, ${S.age} ans`;
const l=$('log'),r=$('reg');if(l)l.textContent=S.log;if(r){const z=S.z[sel];r.textContent=`Fidèles ${(z.f*100).toFixed(0)} % · résistance ${(z.res*100).toFixed(0)} %${lie(sel)?'':' · lointaine : effet réduit'}`}
$('panel').querySelectorAll('[data-c]').forEach(b=>{const c=b.dataset.c;b.disabled=S.inf<COUT[c]||(c=='texte'&&S.txt>2)||(c=='disciple'&&S.dis.length>2);b.style.opacity=b.disabled?.4:1});
Z.forEach((z,i)=>{const t=z[0]+(S.z[i].f>.005?` ${(S.z[i].f*100).toFixed(0)} %`:'');if(z.el.textContent!=t)z.el.textContent=t});
$('pause').textContent=pause?'▶ Reprendre':'❚❚ Pause';document.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==vit))}
const maj=()=>{save();live()},act=a=>{agir(a,sel);maj()},val=v=>{S.v=S.v.includes(v)?S.v.filter(x=>x!=v):[...S.v,v];maj()};
function temps(t){const dt=Math.min(.25,(t-last)/1000||0);last=t;if(!pause&&!document.hidden&&S.depart!=null&&!S.fin&&!S.succ){acc+=dt*vit;if(acc>=1){while(acc>=1){acc--;annee()}maj()}}}
function dessin(t){temps(t);const d=Math.min(devicePixelRatio||1,2),p=$('panel'),top=$('hud').offsetHeight;if(W!=innerWidth||H!=innerHeight){W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)}
const aw=W>=900?W-400:W,ah=(W>=900?H:H-p.offsetHeight)-top,cx=aw/2,cy=top+ah/2,R=Math.min(aw,ah)*.48;
g.clearRect(0,0,W,H);if(!terre3d(view,cx,cy,R,t)){g.fillStyle='#050819';g.fillRect(0,0,W,H);g.fillStyle='#143a6b';g.beginPath();g.arc(cx,cy,R,0,7);g.fill()}
const pris=[];Z.forEach((z,i)=>{const f=z[1]*Math.PI/180,o=(z[2]-view.lon)*Math.PI/180,q=view.lat*Math.PI/180,x=cx+R*Math.cos(f)*Math.sin(o),y=cy-R*(Math.cos(q)*Math.sin(f)-Math.sin(q)*Math.cos(f)*Math.cos(o)),vu=Math.sin(q)*Math.sin(f)+Math.cos(q)*Math.cos(f)*Math.cos(o)>0;
z.el.hidden=!vu;if(!vu)return;const s=S.z[i];if(s.f>.005){g.fillStyle=`rgba(242,198,109,${.25+s.f*.6})`;g.beginPath();g.arc(x,y,6+s.f*R*.22,0,7);g.fill()}
let ly=y-12;const w=z.el.offsetWidth,l=Math.max(2,Math.min(aw-w-2,x-w/2));while(pris.some(b=>l<b[0]+b[2]&&l+w>b[0]&&Math.abs(ly-b[1])<26))ly+=26;pris.push([l,ly,w]);z.el.style.transform=`translate(${l}px,${ly}px)`});
requestAnimationFrame(dessin)}
let drag;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]};cv.onpointermove=e=>{if(!drag)return;view.lon-=(e.clientX-drag[0])*.3;view.lat=Math.max(-70,Math.min(70,view.lat+(e.clientY-drag[1])*.3));drag=[e.clientX,e.clientY]};cv.onpointerup=cv.onpointercancel=()=>drag=null;
$('neuf').onclick=()=>{S=neuf();sel=null;pause=false;acc=0;maj()};$('pause').onclick=()=>{pause=!pause;live()};document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{vit=+b.dataset.v;pause=false;live()});
try{S=JSON.parse(localStorage.getItem('jeu2'))}catch(e){}S=S||neuf();pause=S.depart!=null;live();requestAnimationFrame(dessin);
