// Relations entre idées, laboratoire et annotations
const esc=t=>(t||'').replace(/&/g,'&amp;').replace(/</g,'&lt;');
const RECIT={3:'Récit : une fonction prouve-t-elle un esprit ?',5:'Récit : exister est-il un indice ?'};
const LAB=[['c','Conscient'],['v','Veut des êtres conscients'],['b','Parfaitement bon'],['t','Tout-puissant'],['r','Veut être reconnu'],['s','Le monde contient de grandes souffrances'],['d','Des gens sincères doutent de son existence']];
// conditions (! = absent), titre, réplique, limite
const T=[
[['v','!c'],'Vouloir sans être conscient','« Vouloir » désignerait une simple orientation, comme une plante vers la lumière.','Ce n’est alors plus une intention : le saut « Il veut » est abandonné.'],
[['b','!c'],'Être bon sans rien éprouver ni choisir','La bonté désignerait ce dont dépendent les biens.','Ce n’est plus la bonté d’un agent : le mot a changé de sens.'],
[['b','t','s'],'Bonté, puissance et souffrance','Certains biens, comme le courage ou la liberté, exigeraient la possibilité du mal.','Cela couvre mal la douleur qui ne forme ni ne libère personne.'],
[['r','t','d'],'Vouloir être reconnu et rester discret','Une évidence écrasante supprimerait la liberté de chercher.','On peut connaître quelqu’un avec certitude et rester libre envers lui.']];
V['Laboratoire']=()=>{D.lab||={};const on=k=>!!D.lab[k],found=T.filter(t=>t[0].every(c=>c[0]=='!'?!on(c[1]):on(c)));
return `<h2>Construisez un créateur</h2><p class="m">Expérience de pensée. Activez des propriétés et observez les tensions.</p><div class="row">${LAB.map(([k,n])=>btn(n,on(k),`D.lab.${k}=!D.lab.${k};save();draw()`)).join('')}</div>`+(found.length?found.map(t=>`<div class="box"><h3>Tension : ${t[1]}</h3><p><b>Réplique :</b> ${t[2]}</p><p><b>Limite :</b> ${t[3]}</p></div>`).join(''):'<p>Aucune des tensions modélisées ici. Cela ne prouve pas la cohérence.</p>')};
function paths(v){D.m||={};const add=h=>v.insertAdjacentHTML('beforeend',h);
if(at==0&&item!=null){const k=sel,c=[];
F.forEach((f,i)=>{if(f[1]==k)c.push(btn('Fait : '+f[0],false,`go(3,${i})`))});
H.forEach((h,i)=>{if(h[1].indexOf('0')==k)c.push(btn('S’arrête ici : '+h[0],false,`go(1,${i})`))});
if(RECIT[k])c.push(btn(RECIT[k],false,'go(4,null)'));
if(k>=4)c.push(btn('Tester au laboratoire',false,'go(6,null)'));
add(`<h3>Chemins</h3><div class="row">${c.join('')}</div><textarea aria-label="Annotation" placeholder="Votre annotation sur ce saut" oninput="D.m[${k}]=this.value;save()">${esc(D.m[k])}</textarea>`)}
if(at==1&&item!=null)add('<h3>Remonter à ses sauts</h3><div class="row">'+S.map((s,k)=>{const a=H[item][1][k];return a=='-'?'':btn((a=='1'?'Affirme : ':'Nie : ')+s[1],false,`go(0,${k})`)}).join('')+'</div>');
if(at==5)add(Object.entries(D.m).filter(e=>e[1]).map(([k,t])=>`<p><b>${S[k][1]}</b> : ${esc(t)}</p>`).join(''))}
// Récit à embranchements : chaque choix ouvre une autre question
const VIDE={a:['Une intelligence existe sans corps, sans matière, sans espace.',[['C’est concevable','b'],['Ce ne l’est pas','c']]],
b:['Pense-t-elle une chose après l’autre ?',[['Oui, elle change','d'],['Non, tout lui est présent','e']]],
c:['Qu’est-ce qui l’interdit ?',[['La logique','f'],['L’expérience','g']]],
d:['Elle vit alors dans une sorte de temps, sans espace. Ce temps a-t-il commencé ? Si oui, la question de l’origine revient pour elle.',4],
e:['Elle ne délibère pas, n’apprend rien, n’attend rien. Que reste-t-il alors de « penser » et de « vouloir » ?',4],
f:['Il faut montrer la contradiction. « Pensée sans support » n’en contient pas à première vue, contrairement à « cercle carré ». Mais ne pas en voir n’est pas prouver qu’il n’y en a pas.',2],
g:['Tous les esprits connus ont un support : cela rend la chose douteuse sans l’exclure, car vous raisonnez de l’intérieur de l’univers vers ce qui le fonderait.',2]};
V['Récit']=()=>{const n=VIDE[D.p]?D.p:'a',[t,s]=VIDE[n];return story()+`<h2>La conscience dans le vide</h2><article><p>${t}</p><div class="row">${Array.isArray(s)?s.map(c=>btn(c[0],false,`D.p='${c[1]}';save();draw()`)).join(''):btn('Voir le saut : '+S[s][1],false,`go(0,${s})`)}${n!='a'?btn('Recommencer',false,"D.p='a';save();draw()"):''}</div></article>`};
