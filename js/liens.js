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
