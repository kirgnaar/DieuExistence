// Nom|Rôle|Explication (tel que le racontent les textes et traditions)
const FICHES=Object.fromEntries(`Abraham|Patriarche|Il quitte son pays à l’appel de Dieu et reçoit la promesse d’une descendance.
Sara|Matriarche|Épouse d’Abraham ; elle enfante Isaac dans sa vieillesse.
Agar|Mère d’Ismaël|Servante égyptienne de Sara, chassée au désert puis secourue.
Ismaël|Fils aîné d’Abraham|L’islam le tient pour prophète et le relie à La Mecque.
Isaac|Patriarche|Fils de la promesse ; Abraham manque de le sacrifier dans la Genèse.
Jacob|Patriarche|Renommé Israël ; ses fils donnent leurs noms aux tribus.
Joseph (fils de Jacob)|Intendant d’Égypte|Vendu par ses frères, il les sauve ensuite de la famine.
Moïse|Prophète et législateur|Il conduit la sortie d’Égypte et reçoit la Loi au Sinaï.
Aaron|Premier grand prêtre|Frère et porte-parole de Moïse.
Josué|Chef militaire|Il succède à Moïse et mène l’entrée en Canaan.
David|Roi d’Israël|Vainqueur de Goliath, associé aux Psaumes et à l’espérance messianique.
Salomon|Roi bâtisseur|Réputé pour sa sagesse, il construit le premier Temple.
Jésus|Figure centrale du christianisme|Il prêche le Royaume de Dieu et meurt crucifié. Messie et Fils de Dieu pour les chrétiens, prophète pour l’islam.
Marie|Mère de Jésus|Très vénérée dans le christianisme et honorée dans le Coran.
Joseph (époux de Marie)|Père légal de Jésus|Charpentier selon la tradition, il protège la famille.
Jean-Baptiste|Prophète|Il appelle à la conversion et baptise Jésus. Yahya dans le Coran.
Muhammad|Prophète de l’islam|Selon l’islam, il reçoit le Coran ; il fonde la communauté de Médine.
Khadija|Première épouse|Marchande, elle est la première à croire en la mission de Muhammad.
Fatima|Fille du Prophète|Figure majeure, particulièrement chez les chiites.
Ali|Quatrième calife|Cousin et gendre du Prophète, premier imam pour les chiites.
Gaïa|La Terre|Puissance primordiale, mère d’une longue lignée divine.
Ouranos|Le Ciel|Époux de Gaïa, renversé par son fils Cronos.
Cronos|Roi des Titans|Il avale ses enfants par peur d’être détrôné.
Rhéa|Mère des Olympiens|Elle cache Zeus pour le sauver de Cronos.
Zeus|Roi des dieux|Maître du ciel et de la foudre, garant de l’ordre.
Héra|Reine des dieux|Protectrice du mariage.
Athéna|Sagesse et stratégie|Née de la tête de Zeus, patronne d’Athènes.
Apollon|Lumière, musique, divination|Son oracle de Delphes est très consulté.
Arès|Guerre|Il incarne la violence du combat.
Aphrodite|Amour et beauté|Sa naissance diffère selon Homère et Hésiode.
Jupiter|Dieu souverain de Rome|Protecteur de l’État romain.
Geb|Dieu de la terre|Père d’Osiris, Isis, Seth et Nephtys.
Nout|Déesse du ciel|Elle avale le soleil le soir et l’enfante le matin.
Osiris|Roi des morts|Tué par Seth, il renaît comme juge de l’au-delà.
Isis|Magie et maternité|Elle reconstitue Osiris et protège Horus.
Seth|Désordre et désert|Rival d’Osiris, mais aussi défenseur de la barque solaire.
Horus|Royauté|Dieu faucon ; le pharaon s’identifie à lui.
Anubis|Embaumement|Il guide et prépare les morts.
Odin|Chef des Ases|Guerre, poésie et savoir ; il sacrifie un œil pour la sagesse.
Frigg|Épouse d’Odin|Elle cherche à protéger son fils Baldr.
Thor|Tonnerre|Avec son marteau, il défend dieux et humains contre les géants.
Baldr|Dieu lumineux|Sa mort annonce le Ragnarök.
Loki|Trompeur|Tantôt allié, tantôt ennemi des dieux.
Inanna|Amour et guerre|Grande déesse sumérienne, connue pour sa descente aux enfers.
Ishtar|Forme akkadienne d’Inanna|Déesse majeure de Babylone et d’Assyrie.
Ereshkigal|Reine des enfers|Elle règne sur le monde des morts.
Apsou|Eaux douces primordiales|Il est tué par Ea.
Tiamat|Mer primordiale|Vaincue par Marduk, son corps forme le monde.
Anu|Dieu du ciel|Ancien chef du panthéon.
Ea|Sagesse et eaux douces|Enki en sumérien ; souvent allié des humains.
Marduk|Roi des dieux à Babylone|Vainqueur de Tiamat, il organise le cosmos.
Shiva|Ascèse et transformation|Dieu suprême pour les shivaïtes.
Parvati|Déesse mère|Puissance et compagne de Shiva.
Ganesh|Seigneur des obstacles|À tête d’éléphant, invoqué au début des entreprises.
Kartikeya|Guerre|Chef de l’armée des dieux.
Vishnou|Préservation|Il descend dans le monde pour rétablir l’ordre.
Lakshmi|Prospérité|Déesse de la fortune et de l’abondance.
Krishna|Avatar de Vishnou|Il enseigne Arjuna dans la Bhagavad-Gita.
Rama|Roi juste|Héros du Ramayana, modèle du devoir.
Sita|Épouse de Rama|Enlevée par Ravana, figure de fidélité et d’endurance.
Brahma|Création|Il façonne les mondes.
Saraswati|Savoir et arts|Déesse de la parole et de la musique.
Izanagi|Créateur|Avec Izanami, il forme les îles du Japon.
Izanami|Créatrice|Morte en enfantant le feu, elle demeure au pays des morts.
Amaterasu|Soleil|Ancêtre mythique de la lignée impériale.
Susanoo|Tempête|Frère turbulent d’Amaterasu.
Tsukuyomi|Lune|Il règne sur la nuit.
Siddhartha Gautama|Le Bouddha|Il enseigne la voie qui mène à la fin de la souffrance. Il n’est pas un dieu créateur.
Maya|Mère du Bouddha|Elle meurt peu après sa naissance.
Suddhodana|Père du Bouddha|Chef des Shakya, il veut retenir son fils au palais.
Yashodhara|Épouse|Femme de Siddhartha, devenue plus tard religieuse.
Rahula|Fils du Bouddha|Il devient moine auprès de son père.
Ahura Mazda|Dieu suprême|Seigneur sage, source de l’ordre et du bien.
Zarathoustra|Prophète|Ses hymnes, les Gathas, interrogent Ahura Mazda.
Angra Mainyu|Esprit destructeur|Adversaire du bien.
Confucius|Maître à penser|Il enseigne les rites et la vertu ; ce n’est pas un dieu.
Yan Hui|Disciple|Le préféré du maître, mort jeune.
Zilu|Disciple|Franc et courageux.
Guru Nanak|Fondateur du sikhisme|Il enseigne un Dieu unique et l’égalité de tous.
Guru Angad|Deuxième guru|Il développe l’écriture gurmukhi.
Huitzilopochtli|Soleil et guerre|Dieu tutélaire des Mexicas.
Coatlicue|Déesse mère et terre|Elle enfante Huitzilopochtli.
Coyolxauhqui|Associée à la Lune|Vaincue et démembrée par son frère.
Shango|Tonnerre|Orisha associé à un roi d’Oyo divinisé.
Oya|Vents et tempêtes|Orisha, compagne de Shango.
Olodumare|Être suprême|Source de toute existence.
Obatala|Façonneur des corps|Orisha de la pureté.
Inti|Soleil|Divinité tutélaire de la royauté inca.
Manco Capac|Fondateur mythique|Premier Inca, fondateur de Cuzco.
Ranginui|Père Ciel|Séparé de Papatūānuku pour laisser entrer la lumière.
Papatūānuku|Mère Terre|Source de la vie.
Tāne|Forêts|Il sépare ses parents et ouvre l’espace du monde.
Tangaroa|Mer|Ancêtre des êtres marins.`.split('\n').map(l=>{const[n,...r]=l.split('|');return[n,r]}));
const fiche=show;
show=s=>{fiche(s);const f=s.fig&&FICHES[s.fig];if(f)$('panel').querySelector('h3').insertAdjacentHTML('afterend',`<p><b>${f[0]}.</b> ${f[1]}</p><p class="m">Rôle selon les textes et traditions.</p><h3>Ses liens</h3>`)};
show({});
