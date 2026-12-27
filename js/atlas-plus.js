// Extension du corpus : lieux, figures, textes et sources consultées
const NEW={ // lieu:[lat,lon,année,certitude,repère,figures]
'Japon':[35,135.8,712,'bonne pour le texte','Le Kojiki (712) met par écrit les récits des kami ; les cultes sont plus anciens.',['Amaterasu']],
'Mexique central':[19.4,-99.1,1325,'bonne','Tenochtitlan, capitale mexica. Les divinités mésoaméricaines sont bien plus anciennes.',['Huitzilopochtli']],
'Pays yoruba':[7.5,4.6,1000,'traditions orales, date très approximative','Traditions des orisha, aux versions multiples, aussi portées dans les Amériques.',['Shango']],
'Andes':[-13.5,-72,1438,'approximative','Expansion inca ; récits connus surtout par des écrits d’époque coloniale.',['Inti']],
'Aotearoa (Māori)':[-39,175.5,1300,'approximative','Peuplement polynésien ; récits transmis oralement, variables selon les iwi.',['Tāne']]};
const PLUS={'Inde védique':['Shiva','Vishnou','Brahma'],'Bouddhisme':['Siddhartha Gautama'],'Iran (zoroastrisme)':['Ahura Mazda'],'Chine':['Confucius'],'Sikhisme':['Guru Nanak'],'Mésopotamie':['Inanna','Marduk']};
for(const[n,d]of Object.entries(NEW)){LIEUX.push([n,...d.slice(0,5)]);PLUS[n]=d[5]}
Object.assign(DEPART,PLUS);
const AJOUT={ // figures, puis liens « A|relation|B|niveau|référence »
inde:[[25.3,83],['Shiva','Parvati','Ganesh','Kartikeya','Vishnou','Lakshmi','Krishna','Rama','Sita','Brahma','Saraswati'],['Shiva|époux de|Parvati|r|Puranas','Shiva|père de|Ganesh|r|Puranas, récits variables','Parvati|mère de|Ganesh|r|Puranas','Shiva|père de|Kartikeya|r|Puranas, récits variables','Lakshmi|épouse de|Vishnou|r|Puranas','Krishna|avatar de|Vishnou|r|Traditions vishnouites','Rama|avatar de|Vishnou|r|Ramayana et traditions ultérieures','Rama|époux de|Sita|t|Ramayana','Saraswati|épouse de|Brahma|r|Puranas']],
mesop:[PT.mes,['Marduk','Ea','Anu','Tiamat','Apsou','Ereshkigal'],['Apsou|uni à|Tiamat|t|Enuma Elish I','Anu|père d’|Ea|t|Enuma Elish I','Ea|père de|Marduk|t|Enuma Elish I','Marduk|vainc|Tiamat|t|Enuma Elish IV','Ereshkigal|sœur d’|Inanna|t|Descente d’Inanna']],
japon:[[35,135.8],['Izanagi','Izanami','Amaterasu','Susanoo','Tsukuyomi'],['Izanagi|époux d’|Izanami|t|Kojiki','Izanagi|père d’|Amaterasu|t|Kojiki : née de son œil gauche','Izanagi|père de|Tsukuyomi|t|Kojiki : né de son œil droit','Izanagi|père de|Susanoo|t|Kojiki : né de son nez']],
bouddha:[[26.7,84],['Siddhartha Gautama','Maya','Suddhodana','Yashodhara','Rahula'],['Maya|mère de|Siddhartha Gautama|r|Biographies bouddhiques','Suddhodana|père de|Siddhartha Gautama|r|Biographies bouddhiques','Yashodhara|épouse de|Siddhartha Gautama|r|Biographies bouddhiques','Siddhartha Gautama|père de|Rahula|r|Biographies bouddhiques']],
iran:[[30,53],['Ahura Mazda','Zarathoustra','Angra Mainyu'],['Zarathoustra|interroge|Ahura Mazda|t|Gathas, Yasna 44','Angra Mainyu|adversaire d’|Ahura Mazda|r|Tradition zoroastrienne, formulation surtout tardive']],
chine:[[35.6,117],['Confucius','Yan Hui','Zilu'],['Confucius|maître de|Yan Hui|t|Entretiens','Confucius|maître de|Zilu|t|Entretiens']],
sikh:[[31.6,74.9],['Guru Nanak','Guru Angad'],['Guru Angad|successeur de|Guru Nanak|r|Tradition sikhe']],
mexique:[[19.4,-99.1],['Huitzilopochtli','Coatlicue','Coyolxauhqui'],['Coatlicue|mère d’|Huitzilopochtli|r|Sahagún, Codex de Florence, livre III','Huitzilopochtli|vainc|Coyolxauhqui|r|Sahagún, Codex de Florence, livre III']],
yoruba:[[8,4.5],['Shango','Oya','Olodumare','Obatala'],['Oya|épouse de|Shango|r|Traditions orales yoruba','Obatala|façonne les corps pour|Olodumare|r|Traditions orales, versions diverses']],
andes:[[-13.5,-72],['Inti','Manco Capac'],['Inti|père de|Manco Capac|r|Garcilaso de la Vega, Commentaires royaux (1609)']],
maori:[[-39,175.5],['Tāne','Ranginui','Papatūānuku','Tangaroa'],['Ranginui|père de|Tāne|r|Traditions orales māories','Papatūānuku|mère de|Tāne|r|Traditions orales māories','Ranginui|père de|Tangaroa|r|Variable selon les iwi']]};
for(const[k,[p,f,l]]of Object.entries(AJOUT)){PT[k]=p;GROUPES[k]=f;for(const e of l)LIENS.push(e.split('|'))}
GROUPES.mes=['Inanna','Ishtar'];
const TEXTES={'Mésopotamie':['Enuma Elish (création)','Épopée de Gilgamesh','Descente d’Inanna'],'Égypte':['Textes des Pyramides','Textes des Sarcophages','Livre des Morts'],'Inde védique':['Védas','Upanishads','Ramayana et Mahabharata (dont la Bhagavad-Gita)','Puranas'],'Grèce':['Iliade et Odyssée','Théogonie d’Hésiode'],'Israël et Juda':['Bible hébraïque (Torah, Prophètes, Écrits)','Mishna et Talmud, plus tardifs'],'Christianisme':['Nouveau Testament','Ancien Testament, au canon variable selon les Églises'],'Islam':['Coran, 114 sourates','Recueils de hadiths'],'Iran (zoroastrisme)':['Avesta, dont les Gathas'],'Bouddhisme':['Canon pali','Canons chinois et tibétain'],'Chine':['Entretiens de Confucius','Daodejing','Zhuangzi'],'Japon':['Kojiki (712)','Nihon Shoki (720)'],'Sikhisme':['Guru Granth Sahib'],'Scandinavie':['Edda poétique','Edda de Snorri']};
const SOURCE={'Inde védique':['Oxford Bibliographies : Rig-Veda, vers 1500-1000','https://academic.oup.com/reference/62357/reference-article-abstract/554520420'],'Israël et Juda':['World History Encyclopedia : stèle de Mérenptah','https://worldhistory.org/Merneptah_Stele'],'Japon':['World History Encyclopedia : Kojiki','https://www.worldhistory.org/Kojiki/']};
const montrer=show;
show=s=>{const p=$('panel');montrer(s.liste?{}:s);
if(s.lieu!=null){const n=LIEUX[s.lieu][0],src=SOURCE[n];p.insertAdjacentHTML('beforeend',(TEXTES[n]?`<h3>Textes</h3><ul>${TEXTES[n].map(t=>`<li>${t}</li>`).join('')}</ul>`:'')+(src?`<p class="m">Repère recoupé : <a href="${src[1]}" target="_blank" rel="noopener">${src[0]}</a></p>`:'<p class="m">Repère pas encore recoupé avec une source en ligne.</p>'))}
if(s.liste){items=[];$('labels').innerHTML='';p.innerHTML='<h3>Tous les lieux</h3><div class="row">'+LIEUX.map((l,i)=>l[3]<=year?`<button data-l="${i}">${l[0]}</button>`:'').join('')+'</div>';p.hidden=false;$('retour').hidden=false;p.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>show({lieu:+b.dataset.l}))}};
$('lieux').onclick=()=>show({liste:1});show({});
