// Phase 1 : mode Prophète. Religion fictive ; aucune tradition réelle n’est simulée.
const $=i=>document.getElementById(i),al=Math.random;
// nom, lat, lon, ouverture, pouvoir, tradition, voisins
const Z=[['Méditerranée',38,15,.7,.7,.5,[1,2,3]],['Proche-Orient',31,44,.5,.6,.8,[0,3,4]],['Europe du Nord',56,16,.5,.3,.4,[0]],['Afrique',4,20,.6,.3,.5,[0,1]],['Inde',22,78,.6,.5,.8,[1,5]],['Extrême-Orient',34,110,.4,.9,.7,[4]],['Amérique du Nord',42,-100,.5,.2,.5,[7]],['Amérique du Sud',-12,-60,.5,.5,.6,[6]]];
const VAL={Compassion:r=>.6,Savoir:r=>r[3],Ordre:r=>r[4],Crainte:r=>1-r[3]*.3};
const ARCH={
prophete:['Prophète','✨','Prêche 20 % plus fort','Révélation','+5 % de fidèles dans la région',30,1,'Visions répétées','Parole de feu',0],
gardien:['Gardien','🛡️','L’unité remonte chaque année','Concile','+25 d’unité',30,0,'Synodes réguliers','Autorité reconnue',12],
reformateur:['Réformateur','🔥','La foi grandit 20 % plus vite','Renouveau','−15 d’opposition, −8 d’unité',30,0,'Esprit d’ouverture','Grande réforme',-10],
diplomate:['Diplomate','👑','L’appui du prince rapporte 40 % de plus','Alliance','Forte poussée sans résistance, selon le pouvoir local',35,1,'Réseau de cours','Traité solennel',-6],
mystique:['Mystique','🌙','Les bulles apparaissent plus souvent','Extase','+12 d’influence',30,0,'Veilles','Illumination',-4],
voyageur:['Voyageur','🧭','Aucune région n’est trop lointaine','Périple','Implante la foi dans la région choisie',25,1,'Caravanes','Grande traversée',-4],
aucun:['Sans guide','…','Aucun don',0,'',0,0,'','',0]};
const tirage=()=>Object.keys(ARCH).slice(1,6).sort(()=>al()-.5).slice(0,3);
const NOMS=['Aïsen','Mira','Tovan','Ilé','Sefa','Oren','Naïl','Calla','Ruo','Dima'];
const OBJ={conv:['Conversion','60 % de l’humanité'],pres:['Présence','25 % dans chaque région'],sage:['Sagesse','40 % de fidèles et 70 d’unité pendant 50 ans']};
// identifiant:[branche, nom, coût, prérequis, effet]
const SK={recits:['Diffusion','Récits populaires',12,0,'La foi grandit 30 % plus vite'],march:['Diffusion','Routes marchandes',18,'recits','Passe mieux chez les voisins'],miss:['Diffusion','Missionnaires',22,'recits','Plein effet au loin'],reseau:['Diffusion','Réseaux mondiaux',40,'miss','Touche toute la planète'],
texte:['Doctrine','Textes fondateurs',14,0,'L’unité s’use deux fois moins'],rites:['Doctrine','Rites communs',18,'texte','L’unité remonte'],ecole:['Doctrine','Écoles de sagesse',24,'texte','Poussée dans les sociétés ouvertes'],univ:['Doctrine','Message universel',36,'ecole','La résistance retombe vite'],
entraide:['Résilience','Entraide',12,0,'Moins de résistance'],cache:['Résilience','Clandestinité',18,'entraide','Persécutions divisées par deux'],dialogue:['Résilience','Dialogue',26,'entraide','Opposition ralentie de 40 %'],reforme:['Résilience','Réforme continue',34,'dialogue','Schismes plus rares']};
const COUT={precher:5,aider:6,prince:10,disciple:8,punir:8};
let S;
const neuf=()=>({an:0,fin:null,depart:null,v:[],obj:'conv',dif:1,dur:500,age:30,chef:'Vous',trait:'prophete',xp:0,cd:0,pk:0,offre:tirage(),dis:[],coh:80,br:0,z:Z.map(()=>({f:0,res:0})),inf:12,ren:8,ev:null,der:-1,opp:0,sk:[],b:[],nb:0,j:[],tenu:0,succ:false});
const a_=k=>S.sk.includes(k),k_=()=>S.dur==200?1.12:S.dur==500?.46:.235;
const aff=i=>S.v.reduce((a,v)=>a+VAL[v](Z[i]),0)/2,lie=i=>a_('miss')||S.trait=='voyageur'||S.z[i].f>0||Z[i][6].some(n=>S.z[n].f>.05),total=()=>S.z.reduce((a,z)=>a+z.f,0)/8,borne=x=>Math.max(0,Math.min(1,x));
const note=m=>{S.j.unshift(`An ${S.an} · ${m}`);S.j.length=Math.min(12,S.j.length)};
function commencer(i){S.depart=i;S.z[i].f=.08;note(`Votre enseignement commence : ${Z[i][0]}.`)}
function progres(){if(S.obj=='conv')return total()/.6;if(S.obj=='pres')return S.z.reduce((a,z)=>a+Math.min(1,z.f/.25),0)/8;return(Math.min(1,total()/.4)+S.tenu/50)/2}
function acheter(k){const s=SK[k];if(a_(k)||S.ren<s[2]||(s[3]&&!a_(s[3]))||S.fin)return;S.ren-=s[2];S.sk.push(k);note(`Compétence acquise : ${s[1]}.`)}
const EV=[
['Famine','La faim frappe.',[['Partager les réserves',{p:-6,r:8,s:-15}],['Prier ensemble',{p:6,r:-3}],['Attendre',{r:-6,f:-3}]]],
['Un prince veut vous rejoindre','Sa cour le suivrait.',[['L’accueillir',{f:10,r:6,o:6,c:-5}],['Lui demander de patienter',{x:3,c:8}]]],
['Deux versions du message','Un disciple enseigne autrement.',[['Tolérer',{c:-8,r:6}],['Dialoguer longuement',{p:-5,x:3,c:6}],['Condamner',{c:8,r:-8,o:5}]]],
['On parle d’un prodige','La foule l’attribue au guide.',[['Laisser dire',{r:12,o:8,c:-4}],['Démentir',{r:-4,x:4,c:6}]]],
['La répression monte','Des fidèles sont arrêtés.',[['Protester au grand jour',{r:10,f:-4,o:4}],['Se réunir en secret',{p:6,r:-4}],['Négocier',{o:-10,c:-6}]]],
['Un savant vous conteste','Le débat sera public.',[['Débattre',{x:4,r:6,p:-4}],['Ignorer',{r:-5}]]],
['Un riche don','Il n’est pas sans attentes.',[['Accepter',{p:14,c:-10}],['Refuser',{r:7,x:2}]]],
['Épidémie','Les malades appellent à l’aide.',[['Les soigner soi-même',{r:11,s:-10,a:6}],['Éloigner les fidèles',{o:-4,r:-5}]]],
['Guerre aux frontières','Chaque camp réclame votre appui.',[['Prêcher la paix',{p:-6,r:8,o:-6}],['Choisir un camp',{f:8,o:10,c:-4}]]],
['Un pèlerinage naît','Les fidèles affluent vers un lieu.',[['L’organiser',{p:10,c:8,r:-3}],['Le laisser spontané',{x:3,r:3,c:-4}]]]];
const NOM_EF={p:'🙏',r:'⭐',x:'🎓',o:'Opposition',c:'Unité',f:'% fidèles',s:'% résistance',a:'ans au guide'};
function choisir(n){const ev=S.ev;if(!ev)return;const[t,,ch]=EV[ev.k],[lib,e]=ch[n],z=S.z[ev.i];S.ev=null;
S.inf=Math.max(0,Math.min(60,S.inf+(e.p||0)));S.ren=Math.max(0,Math.min(99,S.ren+(e.r||0)));S.xp=Math.max(0,S.xp+(e.x||0));S.opp=Math.max(0,S.opp+(e.o||0));S.coh=Math.max(0,Math.min(100,S.coh+(e.c||0)));
z.f=borne(z.f+(e.f||0)/100);z.res=borne(z.res+(e.s||0)/100);S.age+=e.a||0;note(`${t} (${Z[ev.i][0]}) : ${lib.toLowerCase()}.`)}
function former(k){if(S.fin||S.succ||S.xp<3||S.dis.length>2)return;S.xp-=3;const t=S.offre[k],n=NOMS[al()*NOMS.length|0];S.dis.push({n,t});S.offre=tirage();note(`${n}, ${ARCH[t][0]}, vous rejoint.`)}
function pouvoir(i){const a=ARCH[S.trait];if(!a[3]||S.cd>0||S.fin||S.succ||(a[6]&&i==null))return;const m=S.pk>1?1.6:1,z=S.z[i];
if(S.trait=='prophete')z.f=borne(z.f+.05*m);if(S.trait=='gardien')S.coh=Math.min(100,S.coh+25*m);if(S.trait=='reformateur'){S.opp=Math.max(0,S.opp-15*m);S.coh=Math.max(0,S.coh-8)}
if(S.trait=='diplomate')z.f=borne(z.f+.11*Z[i][4]*m);if(S.trait=='mystique')S.inf=Math.min(60,S.inf+12*m);if(S.trait=='voyageur')z.f=borne(z.f+.04*m);
S.cd=S.pk?a[5]/2|0:a[5];note(`${a[3]}${a[6]?' : '+Z[i][0]:''}.`)}
function talent(){const c=S.pk?6:3;if(S.pk>1||S.xp<c)return;S.xp-=c;S.pk++;note(`Talent acquis : ${ARCH[S.trait][7+S.pk-1]}.`)}
function agir(a,i){if(S.fin||S.succ||S.inf<COUT[a])return;S.inf-=COUT[a];const z=S.z[i],p=i!=null&&lie(i)?1:.35;
if(a=='precher'){z.f=borne(z.f+(.03+.05*aff(i))*(1-z.res)*p*(S.trait=='prophete'?1.2:1));note(`Prédication : ${Z[i][0]}.`)}
if(a=='aider'){z.res=borne(z.res-.25);z.f=borne(z.f+.02*p);S.coh+=4;S.opp=Math.max(0,S.opp-3);note(`Vos fidèles secourent : ${Z[i][0]}.`)}
if(a=='prince'){z.f=borne(z.f+.18*Z[i][4]*p*(S.trait=='diplomate'?1.4:1));z.res=borne(z.res+.25);S.coh-=6;S.opp+=3;note(`Le pouvoir vous soutient : ${Z[i][0]}.`)}
if(a=='punir'){S.ren=Math.max(0,S.ren-4);S.coh+=18;S.opp+=6;S.z.forEach(z=>{z.res=borne(z.res+.12);z.f*=.96});note('Les dissidents sont punis. La peur s’installe.')}
S.coh=Math.min(100,S.coh)}
function finir(t,d){S.fin=[t,`${d} Fidèles : ${(total()*100).toFixed(0)} %, ${S.br} schisme(s), an ${S.an}.`]}
function annee(){if(S.fin||S.succ||S.ev||S.depart==null)return;S.an++;S.age++;S.cd=Math.max(0,S.cd-1);if(S.an%4==0)S.xp++;if(S.trait=='gardien')S.coh+=.15;const k=k_();S.inf=Math.min(60,S.inf+k*(.5+total()*2.6)*(.5+S.coh/160));S.ren=Math.min(99,S.ren+k*(.22+S.z.filter(z=>z.f>.1).length*.14));const av=S.z.map(z=>z.f);
S.z.forEach((z,i)=>{const avant=z.res,g=k*(.0033+.0066*aff(i))*(a_('recits')?1.3:1)*(a_('ecole')?1+Z[i][3]*.6:1)*(S.trait=='reformateur'?1.2:1);
z.f+=g*z.f*(1-z.f)*(1-z.res);if(Z[i][6].some(n=>av[n]>.2))z.f+=k*.0012*(a_('march')?3:1)*(1-z.res);if(a_('reseau')&&total()>.1)z.f+=k*.0015*(1-z.res);
z.res+=k*((z.f>.4?.01*Z[i][5]:0)-.005-(a_('entraide')?.003:0)-(a_('univ')?.008:0)+(S.v.includes('Crainte')&&z.f>.1?.005:0));
if(z.res>.6){z.f-=k*(a_('cache')?.005:.01);if(avant<=.6)note(`Persécutions : ${Z[i][0]}.`)}z.res=borne(z.res);z.f=borne(z.f)});
const res=S.z.reduce((a,z)=>a+z.res,0)/8;S.opp+=k*(1.25*total()+2*res+.3)*(a_('dialogue')?.6:1)*S.dif;
S.coh+=k*((a_('rites')?.4:0)-S.z.filter(z=>z.f>.1).length*.25*(a_('texte')?.5:1));
if(S.coh<35&&al()<(a_('reforme')?.03:.11)*k){S.br++;S.coh=62;S.ren=Math.max(0,S.ren-8);S.z.forEach(z=>z.f*=.84);note(`Schisme : les « ${NOMS[al()*NOMS.length|0]}ites » s’en vont.`)}
S.b=S.b.filter(b=>--b.t>0);const la=S.z.map((z,i)=>i).filter(i=>S.z[i].f>.03);
if(la.length&&S.b.length<3&&al()<(S.trait=='mystique'?.2:.12))S.b.push({id:++S.nb,i:la[al()*la.length|0],r:S.z.some(z=>z.res>.3)&&al()<.4?1:0,t:12});
if(la.length&&al()<.065){let n=al()*EV.length|0;if(n==S.der)n=(n+1)%EV.length;S.der=n;S.ev={k:n,i:la[al()*la.length|0]}}
S.coh=Math.max(0,Math.min(100,S.coh));S.tenu=total()>=.4&&S.coh>=70?S.tenu+1:0;
if(total()<.004)finir('Disparition','Plus personne ne transmet votre parole.');
else if(S.opp>=100)finir('Rejet mondial','L’opposition organisée a fait taire votre mouvement.');
else if(progres()>=1&&(S.obj!='sage'||S.tenu>=50))finir(res>.35?'Victoire amère':'Victoire',`Objectif « ${OBJ[S.obj][0]} » atteint.`);
else if(S.an>=S.dur)finir(total()>.3?'Grande tradition':'Survivance','Le temps est écoulé sans atteindre l’objectif.');
else if(S.age>=65&&al()<(S.age-62)/130)S.succ=true}
function heriter(n){const d=S.dis.splice(n,1)[0];S.succ=false;S.age=30+(al()*4|0)*5;S.cd=0;S.pk=0;S.xp=(S.xp/2|0)+3;
if(!d){S.chef='Personne';S.trait='aucun';S.coh=Math.max(0,S.coh-30);note('Aucun héritier : les communautés se dispersent.')}else{S.chef=d.n;S.trait=d.t;S.coh=Math.max(0,Math.min(100,S.coh+ARCH[d.t][9]));note(`${d.n}, ${ARCH[d.t][0]}, prend la suite.`)}}
// Interface
const cv=$('ciel'),g=cv.getContext('2d'),view={lat:30,lon:30};let sel=null,W,H,vit=1,pause=false,acc=0,last=0,cle='',onglet=0,bul={};
const save=()=>{try{localStorage.setItem('jeu5',JSON.stringify(S))}catch(e){}};
const B=(t,js,on,c)=>`<button onclick="${js}" ${c!=null?`data-c="${c}"`:''} ${on?'class="on"':''}>${t}</button>`;
Z.forEach((z,i)=>{const b=document.createElement('button');b.onclick=()=>{if(S.v.length<2)return;if(S.depart==null){commencer(i);pause=false}sel=i;onglet=0;view.lat=z[1];view.lon=z[2];maj()};z.el=b;$('labels').append(b)});
const ICO={recits:'📖',march:'🐪',miss:'🧭',reseau:'🌐',texte:'📜',rites:'🕯️',ecole:'🏛️',univ:'♾️',entraide:'🤝',cache:'🕶️',dialogue:'🕊️',reforme:'🔄'},BR=['Diffusion','Doctrine','Résilience'],POS=[[50,14],[20,50],[78,50],[78,86]];
let br=0,noeud='recits';
function arbre(){const l=Object.entries(SK).filter(e=>e[1][0]==BR[br]),s=SK[noeud],libre=k=>!SK[k][3]||a_(SK[k][3]);
return`<div class="row">${BR.map((n,k)=>B(`${n} ${Object.keys(SK).filter(x=>SK[x][0]==n&&a_(x)).length}/4`,`br=${k};noeud=Object.keys(SK)[${k*4}];maj()`,br==k)).join('')}</div><div class="arbre"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${[[0,1],[0,2],[2,3]].map(([p,c])=>`<line x1="${POS[p][0]}" y1="${POS[p][1]}" x2="${POS[c][0]}" y2="${POS[c][1]}" class="${a_(l[c][0])?'pris':''}"/>`).join('')}</svg>${l.map(([k,x],i)=>`<button class="noeud ${a_(k)?'pris':libre(k)?'libre':'ferme'} ${noeud==k?'vise':''}" style="left:${POS[i][0]}%;top:${POS[i][1]}%" onclick="noeud='${k}';maj()"><i>${ICO[k]}</i>${x[1]}</button>`).join('')}</div>
<div class="box"><h3>${ICO[noeud]} ${s[1]}</h3><p>${s[4]}.</p>${a_(noeud)?'<b>✓ Acquis</b>':libre(noeud)?`<button onclick="acheter('${noeud}');maj()" data-r="${s[2]}">Acquérir · ${s[2]} ⭐</button>`:`<span class="m">Demande d’abord : ${SK[s[3]][1]}</span>`}</div>`}
function ui(){let h;
if(S.depart==null)h=`<h3>Préparer la partie</h3><p>Deux valeurs</p><div class="row">${Object.keys(VAL).map(v=>B(v,`val('${v}')`,S.v.includes(v))).join('')}</div><p>Objectif</p><div class="row">${Object.entries(OBJ).map(([k,o])=>B(o[0],`regle('obj','${k}')`,S.obj==k)).join('')}</div><p class="m">${OBJ[S.obj][1]}, avant que l’opposition n’atteigne 100 %.</p><p>Difficulté</p><div class="row">${[['Facile',.7],['Normale',1],['Difficile',1.6]].map(([n,d])=>B(n,`regle('dif',${d})`,S.dif==d)).join('')}</div><p>Durée</p><div class="row">${[200,500,1000].map(d=>B(d+' ans',`regle('dur',${d})`,S.dur==d)).join('')}</div><p><b>${S.v.length<2?'Choisissez vos valeurs.':'Touchez votre région de naissance.'}</b></p>`;
else if(S.fin)h=`<h3>${S.fin[0]}</h3><p>${S.fin[1]}</p>`;
else if(S.ev){const[t,d,ch]=EV[S.ev.k];h=`<h3>${t} · ${Z[S.ev.i][0]}</h3><p>${d} Le temps est arrêté.</p>`+ch.map(([l,e],n)=>`<button class="choix" onclick="choisir(${n});maj()"><b>${l}</b><br>${Object.entries(e).map(([c,v])=>`<span class="${(c=='o'||c=='s'||c=='a'?-v:v)>0?'plus':'moins'}">${v>0?'+':'−'}${Math.abs(v)} ${NOM_EF[c]}</span>`).join(' ')}</button>`).join('')}
else if(S.succ)h=`<h3>${S.chef=='Vous'?'Vous mourez':'Le guide meurt'}. Qui succède ?</h3>`+(S.dis.length?S.dis.map((d,k)=>`<p>${B(ARCH[d.t][1]+' '+d.n+', '+ARCH[d.t][0],`heriter(${k});maj()`)} <span class="m">${ARCH[d.t][2]}. Pouvoir : ${ARCH[d.t][3]}.</span></p>`).join(''):B('Personne n’a été formé',"heriter(0);maj()"));
else{const o=`<div class="row">${['Monde','Arbre','Guide','Journal'].map((n,k)=>B(n,`onglet=${k};maj()`,onglet==k)).join('')}</div>`,a=ARCH[S.trait];
const don=a[3]?`<button class="don" onclick="pouvoir(sel);maj()" ${S.cd||(a[6]&&sel==null)?'disabled':''}>${a[1]} ${a[3]} <span id="cd"></span></button>`:'';
if(onglet==1)h=o+arbre();
else if(onglet==2)h=o+`<h3>${a[1]} ${S.chef} · ${a[0]}</h3><p>${a[2]}.</p>`+(a[3]?`<p><b>${a[3]}</b> : ${a[4]}${a[6]?' (choisir une région)':''}.</p>${don}<p>🎓 Expérience : ${S.xp}</p><div class="chaine">${[0,1].map(k=>`<div class="talent ${S.pk>k?'pris':''}"><b>${a[7+k]}</b><br><span class="m">${k?'Pouvoir 60 % plus fort':'Recharge deux fois plus courte'}</span><br>${S.pk>k?'✓ Acquis':S.pk==k?`<button onclick="talent();maj()" ${S.xp<(k?6:3)?'disabled':''}>${k?6:3} exp.</button>`:'🔒'}</div>`).join('')}</div>`:'')+`<h3>Former un héritier (${S.dis.length}/3)</h3>${S.offre.map((t,k)=>`<p><button onclick="former(${k});maj()" data-x="${S.dis.length>2?999:3}">${ARCH[t][1]} ${ARCH[t][0]} · 3 🎓</button><br><span class="m">${ARCH[t][2]}. ${ARCH[t][3]} : ${ARCH[t][4]}.</span></p>`).join('')}<p>${S.dis.map(d=>ARCH[d.t][1]+' '+d.n).join(' · ')}</p>`;
else if(onglet==3)h=o+'<div id="journal"></div>';
else h=o+'<p id="log"></p>'+(sel==null?'<p>Touchez une région.</p>':`<h3>${Z[sel][0]}</h3><div id="reg"></div><div class="row">${B('🗣️ Prêcher · 5',"act('precher')",0,5)}${B('🍞 Secourir · 6',"act('aider')",0,6)}${B('👑 Prince · 10',"act('prince')",0,10)}</div>`)+`<div class="row">${don}${B('⚖️ Punir · 8',"act('punir')",0,8)}</div>`}
$('panel').innerHTML=h;$('panel').scrollTop=0}
const barre=(n,v,c)=>`<div class="bar"><i style="width:${Math.min(100,v)}%;background:${c}"></i><span>${n} ${Math.floor(v)} %</span></div>`;
function live(){const k=[S.v,S.obj,S.dur,S.depart,!!S.fin,S.succ,S.dis.length,S.sk.length,sel,onglet,S.xp,S.pk,S.cd>0,S.trait,noeud,br,S.ev&&S.ev.k+'-'+S.an].join('|');if(k!=cle){cle=k;ui()}
$('etat').innerHTML=S.depart==null?'':`<b>An ${S.an}/${S.dur}</b> · ${S.chef}, ${S.age} ans · unité ${S.coh.toFixed(0)}<br>fidèles ${(total()*100).toFixed(0)} %<div class="res"><span>🙏 Prière <b>${S.inf.toFixed(0)}</b></span><span>⭐ Renommée <b>${S.ren.toFixed(0)}</b></span><span>🎓 Expér. <b>${S.xp}</b></span></div>`+barre(OBJ[S.obj][0],progres()*100,'#8a6a1f')+barre('Opposition',S.opp,'#a83d52');
$('panel').classList.toggle('grand',S.depart!=null&&(onglet==1||onglet==2));if($('cd'))$('cd').textContent=S.cd?`(${S.cd} ans)`:'';if($('log'))$('log').textContent=S.j[0]||'';if($('journal'))$('journal').innerHTML=S.j.map(m=>`<p>${m}</p>`).join('');if($('reg')){const z=S.z[sel];$('reg').innerHTML=barre('Fidèles',z.f*100,'#8a6a1f')+barre('Résistance',z.res*100,'#a83d52')+(lie(sel)?'':'<p class="m">Région lointaine : effet réduit.</p>')}
$('panel').querySelectorAll('[data-c]').forEach(b=>b.disabled=S.inf<+b.dataset.c);$('panel').querySelectorAll('[data-r]').forEach(b=>b.disabled=S.ren<+b.dataset.r);$('panel').querySelectorAll('[data-x]').forEach(b=>b.disabled=S.xp<+b.dataset.x);
Z.forEach((z,i)=>{const t=z[0]+(S.z[i].f>.005?` ${(S.z[i].f*100).toFixed(0)} %`:'');if(z.el.textContent!=t)z.el.textContent=t});
for(const id in bul)if(!S.b.some(b=>b.id==id)){bul[id].remove();delete bul[id]}
S.b.forEach(b=>{if(bul[b.id])return;const e=document.createElement('button');e.className='bulle'+(b.r?' rouge':'');e.textContent=b.r?'!':b.id%2?'⭐':'🙏';e.ariaLabel=b.r?'Apaiser une tension':'Recueillir un témoignage';e.onclick=()=>{if(b.r){S.z[b.i].res=borne(S.z[b.i].res-.2);S.opp=Math.max(0,S.opp-2)}else if(b.id%2)S.ren=Math.min(99,S.ren+3);else S.inf=Math.min(60,S.inf+4);S.b=S.b.filter(x=>x.id!=b.id);maj()};bul[b.id]=e;$('labels').append(e)});
$('pause').textContent=pause?'▶':'❚❚';document.querySelectorAll('[data-v]').forEach(b=>b.className=b.dataset.v==vit?'on':'')}
const maj=()=>{save();live()},act=a=>{agir(a,sel);maj()},val=v=>{S.v=S.v.includes(v)?S.v.filter(x=>x!=v):[...S.v,v].slice(-2);maj()},regle=(k,v)=>{S[k]=v;maj()};
function temps(t){const dt=Math.min(.25,(t-last)/1000||0);last=t;if(!pause&&!document.hidden&&S.depart!=null&&!S.fin&&!S.succ&&!S.ev){acc+=dt*vit;if(acc>=1){while(acc>=1){acc--;annee()}maj()}}}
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
try{S=JSON.parse(localStorage.getItem('jeu5'))}catch(e){}S=S||neuf();pause=S.depart!=null;live();requestAnimationFrame(dessin);
