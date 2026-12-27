// Lieux sacrés et sites : nom|lat|lon|tradition|repère
const SITES=`La Kaaba|21.42|39.83|Islam|Elle oriente la prière et se trouve au cœur du pèlerinage (hajj).
Mosquée du Prophète|24.47|39.61|Islam|À Médine ; elle abrite la tombe de Muhammad.
Mur occidental|31.78|35.23|Judaïsme|Vestige du soutènement du Second Temple agrandi sous Hérode.
Saint-Sépulcre|31.779|35.23|Christianisme|Église fondée au IVe siècle sur le lieu que la tradition associe à la crucifixion et au tombeau.
Dôme du Rocher|31.777|35.235|Islam|Achevé vers 691-692.
Saint-Pierre de Rome|41.9|12.45|Catholicisme|Bâtie sur le lieu que la tradition associe à la tombe de Pierre.
Bodh Gaya|24.7|84.99|Bouddhisme|Lieu de l’Éveil du Bouddha selon la tradition.
Varanasi|25.32|83.01|Hindouisme|Ville sainte sur le Gange.
Temple d’Or|31.62|74.88|Sikhisme|Le Harmandir Sahib, à Amritsar.
Karnak|25.72|32.66|Égypte antique|Vaste ensemble lié au culte d’Amon.
Delphes|38.48|22.5|Grèce antique|Siège de l’oracle d’Apollon.
Uruk|31.32|45.64|Mésopotamie|Son quartier de l’Eanna est lié à Inanna.
Qufu|35.6|116.99|Confucianisme|Temple de Confucius.
Ise|34.46|136.73|Shintoïsme|Sanctuaire d’Amaterasu, reconstruit périodiquement, en principe tous les vingt ans.
Templo Mayor|19.43|-99.13|Mexica|Dédié à Huitzilopochtli et Tlaloc.`.split('\n').map(l=>l.split('|'));
SOURCE['Chine']=['World History Encyclopedia : os oraculaires, vers 1250-1046','https://www.worldhistory.org/Oracle_Bones'];
const avantSites=show;
show=s=>{avantSites(s);if(s.sites==null&&s.site==null)return;
const x=s.site!=null&&SITES[s.site],p=$('panel');
items=(x?[x]:SITES).map(v=>({n:v[0],geo:[+v[1],+v[2]],fn:()=>show({site:SITES.indexOf(v)})}));
$('labels').innerHTML='';items.forEach(o=>{o.el=document.createElement('button');o.el.textContent=o.n;o.el.onclick=o.fn;$('labels').append(o.el)});
p.innerHTML=x?`<h3>${x[0]}</h3><p class="m">${x[3]}</p><p>${x[4]}</p>`:'<h3>Lieux sacrés</h3><p>Touchez un site. Certains ne sont plus des lieux de culte.</p>';p.hidden=false;$('retour').hidden=false;
if(x)vol([+x[1],+x[2]],3)};
$('sites').onclick=()=>show({sites:1});
