// Phase 1 : mode Prophète. Religion fictive ; aucune tradition réelle n’est simulée.
const $=i=>document.getElementById(i),al=Math.random;
// nom, lat, lon, ouverture, pouvoir, tradition, voisins
const Z=[['Méditerranée',38,15,.7,.7,.5,[1,2,3]],['Proche-Orient',31,44,.5,.6,.8,[0,3,4]],['Europe du Nord',56,16,.5,.3,.4,[0]],['Afrique',4,20,.6,.3,.5,[0,1]],['Inde',22,78,.6,.5,.8,[1,5]],['Extrême-Orient',34,110,.4,.9,.7,[4]],['Amérique du Nord',42,-100,.5,.2,.5,[7]],['Amérique du Sud',-12,-60,.5,.5,.6,[6]]];
const VAL={Compassion:r=>.6,Savoir:r=>r[3],Ordre:r=>r[4],Crainte:r=>1-r[3]*.3};
const TRAIT={'fidèle':'garde l’unité','réformateur':'accélère la diffusion','ambitieux':'courtise les princes, divise'},NOMS=['Aïsen','Mira','Tovan','Ilé','Sefa','Oren','Naïl','Calla','Ruo','Dima'];
const OBJ={conv:['Conversion','60 % de l’humanité'],pres:['Présence','25 % dans chaque région'],sage:['Sagesse','40 % de fidèles et 70 d’unité pendant 50 ans']};
// identifiant:[branche, nom, coût, prérequis, effet]
const SK={recits:['Diffusion','Récits populaires',12,0,'La foi grandit 30 % plus vite'],march:['Diffusion','Routes marchandes',18,'recits','Passe mieux chez les voisins'],miss:['Diffusion','Missionnaires',22,'recits','Plein effet au loin'],reseau:['Diffusion','Réseaux mondiaux',40,'miss','Touche toute la planète'],
texte:['Doctrine','Textes fondateurs',14,0,'L’unité s’use deux fois moins'],rites:['Doctrine','Rites communs',18,'texte','L’unité remonte'],ecole:['Doctrine','Écoles de sagesse',24,'texte','Poussée dans les sociétés ouvertes'],univ:['Doctrine','Message universel',36,'ecole','La résistance retombe vite'],
entraide:['Résilience','Entraide',12,0,'Moins de résistance'],cache:['Résilience','Clandestinité',18,'entraide','Persécutions divisées par deux'],dialogue:['Résilience','Dialogue',26,'entraide','Opposition ralentie de 40 %'],reforme:['Résilience','Réforme continue',34,'dialogue','Schismes plus rares']};
const COUT={precher:5,aider:6,prince:10,disciple:8,punir:8};
let S;
const neuf=()=>({an:0,fin:null,depart:null,v:[],obj:'conv',dur:500,age:30,chef:'Vous',trait:null,dis:[],coh:80,br:0,z:Z.map(()=>({f:0,res:0})),inf:12,opp:0,sk:[],b:[],nb:0,j:[],tenu:0,succ:false});
const a_=k=>S.sk.includes(k),k_=()=>S.dur==200?1.12:S.dur==500?.46:.235;
const aff=i=>S.v.reduce((a,v)=>a+VAL[v](Z[i]),0)/2,lie=i=>a_('miss')||S.z[i].f>0||Z[i][6].some(n=>S.z[n].f>.05),total=()=>S.z.reduce((a,z)=>a+z.f,0)/8,borne=x=>Math.max(0,Math.min(1,x));
const note=m=>{S.j.unshift(`An ${S.an} · ${m}`);S.j.length=Math.min(12,S.j.length)};
function commencer(i){S.depart=i;S.z[i].f=.08;note(`Votre enseignement commence : ${Z[i][0]}.`)}
function progres(){if(S.obj=='conv')return total()/.6;if(S.obj=='pres')return S.z.reduce((a,z)=>a+Math.min(1,z.f/.25),0)/8;return(Math.min(1,total()/.4)+S.tenu/50)/2}
function acheter(k){const s=SK[k];if(a_(k)||S.inf<s[2]||(s[3]&&!a_(s[3]))||S.fin)return;S.inf-=s[2];S.sk.push(k);note(`Compétence acquise : ${s[1]}.`)}
function agir(a,i){if(S.fin||S.succ||S.inf<COUT[a]||(a=='disciple'&&S.dis.length>2))return;S.inf-=COUT[a];const z=S.z[i],p=i!=null&&lie(i)?1:.35;
if(a=='precher'){z.f=borne(z.f+(.03+.05*aff(i))*(1-z.res)*p);note(`Prédication : ${Z[i][0]}.`)}
if(a=='aider'){z.res=borne(z.res-.25);z.f=borne(z.f+.02*p);S.coh+=4;S.opp=Math.max(0,S.opp-3);note(`Vos fidèles secourent : ${Z[i][0]}.`)}
if(a=='prince'){z.f=borne(z.f+.18*Z[i][4]*p*(S.trait=='ambitieux'?1.4:1));z.res=borne(z.res+.25);S.coh-=6;S.opp+=3;note(`Le pouvoir vous soutient : ${Z[i][0]}.`)}
if(a=='disciple'){const t=Object.keys(TRAIT)[al()*3|0],n=NOMS[al()*NOMS.length|0];S.dis.push({n,t});note(`${n}, disciple ${t}, vous rejoint.`)}
if(a=='punir'){S.coh+=18;S.opp+=6;S.z.forEach(z=>{z.res=borne(z.res+.12);z.f*=.96});note('Les dissidents sont punis. La peur s’installe.')}
S.coh=Math.min(100,S.coh)}
function finir(t,d){S.fin=[t,`${d} Fidèles : ${(total()*100).toFixed(0)} %, ${S.br} schisme(s), an ${S.an}.`]}
function annee(){if(S.fin||S.succ||S.depart==null)return;S.an++;S.age++;const k=k_();S.inf=Math.min(60,S.inf+k*(.6+total()*2.4));const av=S.z.map(z=>z.f);
S.z.forEach((z,i)=>{const avant=z.res,g=k*(.004+.008*aff(i))*(a_('recits')?1.3:1)*(a_('ecole')?1+Z[i][3]*.6:1)*(S.trait=='réformateur'?1.2:1);
z.f+=g*z.f*(1-z.f)*(1-z.res);if(Z[i][6].some(n=>av[n]>.2))z.f+=k*.0012*(a_('march')?3:1)*(1-z.res);if(a_('reseau')&&total()>.1)z.f+=k*.0015*(1-z.res);
z.res+=k*((z.f>.4?.01*Z[i][5]:0)-.005-(a_('entraide')?.003:0)-(a_('univ')?.008:0)+(S.v.includes('Crainte')&&z.f>.1?.005:0));
if(z.res>.6){z.f-=k*(a_('cache')?.005:.01);if(avant<=.6)note(`Persécutions : ${Z[i][0]}.`)}z.res=borne(z.res);z.f=borne(z.f)});
const res=S.z.reduce((a,z)=>a+z.res,0)/8;S.opp+=k*(.9*total()+1.5*res+.2)*(a_('dialogue')?.6:1);
S.coh+=k*((a_('rites')?.4:0)-S.z.filter(z=>z.f>.1).length*.25*(a_('texte')?.5:1));
if(S.coh<35&&al()<(a_('reforme')?.03:.11)*k){S.br++;S.coh=62;S.z.forEach(z=>z.f*=.84);note(`Schisme : les « ${NOMS[al()*NOMS.length|0]}ites » s’en vont.`)}
S.b=S.b.filter(b=>--b.t>0);const la=S.z.map((z,i)=>i).filter(i=>S.z[i].f>.03);
if(la.length&&S.b.length<3&&al()<.12)S.b.push({id:++S.nb,i:la[al()*la.length|0],r:S.z.some(z=>z.res>.3)&&al()<.4?1:0,t:12});
if(la.length&&al()<.05*k){const i=la[al()*la.length|0],z=S.z[i],e=al()*3|0;
if(e==0){const bon=S.v.includes('Compassion');z.f=borne(z.f+(bon?.05:-.02));note(`Famine (${Z[i][0]}) : ${bon?'l’entraide attire':'des fidèles partent'}.`)}
if(e==1){z.f=borne(z.f*(S.v.includes('Crainte')?1.1:.88));note(`Épidémie (${Z[i][0]}).`)}
if(e==2){z.res=borne(z.res-.3);z.f*=.92;note(`Guerre (${Z[i][0]}).`)}}
S.coh=Math.max(0,Math.min(100,S.coh));S.tenu=total()>=.4&&S.coh>=70?S.tenu+1:0;
if(total()<.004)finir('Disparition','Plus personne ne transmet votre parole.');
else if(S.opp>=100)finir('Rejet mondial','L’opposition organisée a fait taire votre mouvement.');
else if(progres()>=1&&(S.obj!='sage'||S.tenu>=50))finir(res>.35?'Victoire amère':'Victoire',`Objectif « ${OBJ[S.obj][0]} » atteint.`);
else if(S.an>=S.dur)finir(total()>.3?'Grande tradition':'Survivance','Le temps est écoulé sans atteindre l’objectif.');
else if(S.age>=55&&al()<(S.age-50)/150)S.succ=true}
function heriter(n){const d=S.dis.splice(n,1)[0];S.succ=false;S.age=30+(al()*4|0)*5;
if(!d){S.chef='Personne';S.trait=null;S.coh=Math.max(0,S.coh-30);note('Aucun héritier : les communautés se dispersent.')}else{S.chef=d.n;S.trait=d.t;S.coh=Math.max(0,Math.min(100,S.coh+{'fidèle':12,'réformateur':-10,'ambitieux':-16}[d.t]));note(`${d.n}, ${d.t}, prend la suite.`)}}
// Interface
const cv=$('ciel'),g=cv.getContext('2d'),view={lat:30,lon:30};let sel=null,W,H,vit=1,pause=false,acc=0,last=0,cle='',onglet=0,bul={};
const save=()=>{try{localStorage.setItem('jeu3',JSON.stringify(S))}catch(e){}};
const B=(t,js,on,c)=>`<button onclick="${js}" ${c!=null?`data-c="${c}"`:''} ${on?'class="on"':''}>${t}</button>`;
Z.forEach((z,i)=>{const b=document.createElement('button');b.onclick=()=>{if(S.v.length<2)return;if(S.depart==null){commencer(i);pause=false}sel=i;onglet=0;view.lat=z[1];view.lon=z[2];maj()};z.el=b;$('labels').append(b)});
function ui(){let h;
if(S.depart==null)h=`<h3>Préparer la partie</h3><p>Deux valeurs</p><div class="row">${Object.keys(VAL).map(v=>B(v,`val('${v}')`,S.v.includes(v))).join('')}</div><p>Objectif</p><div class="row">${Object.entries(OBJ).map(([k,o])=>B(o[0],`regle('obj','${k}')`,S.obj==k)).join('')}</div><p class="m">${OBJ[S.obj][1]}, avant que l’opposition n’atteigne 100 %.</p><p>Durée</p><div class="row">${[200,500,1000].map(d=>B(d+' ans',`regle('dur',${d})`,S.dur==d)).join('')}</div><p><b>${S.v.length<2?'Choisissez vos valeurs.':'Touchez votre région de naissance.'}</b></p>`;
else if(S.fin)h=`<h3>${S.fin[0]}</h3><p>${S.fin[1]}</p>`;
else if(S.succ)h=`<h3>${S.chef=='Vous'?'Vous mourez':'Le guide meurt'}. Qui succède ?</h3>`+(S.dis.length?S.dis.map((d,k)=>`<p>${B(d.n+', '+d.t,`heriter(${k});maj()`)} <span class="m">${TRAIT[d.t]}</span></p>`).join(''):B('Personne n’a été formé',"heriter(0);maj()"));
else{const o=`<div class="row">${['Monde','Compétences','Journal'].map((n,k)=>B(n,`onglet=${k};maj()`,onglet==k)).join('')}</div>`;
if(onglet==1)h=o+['Diffusion','Doctrine','Résilience'].map(br=>`<h3>${br}</h3>`+Object.entries(SK).filter(e=>e[1][0]==br).map(([k,s])=>`<p>${a_(k)?`<b>✓ ${s[1]}</b>`:s[3]&&!a_(s[3])?`<span class="m">🔒 ${s[1]} (après ${SK[s[3]][1]})</span>`:B(s[1]+' · '+s[2],`acheter('${k}');maj()`,0,s[2])}<br><span class="m">${s[4]}</span></p>`).join('')).join('');
else if(onglet==2)h=o+'<div id="journal"></div>';
else h=o+'<p id="log"></p>'+(sel==null?'<p>Touchez une région.</p>':`<h3>${Z[sel][0]}</h3><p class="m" id="reg"></p><div class="row">${B('Prêcher · 5',"act('precher')",0,5)}${B('Secourir · 6',"act('aider')",0,6)}${B('Prince · 10',"act('prince')",0,10)}</div>`)+`<div class="row">${B(`Disciple ${S.dis.length}/3 · 8`,"act('disciple')",0,S.dis.length>2?999:8)}${B('Punir · 8',"act('punir')",0,8)}</div>`}
$('panel').innerHTML=h;$('panel').scrollTop=0}
const barre=(n,v,c)=>`<div class="bar"><i style="width:${Math.min(100,v)}%;background:${c}"></i><span>${n} ${Math.floor(v)} %</span></div>`;
function live(){const k=[S.v,S.obj,S.dur,S.depart,!!S.fin,S.succ,S.dis.length,S.sk.length,sel,onglet].join('|');if(k!=cle){cle=k;ui()}
$('etat').innerHTML=S.depart==null?'':`<b>An ${S.an}/${S.dur}</b> · ${S.chef}, ${S.age} ans · unité ${S.coh.toFixed(0)}<br><b>✦ Influence ${S.inf.toFixed(0)}</b> · fidèles ${(total()*100).toFixed(0)} %`+barre(OBJ[S.obj][0],progres()*100,'#8a6a1f')+barre('Opposition',S.opp,'#a83d52');
if($('log'))$('log').textContent=S.j[0]||'';if($('journal'))$('journal').innerHTML=S.j.map(m=>`<p>${m}</p>`).join('');if($('reg')){const z=S.z[sel];$('reg').textContent=`Fidèles ${(z.f*100).toFixed(0)} % · résistance ${(z.res*100).toFixed(0)} %${lie(sel)?'':' · lointaine : effet réduit'}`}
$('panel').querySelectorAll('[data-c]').forEach(b=>b.disabled=S.inf<+b.dataset.c);
Z.forEach((z,i)=>{const t=z[0]+(S.z[i].f>.005?` ${(S.z[i].f*100).toFixed(0)} %`:'');if(z.el.textContent!=t)z.el.textContent=t});
for(const id in bul)if(!S.b.some(b=>b.id==id)){bul[id].remove();delete bul[id]}
S.b.forEach(b=>{if(bul[b.id])return;const e=document.createElement('button');e.className='bulle'+(b.r?' rouge':'');e.textContent=b.r?'!':'✦';e.ariaLabel=b.r?'Apaiser une tension':'Recueillir un témoignage';e.onclick=()=>{if(b.r){S.z[b.i].res=borne(S.z[b.i].res-.2);S.opp=Math.max(0,S.opp-2)}else S.inf=Math.min(60,S.inf+4);S.b=S.b.filter(x=>x.id!=b.id);maj()};bul[b.id]=e;$('labels').append(e)});
$('pause').textContent=pause?'▶':'❚❚';document.querySelectorAll('[data-v]').forEach(b=>b.className=b.dataset.v==vit?'on':'')}
const maj=()=>{save();live()},act=a=>{agir(a,sel);maj()},val=v=>{S.v=S.v.includes(v)?S.v.filter(x=>x!=v):[...S.v,v].slice(-2);maj()},regle=(k,v)=>{S[k]=v;maj()};
function temps(t){const dt=Math.min(.25,(t-last)/1000||0);last=t;if(!pause&&!document.hidden&&S.depart!=null&&!S.fin&&!S.succ){acc+=dt*vit;if(acc>=1){while(acc>=1){acc--;annee()}maj()}}}
function dessin(t){temps(t);const d=Math.min(devicePixelRatio||1,2),p=$('panel'),top=$('hud').offsetHeight;if(W!=innerWidth||H!=innerHeight){W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)}
const aw=W>=900?W-400:W,ah=(W>=900?H:H-p.offsetHeight)-top,cx=aw/2,cy=top+ah/2,R=Math.min(aw,ah)*.48;
g.clearRect(0,0,W,H);if(!terre3d(view,cx,cy,R,t)){g.fillStyle='#050819';g.fillRect(0,0,W,H);g.fillStyle='#143a6b';g.beginPath();g.arc(cx,cy,R,0,7);g.fill()}
const pris=[];Z.forEach((z,i)=>{const f=z[1]*Math.PI/180,o=(z[2]-view.lon)*Math.PI/180,q=view.lat*Math.PI/180,x=cx+R*Math.cos(f)*Math.sin(o),y=cy-R*(Math.cos(q)*Math.sin(f)-Math.sin(q)*Math.cos(f)*Math.cos(o)),vu=Math.sin(q)*Math.sin(f)+Math.cos(q)*Math.cos(f)*Math.cos(o)>0;
z.el.hidden=!vu;z.el._x=x;z.el._y=y;if(!vu)return;const s=S.z[i];if(s.f>.005){g.fillStyle=`rgba(242,198,109,${.25+s.f*.6})`;g.beginPath();g.arc(x,y,6+s.f*R*.22,0,7);g.fill()}
let ly=y-12;const w=z.el.offsetWidth,l=Math.max(2,Math.min(aw-w-2,x-w/2));while(pris.some(b=>l<b[0]+b[2]&&l+w>b[0]&&Math.abs(ly-b[1])<26))ly+=26;pris.push([l,ly,w]);z.el.style.transform=`translate(${l}px,${ly}px)`});
S.b.forEach(b=>{const e=bul[b.id],z=Z[b.i].el;if(!e)return;e.hidden=z.hidden;e.style.transform=`translate(${Math.max(2,Math.min(aw-40,(z._x||0)-18))}px,${(z._y||0)-48}px)`});
requestAnimationFrame(dessin)}
let drag;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]};cv.onpointermove=e=>{if(!drag)return;view.lon-=(e.clientX-drag[0])*.3;view.lat=Math.max(-70,Math.min(70,view.lat+(e.clientY-drag[1])*.3));drag=[e.clientX,e.clientY]};cv.onpointerup=cv.onpointercancel=()=>drag=null;
$('neuf').onclick=()=>{S=neuf();sel=null;pause=false;acc=0;onglet=0;cle='';maj()};$('pause').onclick=()=>{pause=!pause;live()};document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{vit=+b.dataset.v;pause=false;live()});
try{S=JSON.parse(localStorage.getItem('jeu3'))}catch(e){}S=S||neuf();pause=S.depart!=null;live();requestAnimationFrame(dessin);
