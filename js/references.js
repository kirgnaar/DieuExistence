// Références d’autres horizons : clé|horizon|référence|apport (résumé, non une citation). * = passage recoupé
const REFS=`s0|Philosophie|Leibniz, Monadologie § 32|Rien n’est sans raison suffisante.
s0|Philosophie|Russell, débat avec Copleston (1948)|L’univers est là, sans plus : la question de sa cause ne s’impose pas.
s0|Islam|Coran 52, 35*|L’homme vient-il de rien, ou s’est-il créé lui-même ?
s0|Bouddhisme|Nagarjuna, Stances du milieu, ch. 1|Critique l’idée de causes existant par elles-mêmes.
s1|Philosophie|Aristote, Métaphysique XII, 7|Un premier moteur, lui-même immobile.
s1|Islam|Avicenne, Métaphysique du Shifa|Les êtres possibles renvoient à un être nécessaire.
s1|Christianisme|Thomas d’Aquin, Somme théologique I, q. 2, a. 3|Cinq voies remontant à un principe premier.
s1|Chine|Daodejing, ch. 25|Une réalité antérieure au ciel et à la terre, que l’on nomme Dao faute de mieux.
s2|Inde|Mandukya Upanishad, v. 2|Le soi (atman) est identifié à la réalité ultime (brahman).
s2|Islam|Coran 17, 85*|L’esprit relève du Seigneur ; l’homme n’en sait que peu.
s2|Philosophie|Thomas Nagel, « What Is It Like to Be a Bat? » (1974)|Le point de vue vécu échappe à la description objective.
s2|Philosophie|David Chalmers (1995)|Formule le « problème difficile » de la conscience.
s3|Philosophie|Platon, Lois X|L’ordre des astres témoigne d’une âme intelligente.
s3|Islam|Coran 3, 190*|La création porte des signes pour qui réfléchit.
s3|Philosophie|Spinoza, Éthique I|Un ordre nécessaire sans entendement créateur au sens humain.
s4|Philosophie|Aristote, Physique II, 8|La nature agit en vue de fins, sans délibérer.
s4|Philosophie|Spinoza, Éthique I, appendice|Prêter des buts à Dieu est une projection humaine.
s4|Islam|Coran 51, 56*|Une fin est énoncée : l’adoration.
s4|Chine|Daodejing, ch. 5*|Le ciel et la terre ne sont pas « humains » : ils ne favorisent personne.
s5|Christianisme|Augustin, Confessions XI|Le temps est créé avec le monde : pas d’« avant ».
s5|Islam|Al-Ghazali puis Averroès, les deux « Incohérences »|Débat : le monde a-t-il commencé, ou est-il éternel et pourtant dépendant ?
s5|Inde|Bhagavad-Gita 9, 7-8|Le monde est émis et résorbé par cycles.
s5|Bouddhisme|Majjhima Nikaya 63*|Le Bouddha laisse sans réponse si le monde est éternel : cela ne libère pas de la souffrance.
s6|Judaïsme|Maïmonide, Guide des égarés I, 50-60|On ne peut dire de Dieu que ce qu’il n’est pas.
s6|Islam|Coran 42, 11 et 50, 16*|Rien ne lui ressemble, et pourtant il est plus proche que la veine jugulaire.
s6|Inde|Shankara et Ramanuja|Réalité au-delà des qualités pour l’un, Dieu personnel pour l’autre.
a0|Philosophie|Platon, Euthyphron 10a|Le bien est-il aimé des dieux parce qu’il est bien, ou l’inverse ?
a0|Chine|Mencius 2A6|Devant un enfant près de tomber dans un puits, la compassion surgit spontanément.
a0|Philosophie|J. L. Mackie, Ethics (1977)|Il n’y aurait pas de valeurs objectives.
a1|Philosophie|William James, L’Expérience religieuse (1902)|Étude des expériences et de ce qu’elles autorisent à croire.
a1|Islam|Al-Ghazali, Erreur et délivrance|Le « goût » mystique donne ce que le raisonnement ne donne pas.
a1|Philosophie|Richard Swinburne, The Existence of God|Principe de crédulité : se fier à ce qui paraît, sauf raison contraire.
a2|Christianisme|Anselme, Proslogion 2-4|Un être tel qu’on n’en peut concevoir de plus grand.
a2|Philosophie|Descartes, Méditation V|L’existence appartient à l’idée d’un être parfait.
a2|Philosophie|Kant, Critique de la raison pure|L’existence n’est pas un prédicat réel.
a2|Philosophie|Plantinga, The Nature of Necessity (1974)|Version modale de l’argument.
a3|Christianisme|Pascal, Pensées|Un Dieu caché, assez visible pour qui le cherche.
a3|Islam|Coran 6, 103*|Les regards ne l’atteignent pas.
a3|Philosophie|J. L. Schellenberg, Divine Hiddenness and Human Reason (1993)|La non-croyance sincère pèse contre un Dieu aimant.
a4|Philosophie|Dilemme attribué à Épicure (Lactance, De la colère de Dieu 13)|Dieu veut-il et peut-il supprimer le mal ?
a4|Philosophie|Leibniz, Théodicée (1710)|Ce monde serait le meilleur possible.
a4|Philosophie|Dostoïevski, Les Frères Karamazov V, 4|Refus d’une harmonie payée par la souffrance d’un enfant.
a4|Islam|Coran 21, 35*|Le bien et le mal comme mise à l’épreuve.
a4|Bouddhisme|Samyutta Nikaya 56.11|Les quatre nobles vérités partent de la souffrance, sans créateur.`.split('\n').map(l=>l.split('|'));
const avantRefs=paths;
paths=v=>{avantRefs(v);const k=item==null?null:at==0?'s'+sel:at==7?'a'+item:null;if(k==null)return;
const l=REFS.filter(r=>r[0]==k),h=`<details><summary>Autres références (${l.length})</summary>${l.map(r=>`<p><span class="m">${r[1]} · ${r[2].replace('*','')}${/\*/.test(r[2])?' · recoupé':''}</span><br>${r[3]}</p>`).join('')}</details>`;
(at==7?v.querySelectorAll('article')[item]:v).insertAdjacentHTML('beforeend',h)};
