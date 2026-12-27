let D={a:[],n:'',snap:[],o:0,i:0,r:[]};try{Object.assign(D,JSON.parse(localStorage.getItem('dieu1'))||{})}catch(e){}
let tab='Chaîne',sel=0;
const save=()=>{try{localStorage.setItem('dieu1',JSON.stringify(D))}catch(e){}};
const C={o:'var(--ok)',d:'var(--dt)',n:'var(--no)'},L={o:'J’accorde',d:'Je doute',n:'Je refuse'};
const btn=(t,on,js)=>`<button aria-pressed="${on}" onclick="${js}">${t}</button>`;
const conflicts=h=>S.map((s,i)=>(D.a[i]=='o'&&h[1][i]=='0')||(D.a[i]=='n'&&h[1][i]=='1')?s[1]:0).filter(Boolean);
function reach(){let i=0;while(i<7&&D.a[i]=='o')i++;return i}
function chain(){const r=reach(),s=S[sel];
let g='<svg viewBox="0 0 360 390" role="group" aria-label="Constellation des sauts">';
let l='';['Quelque chose existe',...S.map(x=>x[1])].forEach((t,k)=>{const x=k%2?120:55,y=22+k*49;
if(k)l+=`<line x1="${(k-1)%2?120:55}" y1="${y-49}" x2="${x}" y2="${y}" stroke="${k<=r?'#f2c66d':'#343a6b'}" stroke-width="2" ${k>r?'stroke-dasharray="4 5"':''}/>`;
g+=`<g ${k?`tabindex="0" role="button" style="cursor:pointer" onclick="sel=${k-1};draw()" onkeydown="if(event.key=='Enter'){sel=${k-1};draw()}"`:''}><circle cx="${x}" cy="${y}" r="${k-1==sel?13:8}" fill="${k?C[D.a[k-1]]||'#343a6b':'#f2c66d'}"/><text x="${x+22}" y="${y+5}" fill="#eae6f5" font-size="16">${t}</text></g>`});
let w=[];if(D.a[2]=='n'&&(D.a[3]=='o'||D.a[4]=='o'))w.push('Vous refusez la conscience mais accordez l’intelligence ou l’intention. Qu’est-ce que comprendre ou vouloir sans rien éprouver ?');
if(D.a[4]=='n'&&D.a[5]=='o')w.push('Vous accordez la création voulue en refusant l’intention : ces deux réponses se contredisent.');
const gap=D.a.findIndex((v,i)=>v=='o'&&i>r);
if(gap>-1)w.push(`Vous accordez « ${S[gap][1]} » sans la chaîne qui y mène. Il vous faut un autre argument.`);
return `<h2>Où votre raisonnement s’arrête-t-il&nbsp;?</h2><p>Touchez une galaxie ou un numéro, puis prenez position.</p>${g.replace('>','>'+l)}</svg>
<div class="box">${r==7?'Vous accordez les sept sauts. Testez maintenant le plus fragile à vos yeux.':`Chaîne continue jusqu’à : <b>${r?S[r-1][1]:'Quelque chose existe'}</b>. Le saut suivant n’est pas acquis.`}${w.map(t=>`<p style="color:var(--no)">${t}</p>`).join('')}</div>
<article><h3>${s[0]}</h3><p>${s[2]}</p><details><summary>L’objection la plus forte</summary><p>${s[3]}</p><details><summary>La réplique</summary><p>${s[4]}</p><details><summary>La limite de la réplique</summary><p>${s[5]}</p></details></details></details>
<div class="row">${['o','d','n'].map(k=>btn(L[k],D.a[sel]==k,`D.a[${sel}]='${k}';save();draw()`)).join('')}</div>${sel<6?btn('Saut suivant',false,'sel++;draw()'):''}</article>`}
function hyps(){const list=H.map(h=>[h,conflicts(h)]).sort((a,b)=>a[1].length-b[1].length);
return `<h2>Ce que vos positions laissent ouvert</h2><p class="m">${D.a.some(Boolean)?'Classement par nombre de conflits avec vos réponses. Ce n’est pas une probabilité, et un doute n’élimine rien.':'Répondez dans la chaîne pour voir les hypothèses réagir.'}</p>`+list.map(([h,c])=>`<article><h3>${h[0]}</h3><p style="color:${c.length?'var(--no)':'var(--ok)'}">${c.length?'En conflit sur : '+c.join(', '):'Compatible avec vos réponses'}</p><details><summary>Examiner</summary><p><b>Explique :</b> ${h[2]}</p><p><b>Laisse ouvert :</b> ${h[3]}</p><p><b>Difficulté :</b> ${h[4]}</p></details></article>`).join('')}
function test(){const o=O[D.o],v=o[2][D.i];
return `<h2>Univers voulu ou sans intention ?</h2><p>Une observation ne départage que si elle est plus attendue d’un côté que de l’autre. Choisissez-en une.</p><div class="row">${O.map((x,k)=>btn(x[0],D.o==k,`D.o=${k};save();draw()`)).join('')}</div><p>Et le créateur supposé voudrait :</p><div class="row">${I.map((x,k)=>btn(x,D.i==k,`D.i=${k};save();draw()`)).join('')}</div>
<div class="box"><p class="m">${o[1]}</p><h3>${{'+':'Favorise une intention','−':'Pèse contre cette intention','=':'Ne départage pas'}[v]}</h3><p>${o[3]}</p></div>
<p>Changez seulement l’intention supposée : le verdict peut changer sans que le monde change. Ces jugements qualitatifs sont une proposition discutable, pas un calcul.</p>`}
function story(){return '<h2>L’horloge sans horloger</h2><p class="m">Expérience de pensée, qui ne prouve rien à elle seule.</p>'+R.map((q,i)=>i%2&&D.r[i-1]==null?'':`${q[2]?`<h2>${q[2]}</h2>`:''}<article><p>${q[0]}</p><div class="row">${q[1].map((c,k)=>btn(c[0],D.r[i]===k,`D.r[${i}]=${k};save();draw()`)).join('')}</div>${D.r[i]!=null?`<div class="box">${q[1][D.r[i]][1]}</div>`:''}</article>`).join('')}
function notes(){return `<h2>Carnet</h2><label for="n">Qu’est-ce qui vous ferait changer d’avis ?</label><textarea id="n" rows="5" oninput="D.n=this.value;save()">${D.n.replace(/</g,'&lt;')}</textarea><div class="row">${btn('Figer ma position',false,"D.snap.push([new Date().toLocaleDateString('fr-FR'),reach(),H.filter(h=>!conflicts(h).length).map(h=>h[0])]);save();draw()")}</div>
${D.snap.map(x=>`<p>${x[0]} : ${x[1]} saut(s) accordé(s) d’affilée. Compatibles : ${x[2].join(', ')||'aucune hypothèse'}.</p>`).join('')}<article><h3>Et les IA ?</h3><p>Les analyses de départ, et ce contenu rédigé par Claude, viennent de modèles nourris de textes humains. Leur accord ne fait pas trois témoins indépendants. La forme en sept sauts est elle-même un choix : quelqu’un qui part d’une expérience vécue ne raisonne pas ainsi.</p></article>`}
function facts(){return '<h2>Les faits face à la chaîne</h2><p class="m">Un fait, puis deux lectures. Aucune étude citée ne porte sur l’existence de Dieu.</p>'+F.map(f=>`<article><h3>${f[0]}</h3><p><b>Établi :</b> ${f[2]}</p><p><b>Inconnu :</b> ${f[3]}</p><details><summary>Comparer les lectures</summary><p><b>Avec intention :</b> ${f[4]}</p><p><b>Sans :</b> ${f[5]}</p></details><p><b>Prudence :</b> ${f[6]}</p><p><a style="color:var(--dt)" href="${f[8]}" target="_blank" rel="noopener">${f[7]}</a></p>${btn('Voir le saut : '+S[f[1]][1],false,`sel=${f[1]};tab='Chaîne';draw();scrollTo(0,0)`)}</article>`).join('')}
const V={'Chaîne':chain,'Hypothèses':hyps,'Le test':test,'Faits':facts,'Récit':story,'Carnet':notes};
function draw(){document.getElementById('nav').innerHTML=Object.keys(V).map(k=>btn(k,k==tab,`tab='${k}';draw();scrollTo(0,0)`)).join('');document.getElementById('v').innerHTML=V[tab]()}
draw();
