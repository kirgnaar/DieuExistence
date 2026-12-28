// Galaxie « Le test » : deux choix, une comparaison, une phrase
const VU=['La vie est possible','Les animaux souffrent','La nature suit des règles','Un message écrit dans les lois (imaginé)','Personne ne souffre (imaginé)'];
const QUI=['On ne sait pas','Il veut des êtres conscients','Il refuse la souffrance','Il veut qu’on le connaisse'];
const CAR=[
['Si on ignore ce qu’il veut, rien ne dit qu’il aurait fait de la vie.','Qui veut des êtres conscients fait un monde où l’on peut vivre.','Un monde vide lui irait aussi : personne n’y souffrirait.','Un monde vivant ne porte pas forcément sa signature.'],
['Un créateur inconnu pourrait vouloir cela ou non.','La conscience peut exister avec ou sans grande douleur.','C’est le contraire de ce qu’il voudrait.','La douleur fait douter qu’un auteur bienveillant cherche à se montrer.'],
['Rien ne dit qu’il aime les règles.','Pour apprendre et agir, il faut un monde régulier.','Des règles n’empêchent ni ne causent la douleur.','Des règles existent aussi bien sans auteur.'],
['Un message fait penser à un auteur.','Un message fait penser à un auteur.','Un message fait penser à un auteur, même s’il ne soulage personne.','C’est exactement ce qu’il ferait.'],
['Sans savoir ce qu’il veut, on ne peut rien en tirer.','Des êtres conscients peuvent souffrir ou non.','C’est exactement ce qu’il ferait.','L’absence de douleur ne montre personne.']];
const MAIS=['Nous ne pouvions de toute façon observer qu’un monde où la vie est possible.','La souffrance pourrait servir un bien caché. Mais alors il faut dire lequel.','Des êtres comme nous ne pourraient sans doute pas vivre dans un désordre total.','Cet auteur ne serait pas forcément Dieu.','Ce pourrait aussi être un heureux hasard.'];
const avantTest=paths;
paths=v=>{avantTest(v);if(at!=2)return;$('panel').classList.add('lecture');
const s=O[D.o][2][D.i],n=s=='+'?[3,1]:s=='−'?[1,3]:[2,2],m=D.mine||={};
const choix=(l,cur,cle)=>`<div class="row">${l.map((x,k)=>btn(x,cur==k,`D.${cle}=${k};save();draw()`)).join('')}</div>`;
const barre=(nom,x,col)=>`<p style="margin:6px 0 2px">${nom}</p><div style="height:14px;width:${x*30}%;background:${col};border-radius:7px"></div>`;
const juge=(k,q)=>`<p>${q}</p>${['Surprenant','Possible','Normal'].map((x,i)=>btn(x,m[k]==i+1,`D.mine.${k}=${i+1};save();draw()`)).join(' ')}`;
v.innerHTML=`<h2>Verrait-on la différence ?</h2><p>Imaginez deux mondes : l’un voulu par quelqu’un, l’autre sans intention. Un fait nous aide à choisir seulement s’il <b>surprend moins</b> dans l’un que dans l’autre.</p>
<h3>1. Que voit-on ?</h3>${choix(VU,D.o,'o')}<h3>2. Que voudrait le créateur ?</h3>${choix(QUI,D.i,'i')}
<div class="box" id="res"><h3>3. Ce fait est-il attendu ?</h3>${barre('Dans un monde voulu',n[0],'#f2c66d')}${barre('Dans un monde sans intention',n[1],'#8fc7e8')}<h3>${s=='+'?'Il penche vers « voulu »':s=='−'?'Il penche vers « sans intention »':'Il ne départage pas'}</h3><p><b>Pourquoi :</b> ${CAR[D.o][D.i]}</p><p><b>Mais :</b> ${MAIS[D.o]}</p></div>
<p class="m">Les barres illustrent le sens du jugement, ce ne sont pas des mesures. À retenir : changez le choix 2, et le même fait peut changer de camp.</p>
<details ${m.a||m.b?'open':''}><summary>Essayer avec votre exemple</summary><textarea aria-label="Votre exemple" placeholder="Si je voyais…" oninput="D.mine.t=this.value;save()">${esc(m.t)}</textarea>${juge('a','Dans un monde voulu, ce serait :')}${juge('b','Sans intention, ce serait :')}<p id="mien"><b>${m.a&&m.b?(m.a==m.b?'Votre fait ne départage pas.':m.a>m.b?'Votre fait penche vers « voulu ».':'Votre fait penche vers « sans intention ».'):'Répondez aux deux questions.'}</b></p></details>
<details><summary>Pour aller plus loin</summary><p>Pencher n’est pas prouver : tout dépend aussi de ce qu’on jugeait plausible au départ. Et personne ne sait avec certitude ce que ferait un créateur.</p><p><a href="https://plato.stanford.edu/archives/spr2006/entries/teleological-arguments/" target="_blank" rel="noopener">Stanford Encyclopedia : arguments téléologiques</a></p><p><a href="https://dc2.philarchive.org/rec/WEIFSA" target="_blank" rel="noopener">Discussion du filtre d’observation (2005)</a></p></details>`};
