// nom, lat, lon, année (repère approximatif, négatif = avant notre ère), certitude, repère historique, figure
const LIEUX=[
['Mésopotamie',31.3,45.6,-3200,'bonne','Premiers textes cunéiformes, où figurent des noms divins.','Inanna'],
['Égypte',29.9,31.2,-3100,'bonne','Divinités attestées tôt ; les Textes des Pyramides datent d’environ -2400.','Osiris'],
['Inde védique',31,74,-1500,'fourchette -1500 à -1000','Composition orale du Rig-Veda ; manuscrits bien plus tardifs.',null],
['Grèce',37.7,22.7,-1300,'bonne','Le nom de Zeus se lit sur des tablettes en linéaire B.','Zeus'],
['Chine',36.1,114.3,-1250,'bonne','Inscriptions divinatoires des Shang.',null],
['Israël et Juda',31.8,35.2,-1200,'débattue','La stèle de Mérenptah nomme Israël vers -1208. Le monothéisme s’affirme surtout vers le VIe siècle avant notre ère.','Abraham'],
['Iran (zoroastrisme)',30,53,-1000,'très débattue : -1500 à -600','La date de Zarathoustra reste discutée.',null],
['Bouddhisme',25,85,-450,'approximative','Enseignement du Bouddha, mis par écrit des siècles plus tard.',null],
['Christianisme',31.8,35.2,30,'bonne','Mouvement né dans le judaïsme autour de Jésus.','Jésus'],
['Islam',21.4,39.8,610,'bonne','Début de la prédication de Muhammad selon la tradition.','Muhammad'],
['Scandinavie',59.9,17.6,800,'textes tardifs','Cultes de l’âge viking ; les Eddas sont écrites au XIIIe siècle, en contexte chrétien.','Odin'],
['Sikhisme',31.6,74.9,1500,'bonne','Enseignement de Guru Nanak au Pendjab.',null]];
// diffusion : départ [lat,lon], arrivée [lat,lon], année, libellé
const ROUTES=[[[25,85],[8,80.7],-250,'Bouddhisme vers Sri Lanka'],[[25,85],[34.6,112.5],70,'Bouddhisme vers la Chine'],[[34.6,112.5],[34.7,135.8],550,'Bouddhisme vers le Japon'],[[31.8,35.2],[41.9,12.5],50,'Christianisme vers Rome'],[[31.8,35.2],[14.1,38.7],330,'Christianisme vers Aksoum'],[[21.4,39.8],[24.5,39.6],622,'Hégire vers Médine'],[[24.5,39.6],[37.9,-4.8],711,'Islam vers al-Andalus']];
// A, relation de A envers B, B, niveau (t = texte, r = tradition, h = historique), référence
const LIENS=[
['Abraham','époux de','Sara','t','Genèse 11,29'],['Abraham','époux de','Agar','t','Genèse 16,3'],['Abraham','père d’','Ismaël','t','Genèse 16,15'],['Abraham','père d’','Isaac','t','Genèse 21,1-3'],['Sara','mère d’','Isaac','t','Genèse 21,2'],['Agar','mère d’','Ismaël','t','Genèse 16,15'],['Isaac','père de','Jacob','t','Genèse 25,21-26'],['Jacob','père de','Joseph (fils de Jacob)','t','Genèse 30,22-24'],
['Moïse','frère d’','Aaron','t','Exode 6,20'],['Josué','successeur de','Moïse','t','Deutéronome 34,9'],['David','père de','Salomon','t','2 Samuel 12,24'],
['David','ancêtre de','Jésus','t','Matthieu 1 et Luc 3 donnent deux généalogies différentes'],['Marie','mère de','Jésus','t','Luc 2,7 ; Coran 19'],['Joseph (époux de Marie)','père légal de','Jésus','t','Matthieu 1,18-25'],['Jean-Baptiste','baptise','Jésus','t','Marc 1,9'],
['Muhammad','époux de','Khadija','r','Biographie d’Ibn Ishaq'],['Muhammad','père de','Fatima','r','Biographie d’Ibn Ishaq'],['Ali','époux de','Fatima','r','Tradition islamique'],['Abraham','reconnu comme prophète avant','Muhammad','r','Coran 3,67-68'],
['Gaïa','mère de','Cronos','t','Hésiode, Théogonie 132-138'],['Cronos','père de','Zeus','t','Théogonie 453-506'],['Rhéa','mère de','Zeus','t','Théogonie 453-506'],['Cronos','père de','Héra','t','Théogonie 453-458'],['Zeus','époux d’','Héra','t','Théogonie 921'],['Zeus','père d’','Athéna','t','Théogonie 886-926'],['Zeus','père d’','Apollon','t','Théogonie 918-920'],['Zeus','père d’','Arès','t','Théogonie 921-923'],['Zeus','père d’','Aphrodite','t','Iliade V, 370 (avec Dioné). Hésiode la fait naître autrement'],['Ouranos','à l’origine d’','Aphrodite','t','Théogonie 188-200'],['Zeus','rapproché de','Jupiter','h','Identification dans le monde romain'],
['Geb','père d’','Osiris','r','Théologie d’Héliopolis'],['Nout','mère d’','Osiris','r','Théologie d’Héliopolis'],['Isis','épouse d’','Osiris','r','Textes des Pyramides ; Plutarque'],['Isis','mère d’','Horus','r','Plutarque, Isis et Osiris'],['Seth','adversaire d’','Osiris','r','Plutarque, Isis et Osiris 13'],['Anubis','fils d’','Osiris','r','Plutarque 14, avec Nephtys ; d’autres traditions diffèrent'],
['Odin','père de','Thor','t','Edda de Snorri, Gylfaginning'],['Odin','père de','Baldr','t','Gylfaginning'],['Frigg','épouse d’','Odin','t','Gylfaginning'],['Loki','cause la mort de','Baldr','t','Gylfaginning 49'],
['Inanna','identifiée à','Ishtar','h','Syncrétisme suméro-akkadien']];
const COMPARER=[
['Abraham',[['Judaïsme','Ancêtre du peuple et porteur de l’alliance (Genèse 17).'],['Christianisme','Modèle de la foi (Romains 4).'],['Islam','Monothéiste exemplaire (Coran 3,67). Le fils offert n’est pas nommé en 37,99-113 ; la tradition majoritaire y voit Ismaël, la Genèse nomme Isaac.']]],
['Le Déluge',[['Mésopotamie','Uta-napishti sauve les vivants (Gilgamesh, tablette XI).'],['Bible','Noé, jugement moral puis alliance (Genèse 6-9).'],['Coran','Nûh avertit son peuple ; un de ses fils périt (11,25-49).']]],
['Jésus',[['Christianisme','Messie ; pour la plupart des Églises, Fils de Dieu incarné.'],['Islam','Prophète et messie, né de Marie, non divin (Coran 4,171).'],['Histoire','La grande majorité des historiens admet son existence et sa crucifixion ; la foi en sa résurrection relève d’un autre registre.']]]];
