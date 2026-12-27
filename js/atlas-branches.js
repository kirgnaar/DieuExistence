// Arbre des branches : « > » = profondeur ; nom|repère|explication|lieu
const B={},pile=[];
`Christianisme|Ier siècle|Foi en Jésus Christ, issue du judaïsme.|isr
>Églises orthodoxes orientales|451|Refusent la définition de Chalcédoine sur les deux natures du Christ : coptes, arméniens, éthiopiens, syriaques.
>Église de l’Orient|Ve siècle|Tradition syriaque héritière des débats du concile d’Éphèse (431).
>Catholicisme|rupture de 1054|Communion autour de l’évêque de Rome, le pape.
>>Église latine||La plus nombreuse, de rite romain principalement.
>>Églises catholiques orientales||Rites orientaux, en communion avec Rome : maronites, melkites, etc.
>Orthodoxie|rupture de 1054|Églises autocéphales de tradition byzantine, sans pape.
>>Églises grecques||Constantinople, Grèce, Chypre.
>>Églises slaves et roumaine||Russe, serbe, bulgare, roumaine, entre autres.
>Protestantisme|1517|Issu de la Réforme : autorité de l’Écriture, salut par la foi.
>>Luthéranisme|XVIe siècle|Héritier de Martin Luther.
>>Églises réformées|XVIe siècle|Zwingli et Calvin ; presbytériens.
>>Anglicanisme|1534|Né de la rupture d’Henri VIII ; se veut aussi catholique et réformé.
>>Anabaptisme|1525|Baptême des croyants ; mennonites, amish.
>>Baptisme|1609|Baptême des croyants et autonomie des assemblées.
>>Méthodisme|XVIIIe siècle|Mouvement de Wesley, issu de l’anglicanisme.
>>Pentecôtisme|début XXe siècle|Accent sur les dons de l’Esprit.
>>Adventisme|XIXe siècle|Attente du retour du Christ.
>Restaurationnisme|XIXe siècle|Veut restaurer l’Église d’origine. Les grandes Églises contestent le caractère chrétien de certains de ces groupes.
>>Mormons|1830|Ajoutent à la Bible le Livre de Mormon.
>>Témoins de Jéhovah|années 1870|Rejettent la Trinité ; nom adopté en 1931.
Islam|VIIe siècle|Soumission au Dieu unique, révélation reçue par Muhammad.|mec
>Sunnisme||Courant majoritaire, attaché à la Sunna et au consensus.
>>Hanafisme|VIIIe siècle|École juridique d’Abu Hanifa.
>>Malikisme|VIIIe siècle|École de Malik, répandue au Maghreb.
>>Chaféisme|IXe siècle|École d’al-Chafii.
>>Hanbalisme|IXe siècle|École d’Ibn Hanbal.
>>>Wahhabisme|XVIIIe siècle|Réforme rigoriste née en Arabie.
>Chiisme|VIIe siècle|Ali et sa descendance comme guides légitimes.
>>Duodécimains||Douze imams ; majoritaires en Iran et en Irak.
>>>Bábisme|1844|Mouvement né en Iran, à l’origine d’une religion distincte.
>>>>Bahaïsme|1863|Religion indépendante fondée par Bahá’u’lláh.
>>Ismaéliens|VIIIe siècle|Autre lignée d’imams ; l’Aga Khan guide les nizarites.
>>>Druzes|XIe siècle|Issus de l’ismaélisme, devenus une tradition distincte.
>>Zaydites|VIIIe siècle|Surtout au Yémen.
>>Alaouites|IXe-Xe siècles|Tradition syrienne issue du milieu chiite.
>Ibadisme|VIIe-VIIIe siècles|Ni sunnite ni chiite ; Oman notamment.
>Soufisme|à partir du VIIIe siècle|Voie mystique transversale, présente surtout dans le sunnisme et aussi le chiisme.
Judaïsme|Antiquité|Alliance, Torah et peuple d’Israël.|isr
>Judaïsme rabbinique|à partir du Ier siècle|Torah écrite et tradition orale.
>>Orthodoxe||Fidélité à la loi juive ; haredim et modernes.
>>>Hassidisme|XVIIIe siècle|Mouvement mystique et populaire.
>>Massorti (conservative)|XIXe siècle|Loi juive évolutive.
>>Réformé et libéral|XIXe siècle|Adaptation à la modernité.
>>Reconstructionnisme|XXe siècle|Le judaïsme comme civilisation.
>Karaïsme|VIIIe siècle|Écriture seule, sans Talmud.
Hindouisme|traditions anciennes|Ensemble de traditions très diverses.|inde
>Vishnouisme||Vishnou et ses avatars au centre.
>>ISKCON|1966|Mouvement dévotionnel à Krishna.
>Shivaïsme||Shiva comme réalité suprême.
>Shaktisme||La Déesse comme puissance suprême.
>Tradition smarta||Plusieurs formes du divin, une seule réalité.
Bouddhisme|Ve siècle av. n. è.|Voie de libération de la souffrance.|bouddha
>Theravada||Canon pali ; Sri Lanka, Asie du Sud-Est.
>Mahayana|vers le Ier siècle|Idéal du bodhisattva.
>>Chan et Zen||Primauté de la méditation.
>>Terre pure||Confiance dans le bouddha Amitabha.
>>Nichiren|XIIIe siècle|Centré sur le Sutra du Lotus.
>Vajrayana||Voie tantrique, surtout tibétaine.
Jaïnisme|avant le Ve siècle av. n. è.|Non-violence et libération de l’âme.|bouddha
>Digambara||Les moines renoncent à tout vêtement.
>Shvetambara||Moines et moniales vêtus de blanc.
Sikhisme|vers 1500|Un Dieu unique, service et égalité.|sikh
>Khalsa|1699|Communauté initiée fondée par Guru Gobind Singh.
Zoroastrisme|date débattue|Ahura Mazda et combat du bien.|iran
>Parsis||Communauté établie en Inde.
>Zoroastriens d’Iran||Communauté restée en Iran.
Shintoïsme|origines anciennes|Culte des kami.|japon
>Shinto des sanctuaires||Rites liés aux sanctuaires.
>Sectes shinto|XIXe siècle|Mouvements organisés autour de fondateurs.
Taoïsme|Antiquité|Accord avec le Dao.|chine
>Zhengyi||Prêtres et rituels, lignée des Maîtres célestes.
>Quanzhen|XIIe siècle|Monachisme et ascèse.`.split('\n').forEach(l=>{const d=l.search(/[^>]/),[n,date,txt,lieu]=l.slice(d).split('|'),x={n,date,txt,kids:[],par:d?pile[d-1]:null,pt:lieu?PT[lieu]:pile[d-1].pt};B[n]=x;if(x.par)x.par.kids.push(x);pile[d]=x});
const ARBRE={'Christianisme':'Christianisme','Islam':'Islam','Israël et Juda':'Judaïsme','Inde védique':'Hindouisme','Bouddhisme':'Bouddhisme','Sikhisme':'Sikhisme','Iran (zoroastrisme)':'Zoroastrisme','Japon':'Shintoïsme','Chine':'Taoïsme'};
const branches=show;
show=s=>{if(s.br==null){branches(s);const b=s.lieu!=null&&ARBRE[LIEUX[s.lieu][0]];if(b){$('panel').insertAdjacentHTML('beforeend',`<button id="arbre">Branches : ${b}</button>`);$('arbre').onclick=()=>show({br:b})}return}
branches({});const p=$('panel'),x=B[s.br]||{n:'Religions',txt:'Touchez une religion pour voir ses branches.',kids:Object.values(B).filter(y=>!y.par)};
if(x.pt)vol(x.pt,1.5);sel={br:1,liens:x.kids.map(k=>[x.n,'',k.n,'t'])};
items=[{n:x.n,ring:null},...x.kids.map((k,i)=>({n:k.n,ring:i*6.283/x.kids.length-1.571,fn:()=>show({br:k.n})}))];
$('labels').innerHTML='';items.forEach(o=>{o.el=document.createElement('button');o.el.textContent=o.n;o.el.onclick=o.fn;$('labels').append(o.el)});
p.innerHTML=`<h3>${x.n}</h3><p class="m">${x.date||''}</p><p>${x.txt}</p>`+(s.br?`<button id="haut">Remonter : ${x.par?x.par.n:'Religions'}</button>`:'');p.hidden=false;p.scrollTop=0;$('retour').hidden=false;
if(s.br)$('haut').onclick=()=>show({br:x.par?x.par.n:''})};
$('branches').onclick=()=>show({br:''});show({});
// « Retour » revient à l’étape précédente
const hist=[];let cur={};const nav=show;
show=s=>{if(JSON.stringify(s)!=JSON.stringify(cur))hist.push(cur);cur=s;nav(s)};
$('retour').onclick=()=>{cur=hist.pop()||{};nav(cur);if(!Object.keys(cur).length)goal={lat:30,lon:40,z:1.35}};
