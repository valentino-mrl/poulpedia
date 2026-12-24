// Collections : des tableaux de faits. L'appli fabrique les questions toute seule, dans les deux sens.
// Une ligne = "clé|valeur" (|titre de l'article Wikipédia pour la photo). On AJOUTE à la fin, on ne réordonne jamais.
const rows=s=>s.trim().split('\n').map(l=>l.split('|'));
window.COL=[
{id:'oeu',th:'art',n:'Chefs-d’œuvre',d:'Qui a créé quoi',a:'Qui a créé « {} » ?',b:'Quelle œuvre est de {} ?',img:'Qui a créé cette œuvre ?',r:rows(`
La Joconde|Léonard de Vinci|La Joconde
La Naissance de Vénus|Sandro Botticelli|La Naissance de Vénus (Botticelli)
La Jeune Fille à la perle|Johannes Vermeer|La Jeune Fille à la perle
Les Ménines|Diego Vélasquez|Les Ménines
La Ronde de nuit|Rembrandt|La Ronde de nuit
Impression, soleil levant|Claude Monet|Impression, soleil levant
La Nuit étoilée|Vincent van Gogh|La Nuit étoilée
La Liberté guidant le peuple|Eugène Delacroix|La Liberté guidant le peuple
Le Radeau de la Méduse|Théodore Géricault|Le Radeau de La Méduse
Le Baiser, tableau doré de 1908|Gustav Klimt|Le Baiser (Klimt)
Le Cri|Edvard Munch|Le Cri
Un dimanche après-midi à l’île de la Grande Jatte|Georges Seurat|Un dimanche après-midi à l'Île de la Grande Jatte
La Grande Vague de Kanagawa|Hokusai|La Grande Vague de Kanagawa
Olympia|Édouard Manet|Olympia (Manet)
Les Époux Arnolfini|Jan van Eyck|Les Époux Arnolfini
Le Voyageur contemplant une mer de nuages|Caspar David Friedrich|Le Voyageur contemplant une mer de nuages
Les Glaneuses|Jean-François Millet|Les Glaneuses
Le Sacre de Napoléon|Jacques-Louis David|Le Sacre de Napoléon
L’École d’Athènes|Raphaël|L'École d'Athènes
Guernica|Pablo Picasso|
La Persistance de la mémoire (les montres molles)|Salvador Dalí|
La Trahison des images (« Ceci n’est pas une pipe »)|René Magritte|
Nighthawks|Edward Hopper|
American Gothic|Grant Wood|
La Danse, avec sa ronde de corps rouges|Henri Matisse|
Le Penseur|Auguste Rodin|Le Penseur
Le Jardin des délices|Jérôme Bosch|Le Jardin des délices
La Tour de Babel|Pieter Brueghel l’Ancien|La Tour de Babel (Brueghel)
La Laitière|Johannes Vermeer|La Laitière (Vermeer)
L’Origine du monde|Gustave Courbet|
Tres de mayo|Francisco de Goya|Tres de mayo
Le Déjeuner sur l’herbe|Édouard Manet|Le Déjeuner sur l'herbe
La Grande Odalisque|Jean-Auguste-Dominique Ingres|La Grande Odalisque
Les Raboteurs de parquet|Gustave Caillebotte|Les Raboteurs de parquet
Les Joueurs de cartes|Paul Cézanne|Les Joueurs de cartes (Cézanne)
Les Demoiselles d’Avignon|Pablo Picasso|
La Cène, à Milan|Léonard de Vinci|La Cène (Léonard de Vinci)
Le Printemps, avec ses trois Grâces|Sandro Botticelli|Le Printemps (Botticelli)
La Vocation de saint Matthieu|Le Caravage|La Vocation de saint Matthieu (Le Caravage)
Les Noces de Cana, au Louvre|Véronèse|Les Noces de Cana (Véronèse)
Le Verrou|Jean-Honoré Fragonard|Le Verrou (Fragonard)
Le Tricheur à l’as de carreau|Georges de La Tour|Le Tricheur à l'as de carreau
Le Cauchemar|Johann Heinrich Füssli|Le Cauchemar (Füssli)
Pluie, Vapeur et Vitesse|William Turner|Pluie, Vapeur et Vitesse
Les Ambassadeurs|Hans Holbein le Jeune|Les Ambassadeurs
L’Extase de sainte Thérèse|Le Bernin|L'Extase de sainte Thérèse
La Petite Danseuse de quatorze ans|Edgar Degas|La Petite Danseuse de quatorze ans
Le Berceau|Berthe Morisot|Le Berceau (Morisot)
D’où venons-nous ? Que sommes-nous ? Où allons-nous ?|Paul Gauguin|D'où venons-nous ? Que sommes-nous ? Où allons-nous ?
Carré blanc sur fond blanc|Kasimir Malevitch|Carré blanc sur fond blanc
L’Homme qui marche|Alberto Giacometti|
Balloon Dog|Jeff Koons|
La Chute d’Icare (attribuée)|Pieter Brueghel l’Ancien|La Chute d'Icare
Gabrielle d’Estrées et une de ses sœurs|Un anonyme de l’école de Fontainebleau|
Composition en rouge, bleu et jaune|Piet Mondrian|
Judith décapitant Holopherne, aux Offices|Artemisia Gentileschi|
Les Quatre Saisons, portraits en fruits et légumes|Giuseppe Arcimboldo|
Le Chat noir, affiche de cabaret de 1896|Théophile Alexandre Steinlen|
La Vague, sculpture en onyx et bronze|Camille Claudel|
Les Deux Fridas|Frida Kahlo|`)},
{id:'mon',th:'art',n:'Monuments du monde',d:'Dans quel pays ?',a:'Dans quel pays se trouve ce lieu : {} ?',b:'Lequel se trouve ici : {} ?',img:'Dans quel pays se trouve ce lieu ?',r:rows(`
Machu Picchu|Pérou|Machu Picchu
Le Taj Mahal|Inde|Taj Mahal
Angkor Vat|Cambodge|Angkor Vat
Pétra|Jordanie|Pétra
Le Colisée|Italie|Colisée
La Sagrada Família|Espagne|Sagrada Família
Le château de Neuschwanstein|Allemagne|Château de Neuschwanstein
Le Parthénon|Grèce|Parthénon
Stonehenge|Royaume-Uni|Stonehenge
Chichén Itzá|Mexique|Chichén Itzá
Le Christ Rédempteur|Brésil|
Les statues de l’île de Pâques|Chili|Moaï
Borobudur|Indonésie|Borobudur
Persépolis|Iran|Persépolis
Sainte-Sophie|Turquie|Sainte-Sophie (Istanbul)
Le temple d’Abou Simbel|Égypte|Temples d'Abou Simbel
Les églises de Lalibela|Éthiopie|Lalibela
La grande mosquée de Djenné|Mali|Grande mosquée de Djenné
L’opéra de Sydney|Australie|
La Cité interdite|Chine|Cité interdite
Le pavillon d’Or de Kyoto|Japon|Kinkaku-ji
La cathédrale Saint-Basile|Russie|Cathédrale Saint-Basile-le-Bienheureux de Moscou
Le Burj Khalifa|Émirats arabes unis|
Le pont Charles|Tchéquie|Pont Charles
Le musée de l’Ermitage|Russie|
L’Atomium|Belgique|
La Petite Sirène, statue du port|Danemark|
La tour de Belém|Portugal|Tour de Belém
Le mont Rushmore|États-Unis|Mont Rushmore
Bagan et ses milliers de temples|Birmanie|Bagan
Le château de Bran, dit de Dracula|Roumanie|Château de Bran
Carthage antique|Tunisie|Site archéologique de Carthage
Tikal|Guatemala|Tikal
Le Grand Zimbabwe|Zimbabwe|Grand Zimbabwe
Le rocher de Sigirîya|Sri Lanka|Sigirîya
La place Jemaa el-Fna|Maroc|Place Jemaa el-Fna
Les ruines de Baalbek|Liban|Baalbek
Le Registan de Samarcande|Ouzbékistan|Registan
Le palais du Potala|Chine|Palais du Potala
Les lignes de Nazca|Pérou|Géoglyphes de Nazca`)},
{id:'mvt',th:'art',n:'Styles et mouvements',d:'Les reconnaître en une phrase',a:'{} : quel style est-ce ?',b:'Qu’est-ce qui définit ce style : {} ?',r:rows(`
Arcs ronds, murs épais, peu de fenêtres|Roman
Arcs brisés, arcs-boutants, grands vitraux|Gothique
Retour à l’Antiquité et perspective, à partir du XVe siècle|Renaissance
Corps étirés et poses artificielles, au XVIe siècle|Maniérisme
Mouvement, drame et contrastes, au XVIIe siècle|Baroque
Courbes légères, pastels et scènes galantes, au XVIIIe siècle|Rococo
Héros antiques et lignes nettes, vers 1800|Néoclassicisme
Émotion et nature déchaînée|Romantisme
La vie ordinaire des paysans et ouvriers, sans l’embellir|Réalisme
Lumière de l’instant et petites touches|Impressionnisme
Points de couleur que l’œil mélange|Pointillisme
Couleurs pures et violentes, en 1905|Fauvisme
Objets vus sous plusieurs angles à la fois|Cubisme
Réalité déformée pour exprimer l’angoisse|Expressionnisme
Vitesse, machines et modernité, en Italie|Futurisme
Provocation et absurde, né à Zurich en 1916|Dadaïsme
Rêve et inconscient|Surréalisme
Publicité et objets de consommation|Pop art
Illusions d’optique géométriques|Op art
Formes réduites à l’essentiel, dès les années 1960|Minimalisme
Courbes végétales, vers 1900|Art nouveau
Géométrie et luxe, dans les années 1920|Art déco
Béton brut laissé apparent|Brutalisme
Peinture projetée ou grands champs de couleur, à New York après 1945|Expressionnisme abstrait`)},
{id:'pla',th:'cuisine',n:'Plats du monde',d:'D’où viennent-ils ?',a:'De quel pays vient surtout ce plat : {} ?',b:'Quel plat est typique de ce pays : {} ?',r:rows(`
Paella|Espagne
Moussaka|Grèce
Pad thaï|Thaïlande
Phở|Viêt Nam
Bibimbap|Corée du Sud
Ramen moderne|Japon
Goulasch|Hongrie
Bortsch|Ukraine
Pierogi|Pologne
Feijoada noire|Brésil
Ceviche|Pérou
Tacos|Mexique
Poutine|Canada
Fish and chips|Royaume-Uni
Haggis|Écosse
Irish stew|Irlande
Risotto alla milanese|Italie
Wiener Schnitzel|Autriche
Rösti|Suisse
Moules-frites|Belgique
Smørrebrød|Danemark
Bacalhau à brás|Portugal
Thiéboudiène|Sénégal
Mafé|Mali
Injera et doro wat|Éthiopie
Tajine|Maroc
Brik|Tunisie
Koshari|Égypte
Taboulé au persil|Liban
Ghormeh sabzi|Iran
Butter chicken|Inde
Nasi goreng|Indonésie
Adobo de porc et de poulet|Philippines
Canard laqué de Pékin|Chine
Khinkali|Géorgie
Asado|Argentine
Arepas|Venezuela
Pavlova|Australie et Nouvelle-Zélande
Bobotie|Afrique du Sud
Gravlax|Suède
Currywurst|Allemagne
Dal bhat|Népal
Amok de poisson|Cambodge
Plov|Ouzbékistan
Jerk chicken|Jamaïque
Attiéké|Côte d’Ivoire
Ropa vieja|Cuba
İskender kebab|Turquie`)},
{id:'voc',th:'cuisine',n:'Le vocabulaire du chef',d:'Les mots des recettes',a:'Que veut dire « {} » ?',b:'Quel mot désigne ceci : {} ?',r:rows(`
Émincer|Couper en tranches fines
Ciseler|Couper très finement des herbes ou une échalote
Monder|Enlever la peau après un passage dans l’eau bouillante
Blanchir|Plonger brièvement dans l’eau bouillante
Déglacer|Dissoudre les sucs avec un liquide
Réduire|Faire évaporer pour concentrer le goût
Braiser|Cuire longtemps à couvert avec peu de liquide
Pocher|Cuire dans un liquide frémissant
Suer|Cuire doucement dans un corps gras, sans coloration
Rissoler|Faire dorer vivement dans un corps gras
Napper|Recouvrir d’une sauce
Chemiser|Tapisser l’intérieur d’un moule
Foncer|Garnir un moule de pâte
Abaisser|Étaler une pâte au rouleau
Fraiser|Écraser la pâte avec la paume pour la lisser
Crémer|Battre le beurre et le sucre jusqu’à blanchir
Monter|Fouetter pour incorporer de l’air
Serrer|Finir des blancs en neige avec du sucre
Tempérer|Donner sa brillance au chocolat par paliers de température
Détendre|Assouplir une préparation avec un liquide
Lier|Épaissir une sauce
Clarifier|Séparer le blanc du jaune, ou purifier un beurre
Mariner|Laisser tremper pour parfumer et attendrir
Barder|Entourer une viande d’une tranche de lard
Larder|Piquer une viande de bâtonnets de gras
Habiller|Vider, nettoyer et préparer un poisson ou une volaille
Désarêter|Retirer les arêtes
Lever|Détacher les filets d’un poisson
Dégorger|Faire rendre l’eau ou les impuretés
Dessaler|Tremper pour retirer le sel
Mijoter|Cuire à petit feu, longtemps
Gratiner|Faire dorer une surface au four
Torréfier|Griller à sec pour développer les arômes
Zester|Prélever la fine peau colorée d’un agrume
Macérer|Laisser des fruits s’imprégner de sucre ou d’alcool
Pousser|Laisser lever une pâte
Rabattre|Chasser le gaz d’une pâte levée
Singer|Saupoudrer de farine pour lier un ragoût
Flamber|Enflammer l’alcool versé sur un plat
Rafraîchir|Refroidir vite à l’eau glacée`)},
{id:'ele',th:'sciences',n:'Éléments chimiques',d:'Symboles du tableau périodique',a:'Quel est le symbole de cet élément : {} ?',b:'Quel élément a pour symbole {} ?',r:rows(`
Hydrogène|H
Hélium|He
Lithium|Li
Béryllium|Be
Bore|B
Carbone|C
Azote|N
Oxygène|O
Fluor|F
Néon|Ne
Sodium|Na
Magnésium|Mg
Aluminium|Al
Silicium|Si
Phosphore|P
Soufre|S
Chlore|Cl
Argon|Ar
Potassium|K
Calcium|Ca
Titane|Ti
Chrome|Cr
Manganèse|Mn
Fer|Fe
Cobalt|Co
Nickel|Ni
Cuivre|Cu
Zinc|Zn
Arsenic|As
Brome|Br
Krypton|Kr
Argent|Ag
Étain|Sn
Iode|I
Xénon|Xe
Baryum|Ba
Tungstène|W
Platine|Pt
Or|Au
Mercure|Hg
Plomb|Pb
Radon|Rn
Radium|Ra
Uranium|U
Plutonium|Pu`)},
{id:'cor',th:'sciences',n:'Le corps, pièce par pièce',d:'Organes, os et fonctions',a:'{} : quel est son rôle ou sa place ?',b:'De quoi parle-t-on ? {}',r:rows(`
Le foie|Fabrique la bile et filtre le sang venu de l’intestin
Les reins|Filtrent le sang et produisent l’urine
La rate|Trie les vieux globules rouges
Le pancréas|Produit l’insuline
La thyroïde|Règle la vitesse du métabolisme
La vessie|Stocke l’urine
L’œsophage|Conduit les aliments vers l’estomac
La trachée|Conduit l’air vers les bronches
Le diaphragme|Fait entrer l’air dans les poumons en s’abaissant
La cornée|Fenêtre transparente à l’avant de l’œil
L’iris|Règle la quantité de lumière et donne la couleur de l’œil
La rétine|Transforme la lumière en signaux nerveux
Le cristallin|Fait la mise au point dans l’œil
Le tympan|Vibre quand un son arrive
La cochlée|Transforme les vibrations en signaux dans l’oreille interne
Le fémur|Os de la cuisse
Le tibia|Gros os de la jambe, à l’avant
La fibula, ou péroné|Os fin de la jambe
L’humérus|Os du bras, de l’épaule au coude
Le radius|Os de l’avant-bras, côté pouce
L’ulna, ou cubitus|Os de l’avant-bras, côté petit doigt
La rotule|Os à l’avant du genou
La clavicule|Os entre le sternum et l’épaule
L’omoplate, ou scapula|Os plat du haut du dos
Le sternum|Os plat au milieu de la poitrine
Le sacrum|Os à la base de la colonne vertébrale
Le coccyx|Petit reste de queue tout en bas de la colonne
La mandibule|Seul os mobile de la face, à la mâchoire
Le calcanéus|Os du talon
Les phalanges|Os des doigts et des orteils
Le cartilage|Tissu souple qui protège les articulations
Les plaquettes|Aident le sang à coaguler
L’adrénaline|Hormone du stress et de l’urgence
La mélatonine|Hormone qui annonce la nuit au corps`)},
{id:'sav',th:'sciences',n:'Savants et découvertes',d:'Qui a trouvé quoi',a:'À qui associe-t-on ceci : {} ?',b:'À quoi associe-t-on {} ?',r:rows(`
La gravitation universelle|Isaac Newton
La relativité|Albert Einstein
La sélection naturelle|Charles Darwin
Le vaccin contre la rage|Louis Pasteur
Le radium et le polonium|Marie Curie
Le tableau périodique|Dmitri Mendeleïev
La pénicilline|Alexander Fleming
La Terre tourne autour du Soleil, modèle de 1543|Nicolas Copernic
Les lunes de Jupiter, vues à la lunette en 1610|Galilée
Les orbites en forme d’ellipse|Johannes Kepler
Les lois de l’hérédité, sur des petits pois|Gregor Mendel
« Rien ne se perd, tout se transforme »|Antoine Lavoisier
La poussée qui fait flotter les corps|Archimède
Le téléphone, breveté en 1876|Alexander Graham Bell
La pile électrique|Alessandro Volta
Les rayons X|Wilhelm Röntgen
L’expansion de l’Univers|Edwin Hubble
La machine théorique à l’origine de l’ordinateur|Alan Turing
Le premier programme informatique|Ada Lovelace
Le courant alternatif moderne|Nikola Tesla
La dérive des continents|Alfred Wegener
Le bacille de la tuberculose|Robert Koch
Le vaccin contre la variole|Edward Jenner
Le principe d’incertitude|Werner Heisenberg
Le chat à la fois mort et vivant|Erwin Schrödinger
La radioactivité naturelle|Henri Becquerel
Le World Wide Web|Tim Berners-Lee
Le lien entre électricité et magnétisme, en quatre équations|James Clerk Maxwell
La classification des êtres vivants|Carl von Linné
Le réflexe conditionné du chien|Ivan Pavlov
La circulation du sang|William Harvey
Le braille|Louis Braille
La montgolfière|Les frères Montgolfier
Le premier vol motorisé contrôlé|Les frères Wright
Le cinématographe|Les frères Lumière
L’imprimerie à caractères mobiles en Europe|Johannes Gutenberg
La dynamite|Alfred Nobel
Le pendule qui montre la rotation de la Terre|Léon Foucault
Le rayonnement des trous noirs|Stephen Hawking
Le baromètre à mercure|Evangelista Torricelli`)},
{id:'ast',th:'sciences',n:'Voisinage cosmique',d:'Planètes, lunes et étoiles',a:'{} : de quoi s’agit-il ?',b:'Qui suis-je ? {}',r:rows(`
Mercure|Planète la plus proche du Soleil
Vénus|Planète la plus chaude, tournant à l’envers
Mars|Planète rouge, avec le plus haut volcan connu
Jupiter|Plus grosse planète, avec une Grande Tache rouge
Saturne|Planète aux anneaux les plus visibles
Uranus|Géante glacée couchée sur le côté
Neptune|Planète la plus lointaine, aux vents records
Cérès|Planète naine de la ceinture d’astéroïdes
Pluton|Planète naine avec une plaine en forme de cœur
Titan|Lune de Saturne à l’atmosphère épaisse
Europe|Lune de Jupiter qui cache sans doute un océan sous la glace
Io|Lune de Jupiter couverte de volcans
Ganymède|Plus grosse lune du système solaire
Phobos|Lune de Mars promise à la destruction
Triton|Grande lune de Neptune qui tourne à contresens
Sirius|Étoile la plus brillante de la nuit
Bételgeuse|Supergéante rouge d’Orion
L’étoile polaire|Étoile qui indique le nord
Andromède|Grande galaxie voisine de la nôtre
Sagittarius A*|Trou noir géant au centre de la Voie lactée
La comète de Halley|Visiteuse qui revient environ tous les 76 ans
La ceinture de Kuiper|Anneau de petits corps glacés au-delà de Neptune`)},
{id:'per',th:'histoire',n:'Grands personnages',d:'Une phrase, un nom',a:'Qui était {} ?',b:'Qui est-ce ? {}',r:rows(`
Ramsès II|Pharaon bâtisseur, vainqueur proclamé de Qadesh
Hatchepsout|Femme pharaon de la XVIIIe dynastie
Hammurabi|Roi de Babylone connu pour son code de lois
Périclès|Dirigeant d’Athènes à son âge d’or
Hannibal|Général de Carthage qui passa les Alpes avec des éléphants
Spartacus|Gladiateur chef d’une révolte d’esclaves
Néron|Empereur au pouvoir lors de l’incendie de Rome en 64
Constantin|Empereur romain qui autorisa le christianisme en 313
Attila|Roi des Huns
Clovis|Roi des Francs baptisé à Reims
Justinien|Empereur byzantin qui fit bâtir Sainte-Sophie
Saladin|Sultan qui reprit Jérusalem en 1187
Guillaume le Conquérant|Duc de Normandie vainqueur à Hastings en 1066
Aliénor d’Aquitaine|Reine de France, puis d’Angleterre
Gengis Khan|Fondateur de l’Empire mongol
Mansa Moussa|Empereur du Mali à la richesse légendaire
Saint Louis|Roi de France mort à Tunis pendant une croisade
Philippe le Bel|Roi de France qui fit arrêter les Templiers
Soliman le Magnifique|Sultan ottoman du XVIe siècle, allié de François Ier
François Ier|Roi vainqueur à Marignan en 1515
Henri VIII|Roi d’Angleterre aux six épouses
Catherine de Médicis|Reine mère au temps des guerres de Religion
Élisabeth Ire|Reine d’Angleterre lors de la défaite de l’Invincible Armada
Henri IV|Roi de France signataire de l’édit de Nantes
Richelieu|Cardinal et ministre de Louis XIII
Pierre le Grand|Tsar fondateur de Saint-Pétersbourg
Frédéric II|Roi de Prusse ami de Voltaire
Catherine II|Impératrice de Russie d’origine allemande
George Washington|Premier président des États-Unis
Olympe de Gouges|Autrice de la Déclaration des droits de la femme
Toussaint Louverture|Meneur de la révolution haïtienne
Talleyrand|Diplomate boiteux qui servit presque tous les régimes
Simón Bolívar|Libérateur de plusieurs pays d’Amérique du Sud
Abraham Lincoln|Président américain pendant la guerre de Sécession
Bismarck|Chancelier artisan de l’unité allemande
Garibaldi|Héros militaire de l’unité italienne
Victoria|Reine du Royaume-Uni de 1837 à 1901
Victor Schœlcher|Artisan de l’abolition de l’esclavage en France en 1848
Louise Michel|Figure de la Commune de Paris
Jean Jaurès|Socialiste pacifiste assassiné en juillet 1914
Clemenceau|Chef du gouvernement surnommé le Tigre
Lénine|Chef de la révolution d’Octobre 1917
Atatürk|Fondateur de la Turquie moderne
Franco|Dictateur espagnol de 1939 à 1975
Churchill|Premier ministre britannique en 1940
Jean Moulin|Unificateur de la Résistance
Nehru|Premier chef du gouvernement de l’Inde indépendante
Hô Chi Minh|Dirigeant de l’indépendance du Viêt Nam
Nelson Mandela|Premier président noir d’Afrique du Sud
Rosa Parks|Femme qui refusa de céder sa place dans un bus en 1955
Martin Luther King|Pasteur du discours « I have a dream »
Thomas Sankara|Président du Burkina Faso tué en 1987
Lech Wałęsa|Syndicaliste polonais devenu président
Salvador Allende|Président chilien renversé en 1973`)},
{id:'ecv',th:'eco',n:'Dico de l’économie',d:'Les mots du journal',a:'Que veut dire « {} » ?',b:'Quel mot désigne ceci : {} ?',r:rows(`
Inflation|Hausse générale et durable des prix
Déflation|Baisse générale et durable des prix
Désinflation|Ralentissement de la hausse des prix
Stagflation|Croissance faible avec forte inflation
Récession|Recul de l’activité sur plusieurs mois
PIB|Valeur produite dans un pays en un an
Dividende|Part du bénéfice versée aux actionnaires
Action|Part de propriété d’une entreprise
Obligation|Titre de dette avec intérêts
Krach|Chute brutale des cours
Liquidité|Facilité à transformer un bien en argent
Solvabilité|Capacité à rembourser ses dettes
Amortissement|Étalement comptable du coût d’un bien sur sa durée de vie
Chiffre d’affaires|Total des ventes
Marge|Écart entre le prix de vente et le coût
Trésorerie|Argent immédiatement disponible
Actif|Ce qu’une entreprise possède
Passif|Ce qui finance l’entreprise, dettes comprises
Capitalisation boursière|Prix de toutes les actions d’une société
OPA|Offre publique pour acheter une société cotée
Introduction en Bourse|Première vente d’actions au public
Levée de fonds|Entrée d’investisseurs contre des parts
Effet de levier|Emprunter pour amplifier un gain ou une perte
Volatilité|Ampleur des variations d’un cours
Taux directeur|Taux fixé par la banque centrale
Usure|Prêt à un taux au-dessus du maximum légal
Monopole|Marché avec un seul vendeur
Oligopole|Marché avec quelques vendeurs
Cartel|Entente entre concurrents sur les prix
Dumping|Vente à l’étranger à un prix anormalement bas
Subvention|Aide versée par l’État
Nationalisation|Passage d’une entreprise sous contrôle de l’État
Privatisation|Vente d’une entreprise publique
Austérité|Politique de réduction des dépenses publiques
Relance|Dépenses pour soutenir l’activité
Productivité|Production par heure travaillée
Valeur ajoutée|Richesse créée par rapport aux achats extérieurs
Bien public|Bien dont l’usage par l’un ne prive pas l’autre
Externalité|Effet sur autrui non compris dans le prix
Aléa moral|Prendre plus de risques car un autre paiera
Coût d’opportunité|Valeur de l’option à laquelle on renonce
Économie d’échelle|Coût unitaire qui baisse quand on produit plus
Avantage comparatif|Se spécialiser là où l’on est relativement meilleur
Balance commerciale|Exportations moins importations
Bulle|Prix très supérieurs à la valeur réelle
Subprime|Crédit à un emprunteur fragile
Spread|Écart entre deux taux
Private equity|Investissement dans des sociétés non cotées
Freemium|Service gratuit avec des options payantes
Valeur refuge|Placement recherché en temps de crise`)},
{id:'mnn',th:'eco',n:'Monnaies du monde',d:'On paie avec quoi ?',a:'Quelle monnaie utilise-t-on dans ce pays : {} ?',b:'Quel pays utilise cette monnaie : {} ?',r:rows(`
Japon|Yen
Chine|Yuan
Royaume-Uni|Livre sterling
Suisse|Franc suisse
Inde|Roupie indienne
Russie|Rouble
Brésil|Real
Corée du Sud|Won
Turquie|Livre turque
Afrique du Sud|Rand
Pologne|Złoty
Hongrie|Forint
Tchéquie|Couronne tchèque
Suède|Couronne suédoise
Norvège|Couronne norvégienne
Danemark|Couronne danoise
Roumanie|Leu roumain
Ukraine|Hryvnia
Thaïlande|Baht
Viêt Nam|Đồng
Indonésie|Rupiah
Malaisie|Ringgit
Maroc|Dirham marocain
Algérie|Dinar algérien
Tunisie|Dinar tunisien
Arabie saoudite|Riyal saoudien
Émirats arabes unis|Dirham des Émirats
Israël|Shekel
Mexique|Peso mexicain
Argentine|Peso argentin
Pérou|Sol
Nigeria|Naira
Ghana|Cedi
Kenya|Shilling kényan
Éthiopie|Birr
Bangladesh|Taka
Mongolie|Tugrik
Géorgie|Lari
Vanuatu|Vatu
Paraguay|Guaraní`)},
{id:'lit',th:'plus',n:'Grands livres',d:'Qui les a écrits ?',a:'Qui a écrit « {} » ?',b:'Quel livre a été écrit par {} ?',r:rows(`
Les Misérables|Victor Hugo
Madame Bovary|Gustave Flaubert
Germinal|Émile Zola
Le Père Goriot|Honoré de Balzac
Le Rouge et le Noir|Stendhal
Les Fleurs du mal|Charles Baudelaire
Candide|Voltaire
Les Confessions, du XVIIIe siècle|Jean-Jacques Rousseau
Les Liaisons dangereuses|Pierre Choderlos de Laclos
Le Malade imaginaire|Molière
Le Cid|Pierre Corneille
Phèdre|Jean Racine
Les Essais|Michel de Montaigne
Gargantua|François Rabelais
À la recherche du temps perdu|Marcel Proust
L’Étranger|Albert Camus
La Nausée|Jean-Paul Sartre
Le Deuxième Sexe|Simone de Beauvoir
Voyage au bout de la nuit|Louis-Ferdinand Céline
L’Amant|Marguerite Duras
Le Petit Prince|Antoine de Saint-Exupéry
Vingt mille lieues sous les mers|Jules Verne
Les Trois Mousquetaires|Alexandre Dumas
Bel-Ami|Guy de Maupassant
Cyrano de Bergerac|Edmond Rostand
Hamlet|William Shakespeare
Orgueil et Préjugés|Jane Austen
Oliver Twist|Charles Dickens
Frankenstein|Mary Shelley
Dracula|Bram Stoker
1984|George Orwell
Le Meilleur des mondes|Aldous Huxley
Le Seigneur des anneaux|J. R. R. Tolkien
Don Quichotte|Miguel de Cervantes
La Divine Comédie|Dante
Le Prince|Nicolas Machiavel
Crime et Châtiment|Fiodor Dostoïevski
Guerre et Paix|Léon Tolstoï
La Métamorphose|Franz Kafka
Faust|Goethe
L’Odyssée|Homère
La République|Platon
Moby Dick|Herman Melville
Le Vieil Homme et la Mer|Ernest Hemingway
Gatsby le Magnifique|F. Scott Fitzgerald
Cent ans de solitude|Gabriel García Márquez
L’Alchimiste|Paulo Coelho
Le Nom de la rose|Umberto Eco
Une si longue lettre|Mariama Bâ
Le monde s’effondre|Chinua Achebe
Ne tirez pas sur l’oiseau moqueur|Harper Lee
L’Art de la guerre|Sun Tzu`)},
{id:'myt',th:'plus',n:'Mythologie',d:'Dieux, héros et monstres',a:'Dans la mythologie, qui est {} ?',b:'Dans la mythologie, qui est-ce ? {}',r:rows(`
Zeus|Roi des dieux grecs, maître de la foudre
Poséidon|Dieu grec de la mer
Hadès|Dieu grec des Enfers
Athéna|Déesse grecque de la sagesse et de la stratégie
Aphrodite|Déesse grecque de l’amour
Arès|Dieu grec de la guerre
Hermès|Messager des dieux aux sandales ailées
Artémis|Déesse grecque de la chasse
Apollon|Dieu grec de la musique et de la lumière
Dionysos|Dieu grec du vin et du théâtre
Héphaïstos|Dieu grec du feu et de la forge
Déméter|Déesse grecque des moissons
Achille|Guerrier de Troie au talon vulnérable
Ulysse|Héros rusé qui met dix ans à rentrer à Ithaque
Héraclès|Héros aux douze travaux
Persée|Vainqueur de Méduse
Thésée|Vainqueur du Minotaure
Icare|Celui qui vola trop près du Soleil
Prométhée|Titan qui donna le feu aux hommes
Sisyphe|Condamné à pousser un rocher sans fin
Narcisse|Amoureux de son propre reflet
Œdipe|Celui qui résolut l’énigme du Sphinx
Orphée|Musicien descendu aux Enfers pour Eurydice
Pandore|Celle qui ouvrit la jarre des maux
Pénélope|Épouse qui défaisait sa toile chaque nuit
Cerbère|Chien à trois têtes gardien des Enfers
Méduse|Gorgone dont le regard pétrifie
Atlas|Titan qui porte la voûte du ciel
Midas|Roi qui changeait tout en or
Odin|Dieu nordique borgne, père de Thor
Thor|Dieu nordique au marteau
Loki|Dieu nordique de la ruse
Osiris|Dieu égyptien des morts
Isis|Déesse égyptienne, épouse d’Osiris
Anubis|Dieu égyptien à tête de chacal
Rê|Dieu égyptien du Soleil
Horus|Dieu égyptien à tête de faucon
Romulus|Fondateur légendaire de Rome
Ganesh|Dieu hindou à tête d’éléphant
Quetzalcóatl|Serpent à plumes des Aztèques`)},
{id:'mus',th:'musique',n:'Classique et opéra',d:'Le compositeur derrière l’air',a:'Qui a composé « {} » ?',b:'Quelle œuvre est de {} ?',r:rows(`
Les Quatre Saisons|Antonio Vivaldi
La Flûte enchantée|Wolfgang Amadeus Mozart
L’Hymne à la joie|Ludwig van Beethoven
Les Variations Goldberg|Jean-Sébastien Bach
Le Messie|Georg Friedrich Haendel
Le Lac des cygnes|Piotr Tchaïkovski
Carmen|Georges Bizet
La Traviata|Giuseppe Verdi
Tosca|Giacomo Puccini
Le Barbier de Séville|Gioachino Rossini
La Chevauchée des Walkyries|Richard Wagner
Boléro|Maurice Ravel
Clair de lune, de la Suite bergamasque|Claude Debussy
Les Gymnopédies|Erik Satie
Le Sacre du printemps|Igor Stravinsky
Le Carnaval des animaux|Camille Saint-Saëns
La Symphonie fantastique|Hector Berlioz
Les Nocturnes, pour piano|Frédéric Chopin
Rêve d’amour|Franz Liszt
La Truite|Franz Schubert
Rhapsody in Blue|George Gershwin
Symphonie du Nouveau Monde|Antonín Dvořák
Peer Gynt|Edvard Grieg
Le Beau Danube bleu|Johann Strauss fils
Pierre et le Loup|Sergueï Prokofiev
Tableaux d’une exposition|Modeste Moussorgski
Shéhérazade|Nikolaï Rimski-Korsakov
Les Planètes|Gustav Holst
Faust, l’opéra|Charles Gounod
Orphée aux Enfers et son galop, dit cancan|Jacques Offenbach`)},
{id:'cin',th:'plus',n:'Cinéma',d:'Qui était derrière la caméra ?',a:'Qui a réalisé « {} » ?',b:'Quel film a été réalisé par {} ?',r:rows(`
Le Voyage dans la Lune|Georges Méliès
Les Temps modernes|Charlie Chaplin
Citizen Kane|Orson Welles
Metropolis|Fritz Lang
Psychose|Alfred Hitchcock
Les Sept Samouraïs|Akira Kurosawa
La Règle du jeu|Jean Renoir
Les Quatre Cents Coups|François Truffaut
À bout de souffle|Jean-Luc Godard
Cléo de 5 à 7|Agnès Varda
La Dolce Vita|Federico Fellini
Le Bon, la Brute et le Truand|Sergio Leone
2001, l’Odyssée de l’espace|Stanley Kubrick
Le Parrain|Francis Ford Coppola
Taxi Driver|Martin Scorsese
Les Dents de la mer|Steven Spielberg
Star Wars, le premier film|George Lucas
Alien, le huitième passager|Ridley Scott
Terminator|James Cameron
Pulp Fiction|Quentin Tarantino
Le Voyage de Chihiro|Hayao Miyazaki
Le Fabuleux Destin d’Amélie Poulain|Jean-Pierre Jeunet
La Haine|Mathieu Kassovitz
Le Grand Bleu|Luc Besson
Inception|Christopher Nolan
Parasite|Bong Joon-ho
In the Mood for Love|Wong Kar-wai
Tout sur ma mère|Pedro Almodóvar
Mulholland Drive|David Lynch
La Leçon de piano|Jane Campion
Edward aux mains d’argent|Tim Burton
Le Seigneur des anneaux, la trilogie|Peter Jackson
La Grande Vadrouille|Gérard Oury
Playtime|Jacques Tati
Anatomie d’une chute|Justine Triet`)},
{id:'phi',th:'plus',n:'Philosophie',d:'Une idée, un penseur',a:'À qui associe-t-on cette idée : {} ?',b:'Quelle idée associe-t-on à {} ?',r:rows(`
« Je sais que je ne sais rien »|Socrate
Le mythe de la caverne|Platon
La vertu comme juste milieu|Aristote
Le plaisir simple et la paix de l’âme|Épicure
Changer ce qui dépend de nous, accepter le reste|Épictète
« Je pense, donc je suis »|René Descartes
Le pari sur l’existence de Dieu|Blaise Pascal
Dieu, c’est-à-dire la nature|Baruch Spinoza
L’homme est un loup pour l’homme, d’où un État fort|Thomas Hobbes
La séparation des pouvoirs|Montesquieu
L’homme naît bon, la société le corrompt|Jean-Jacques Rousseau
L’impératif catégorique|Emmanuel Kant
La lutte des classes|Karl Marx
« Dieu est mort » et le surhomme|Friedrich Nietzsche
L’inconscient|Sigmund Freud
L’existence précède l’essence|Jean-Paul Sartre
« On ne naît pas femme : on le devient »|Simone de Beauvoir
La banalité du mal|Hannah Arendt
La société de surveillance et le panoptique|Michel Foucault
Le voile d’ignorance|John Rawls
La vie comme absurde, à vivre quand même|Albert Camus
La dialectique du maître et de l’esclave|Hegel
Une théorie doit pouvoir être réfutée|Karl Popper
Le plus grand bonheur du plus grand nombre|Jeremy Bentham`)},
{id:'alb',th:'musique',n:'Albums légendaires',d:'Quel artiste derrière le disque ?',a:'Qui a sorti l’album « {} » ?',b:'Quel album est de {} ?',r:rows(`
Sgt. Pepper’s Lonely Hearts Club Band|The Beatles
The Dark Side of the Moon|Pink Floyd
Thriller|Michael Jackson
Kind of Blue|Miles Davis
A Love Supreme|John Coltrane
Exile on Main St.|The Rolling Stones
Nevermind|Nirvana
Pet Sounds|The Beach Boys
What’s Going On|Marvin Gaye
Songs in the Key of Life|Stevie Wonder
Purple Rain|Prince
Exodus|Bob Marley and the Wailers
London Calling|The Clash
Back in Black|AC/DC
Rumours|Fleetwood Mac
Born to Run|Bruce Springsteen
Highway 61 Revisited|Bob Dylan
Horses|Patti Smith
Blue|Joni Mitchell
The Joshua Tree|U2
OK Computer|Radiohead
Definitely Maybe|Oasis
Illmatic|Nas
Ready to Die|The Notorious B.I.G.
The Miseducation of Lauryn Hill|Lauryn Hill
The Chronic|Dr. Dre
To Pimp a Butterfly|Kendrick Lamar
The Marshall Mathers LP|Eminem
Lemonade|Beyoncé
Back to Black|Amy Winehouse
21|Adele
Discovery|Daft Punk
Moon Safari|Air
Autobahn|Kraftwerk
Oxygène|Jean-Michel Jarre
L’École du micro d’argent|IAM
Histoire de Melody Nelson|Serge Gainsbourg
Dummy|Portishead
Mezzanine|Massive Attack
Buena Vista Social Club|Buena Vista Social Club`)},
{id:'sty',th:'musique',n:'Artistes et styles',d:'Qui joue quoi',a:'À quel style associe-t-on surtout {} ?',b:'Quel artiste associe-t-on à ce style : {} ?',r:rows(`
Louis Armstrong|Jazz
Muddy Waters|Blues
Aretha Franklin|Soul
James Brown|Funk
Donna Summer|Disco
Bob Marley|Reggae
Fela Kuti|Afrobeat
João Gilberto|Bossa nova
Carlos Gardel|Tango
Amália Rodrigues|Fado
Paco de Lucía|Flamenco
Cesária Évora|Morna
Celia Cruz|Salsa
Johnny Cash|Country
Metallica|Metal
Sex Pistols|Punk
Nirvana|Grunge
Kraftwerk|Musique électronique
Run-DMC|Hip-hop
Django Reinhardt|Jazz manouche
Mahalia Jackson|Gospel
Khaled|Raï
Ravi Shankar|Musique classique indienne
Kassav’|Zouk
BTS|K-pop
Portishead|Trip-hop
Philip Glass|Minimalisme
Oasis|Britpop
Oum Kalthoum|Chant arabe classique
Scott Joplin|Ragtime`)},
{id:'ins',th:'musique',n:'Instruments du monde',d:'Les reconnaître à leur description',a:'{} : quel est cet instrument ?',b:'Quel instrument est-ce ? {}',r:rows(`
Violon|Petite corde frottée à quatre cordes, tenue sous le menton
Violoncelle|Grande corde frottée, jouée assis entre les genoux
Contrebasse|La plus grave des cordes frottées, jouée debout
Harpe|Grandes cordes pincées à deux mains, sur un cadre triangulaire
Clavecin|Clavier dont les cordes sont pincées
Orgue|Clavier qui envoie de l’air dans des tuyaux
Hautbois|Bois à anche double, sur lequel s’accorde l’orchestre
Clarinette|Bois à anche simple, au corps souvent noir
Basson|Grand bois grave à anche double
Flûte traversière|Bois sans anche, tenu sur le côté
Trombone|Cuivre à coulisse
Cor d’harmonie|Cuivre enroulé en cercle, main dans le pavillon
Tuba|Le plus grave des cuivres de l’orchestre
Timbales|Grands tambours en cuivre, qu’on peut accorder
Xylophone|Lames de bois frappées
Accordéon|Soufflet et boutons, roi du bal musette
Bandonéon|Petit soufflet carré du tango
Banjo|Cordes pincées sur une peau tendue, typique du bluegrass
Sitar|Luth indien à long manche, aux cordes vibrantes
Tabla|Paire de petits tambours indiens
Kora|Harpe-luth d’Afrique de l’Ouest à 21 cordes
Balafon|Lames de bois africaines avec des calebasses
Oud|Luth arabe sans frettes
Koto|Longue cithare japonaise
Didgeridoo|Long tube de bois des Aborigènes d’Australie
Cornemuse|Sac d’air et tuyaux, emblème de l’Écosse
Balalaïka|Luth russe triangulaire
Ukulélé|Petite guitare hawaïenne à quatre cordes
Steel drum|Bidon accordé de Trinité-et-Tobago
Thérémine|Instrument électronique joué sans le toucher`)},
{id:'vmu',th:'musique',n:'Vocabulaire musical',d:'Les mots des musiciens',a:'En musique, que veut dire « {} » ?',b:'En musique, quel mot désigne ceci : {} ?',r:rows(`
Piano|Doucement
Forte|Fort
Crescendo|De plus en plus fort
Decrescendo|De moins en moins fort
Allegro|Vif et rapide
Adagio|Lent
Andante|Allant, au rythme de la marche
Presto|Très rapide
Legato|Notes bien liées
Staccato|Notes détachées
Pizzicato|Cordes pincées avec les doigts
Vibrato|Légère ondulation de la note
Arpège|Notes d’un accord jouées l’une après l’autre
A cappella|Chanté sans instruments
Tutti|Tout l’orchestre joue ensemble
Ostinato|Motif répété avec obstination
Syncope|Accent décalé sur un temps faible
Soliste|Musicien mis en avant face aux autres
Tonalité|Note et gamme autour desquelles tourne un morceau
Dièse|Élève la note d’un demi-ton
Bémol|Abaisse la note d’un demi-ton
Leitmotiv|Thème associé à un personnage ou à une idée
Groove|Sensation rythmique qui donne envie de bouger
Drop|Moment où la basse et le rythme reviennent d’un coup
Feat|Collaboration avec un autre artiste
A&R|Personne qui repère et suit les artistes dans un label`)},
{id:'ent',th:'tech',n:'Fondateurs de la tech',d:'Qui a créé quelle entreprise',a:'Qui a fondé ou cofondé {} ?',b:'Quelle entreprise a été fondée ou cofondée par {} ?',r:rows(`
Microsoft|Bill Gates
Apple|Steve Jobs
Google|Larry Page et Sergueï Brin
Amazon|Jeff Bezos
Facebook|Mark Zuckerberg
SpaceX|Elon Musk
Netflix|Reed Hastings
Twitter|Jack Dorsey
Airbnb|Brian Chesky
Uber|Travis Kalanick
Spotify|Daniel Ek
Wikipédia|Jimmy Wales
Nvidia|Jensen Huang
OpenAI|Sam Altman
Anthropic|Dario et Daniela Amodei
DeepMind|Demis Hassabis
Mistral AI|Arthur Mensch
Alibaba|Jack Ma
Free|Xavier Niel
OVHcloud|Octave Klaba
Nintendo|Fusajiro Yamauchi
Telegram|Pavel Durov
Snapchat|Evan Spiegel
Oracle|Larry Ellison
Instagram|Kevin Systrom
Dell|Michael Dell
BlaBlaCar|Frédéric Mazzella
Doctolib|Stanislas Niox-Chateau`)},
{id:'tvo',th:'tech',n:'Dico tech et IA',d:'Enfin comprendre le jargon',a:'Que veut dire « {} » ?',b:'Quel mot désigne ceci : {} ?',r:rows(`
Algorithme|Suite d’étapes pour résoudre un problème
Processeur|Puce qui exécute les calculs
GPU|Puce graphique, très utilisée pour l’IA
RAM|Mémoire de travail, effacée à l’extinction
SSD|Stockage rapide sans pièce mobile
Cloud|Serveurs distants loués à la demande
Serveur|Ordinateur qui fournit un service à d’autres
Bande passante|Quantité de données transmise par seconde
Latence|Délai avant une réponse
Adresse IP|Identifiant d’une machine sur le réseau
VPN|Tunnel chiffré vers un autre réseau
Pare-feu|Filtre qui bloque des connexions
Phishing|Faux message pour voler des informations
Rançongiciel|Logiciel qui bloque les fichiers contre de l’argent
Chiffrement|Rendre un message illisible sans la clé
Open source|Code que chacun peut lire et modifier
API|Porte qui permet à deux logiciels de communiquer
Framework|Boîte à outils prête à l’emploi pour coder
Back-end|Partie invisible, côté serveur
Front-end|Partie visible, côté utilisateur
Bug|Erreur dans un programme
MVP|Première version minimale d’un produit
SaaS|Logiciel utilisé en ligne par abonnement
Big data|Très grands volumes de données
Apprentissage automatique|Machine qui apprend à partir d’exemples
Réseau de neurones|Couches de calculs reliées, inspirées du cerveau
LLM|Modèle entraîné à prédire du texte
Token|Petit morceau de mot traité par un modèle
Prompt|Consigne donnée à une IA
Hallucination|Réponse fausse affirmée avec assurance
Fine-tuning|Réentraînement d’un modèle pour une tâche précise
RAG|Réponse d’IA appuyée sur des documents retrouvés
Agent|IA qui enchaîne des actions toute seule
Deepfake|Faux contenu audio ou vidéo très réaliste
Fenêtre de contexte|Quantité de texte qu’un modèle peut prendre en compte
Internet des objets|Objets du quotidien connectés au réseau
Fibre optique|Fil de verre qui transporte de la lumière
Blockchain|Registre partagé difficile à falsifier
Ordinateur quantique|Machine qui calcule avec des qubits
Obsolescence programmée|Durée de vie réduite volontairement`)},
{id:'gen',th:'actu',n:'Visages de l’actualité',d:'Qui est qui, à fin 2026',a:'Pourquoi parle-t-on de {} ?',b:'Qui est-ce ? {}',r:rows(`
Volodymyr Zelensky|Président ukrainien pendant l’invasion russe
Vladimir Poutine|Dirigeant russe au pouvoir depuis 1999-2000
Xi Jinping|Numéro un chinois depuis 2012
Narendra Modi|Premier ministre de l’Inde depuis 2014
Ursula von der Leyen|Présidente de la Commission européenne depuis 2019
Christine Lagarde|Présidente de la Banque centrale européenne depuis 2019
Giorgia Meloni|Première femme à diriger le gouvernement italien
Friedrich Merz|Chancelier allemand arrivé en 2025
Mark Carney|Ancien banquier central devenu Premier ministre du Canada
Sanae Takaichi|Première femme à diriger le gouvernement japonais
Lula|Président brésilien réélu en 2026
Javier Milei|Président argentin à la tronçonneuse
Péter Magyar|Vainqueur de Viktor Orbán en 2026
Léon XIV|Premier pape américain
Charles III|Successeur d’Élisabeth II
Ahmed al-Charaa|Dirigeant de la Syrie après la chute d’Assad
Nicolás Maduro|Président vénézuélien capturé en janvier 2026
María Corina Machado|Prix Nobel de la paix 2025
Navi Pillay|Prix Nobel de la paix 2026
Philippe Aghion|Français prix Nobel d’économie 2025
Annie Ernaux|Française prix Nobel de littérature 2022
Sébastien Lecornu|Premier ministre français nommé en septembre 2025
Sam Altman|Patron d’OpenAI
Jensen Huang|Patron de Nvidia, toujours en veste de cuir
Léon Marchand|Nageur star des Jeux de Paris
Antoine Dupont|Demi de mêlée star du rugby français
Victor Wembanyama|Géant français de la NBA
Greta Thunberg|Militante suédoise du climat
Gisèle Pelicot|Figure du combat pour que la honte change de camp
Sophie Adenot|Astronaute française partie vers l’ISS en 2026`)},
{id:'cdm',th:'plus',n:'Coupes du monde de foot',d:'Quel vainqueur, quelle année ?',a:'Quel pays a gagné la Coupe du monde de {} ?',b:'Laquelle de ces Coupes du monde a été gagnée par ce pays : {} ?',r:rows(`
1930|Uruguay
1934|Italie
1938|Italie
1950|Uruguay
1954|Allemagne
1958|Brésil
1962|Brésil
1966|Angleterre
1970|Brésil
1974|Allemagne
1978|Argentine
1982|Italie
1986|Argentine
1990|Allemagne
1994|Brésil
1998|France
2002|Brésil
2006|Italie
2010|Espagne
2014|Allemagne
2018|France
2022|Argentine
2026|Espagne`)},
{id:'jop',th:'plus',n:'Villes olympiques',d:'Jeux d’été, de 1896 à 2032',a:'Quelle ville a accueilli, ou accueillera, les Jeux d’été de {} ?',b:'Quand ces Jeux d’été ont-ils eu lieu à {} ?',r:rows(`
1896|Athènes
1900|Paris
1936|Berlin
1952|Helsinki
1956|Melbourne
1960|Rome
1964|Tokyo
1968|Mexico
1972|Munich
1976|Montréal
1980|Moscou
1984|Los Angeles
1988|Séoul
1992|Barcelone
1996|Atlanta
2000|Sydney
2004|Athènes
2008|Pékin
2012|Londres
2016|Rio de Janeiro
2021|Tokyo
2024|Paris
2028|Los Angeles
2032|Brisbane`)},
];
// Frise : année|événement. Sert aux QCM de dates, au jeu « dans l'ordre » et à « plus ou moins tôt ».
const fr=s=>rows(s).map(([y,t])=>[+y,t]);
window.DATES=[
{id:'dfr',th:'histoire',n:'Dates de France',r:fr(`
-52|Bataille d’Alésia
732|Bataille de Poitiers
800|Couronnement impérial de Charlemagne
987|Hugues Capet devient roi
1214|Bataille de Bouvines
1309|La papauté s’installe à Avignon
1431|Mort de Jeanne d’Arc
1515|Bataille de Marignan
1539|Ordonnance de Villers-Cotterêts, le français devient langue officielle
1572|Massacre de la Saint-Barthélemy
1598|Édit de Nantes
1643|Louis XIV devient roi
1685|Révocation de l’édit de Nantes
1715|Mort de Louis XIV
1789|Prise de la Bastille
1793|Exécution de Louis XVI
1804|Sacre de Napoléon
1815|Bataille de Waterloo
1830|Les Trois Glorieuses
1848|Abolition définitive de l’esclavage en France
1852|Napoléon III devient empereur
1871|Commune de Paris
1882|École obligatoire, laïque, avec Jules Ferry
1889|Inauguration de la tour Eiffel
1894|Début de l’affaire Dreyfus
1905|Séparation des Églises et de l’État
1916|Bataille de Verdun
1936|Front populaire et congés payés
1940|Appel du 18 juin
1942|Rafle du Vél d’Hiv
1944|Débarquement en Normandie
1945|Création de la Sécurité sociale
1954|Défaite de Diên Biên Phu
1958|Naissance de la Ve République
1962|Indépendance de l’Algérie
1968|Mai 68
1974|La majorité passe à 18 ans
1975|Loi Veil sur l’avortement
1981|Abolition de la peine de mort
1999|Création du Pacs
2002|L’euro arrive dans les poches
2013|Loi sur le mariage pour tous
2019|Incendie de Notre-Dame de Paris`)},
{id:'dmo',th:'histoire',n:'Dates du monde',r:fr(`
-776|Premiers Jeux olympiques, selon la tradition
-753|Fondation légendaire de Rome
-490|Bataille de Marathon
-323|Mort d’Alexandre le Grand
-221|Unification de la Chine
-44|Assassinat de Jules César
79|Éruption du Vésuve à Pompéi
476|Chute de l’Empire romain d’Occident
622|Hégire, début du calendrier musulman
1054|Séparation des Églises d’Orient et d’Occident
1066|Bataille de Hastings
1099|Prise de Jérusalem par les croisés
1215|Magna Carta en Angleterre
1347|La peste noire arrive en Europe
1453|Prise de Constantinople par les Ottomans
1492|Voyage de Christophe Colomb
1517|Luther publie ses 95 thèses
1521|Chute de l’Empire aztèque
1620|Traversée du Mayflower
1648|Traités de Westphalie
1755|Tremblement de terre de Lisbonne
1776|Indépendance des États-Unis
1804|Indépendance d’Haïti
1861|Début de la guerre de Sécession
1868|Début de l’ère Meiji au Japon
1871|Proclamation de l’Empire allemand à Versailles
1896|Premiers Jeux olympiques modernes
1914|Attentat de Sarajevo
1917|Révolution russe
1922|Création de l’URSS
1929|Krach de Wall Street
1933|Hitler devient chancelier
1936|Début de la guerre d’Espagne
1941|Attaque de Pearl Harbor
1945|Bombe atomique sur Hiroshima
1947|Indépendance de l’Inde
1948|Création de l’État d’Israël
1949|Naissance de la République populaire de Chine
1953|Armistice en Corée
1957|Traité de Rome
1959|Révolution cubaine
1961|Construction du mur de Berlin
1962|Crise des missiles de Cuba
1963|Assassinat de Kennedy
1973|Coup d’État de Pinochet au Chili
1979|Révolution islamique en Iran
1986|Catastrophe de Tchernobyl
1989|Chute du mur de Berlin
1990|Libération de Nelson Mandela
1991|Disparition de l’URSS
1994|Génocide des Tutsi au Rwanda
2001|Attentats du 11 septembre
2004|Grand tsunami dans l’océan Indien
2008|Faillite de Lehman Brothers
2011|Printemps arabe en Égypte et indépendance du Soudan du Sud
2020|Début des confinements liés au Covid-19 en Europe
2022|Invasion de l’Ukraine par la Russie`)},
{id:'dsc',th:'sciences',n:'Dates des sciences',r:fr(`
1543|Copernic place le Soleil au centre
1610|Galilée observe les lunes de Jupiter
1687|Newton publie sa loi de la gravitation
1735|Linné publie sa classification du vivant
1783|Premier vol humain en montgolfière
1796|Vaccin contre la variole
1800|Pile de Volta
1839|Présentation du daguerréotype
1859|Darwin publie L’Origine des espèces
1869|Tableau périodique de Mendeleïev
1876|Brevet du téléphone
1885|Pasteur vaccine un enfant contre la rage
1895|Découverte des rayons X
1898|Découverte du radium
1903|Premier vol des frères Wright
1905|Einstein publie la relativité restreinte
1912|Wegener propose la dérive des continents
1928|Découverte de la pénicilline
1938|Découverte de la fission nucléaire
1953|Structure de l’ADN
1957|Lancement de Spoutnik
1961|Gagarine dans l’espace
1967|Première greffe du cœur
1969|Premiers pas sur la Lune
1971|Premier microprocesseur vendu
1977|Lancement des sondes Voyager
1978|Naissance du premier bébé-éprouvette
1983|Découverte du virus du sida
1989|Tim Berners-Lee propose le Web
1990|Lancement du télescope Hubble
1996|Naissance de la brebis Dolly
2003|Séquençage du génome humain annoncé terminé
2007|Premier iPhone
2012|Découverte du boson de Higgs
2015|Première détection d’ondes gravitationnelles
2019|Première image d’un trou noir`)},
{id:'dmu',th:'musique',n:'Dates de la musique',r:fr(`
1607|Création de L’Orfeo de Monteverdi
1725|Publication des Quatre Saisons de Vivaldi
1750|Mort de Jean-Sébastien Bach
1791|Mort de Mozart
1824|Création de la Neuvième symphonie de Beethoven
1846|Brevet du saxophone
1875|Création de Carmen
1877|Edison invente le phonographe
1913|Scandale du Sacre du printemps à Paris
1928|Création du Boléro de Ravel
1948|Naissance du disque 33 tours et de la musique concrète
1954|Premier disque d’Elvis Presley
1959|Sortie de Kind of Blue
1967|Sortie de Sgt. Pepper des Beatles
1969|Festival de Woodstock
1970|Séparation des Beatles
1973|Fête fondatrice du hip-hop dans le Bronx
1977|Mort d’Elvis Presley
1979|Sortie du Walkman de Sony
1981|Lancement de MTV
1982|Sortie de Thriller et du CD
1985|Concerts Live Aid
1991|Sortie de Nevermind de Nirvana
1994|Mort de Kurt Cobain
1997|Sortie de Homework de Daft Punk
2001|Premier iPod
2008|Lancement de Spotify
2009|Mort de Michael Jackson
2016|Bob Dylan reçoit le prix Nobel de littérature
2021|Séparation de Daft Punk`)},
{id:'dte',th:'tech',n:'Dates de la tech',r:fr(`
1936|Turing imagine sa machine universelle
1947|Invention du transistor
1956|Atelier fondateur de l’IA à Dartmouth
1969|Premier message sur Arpanet
1971|Premier e-mail
1975|Fondation de Microsoft
1976|Fondation d’Apple
1982|Lancement du Minitel dans toute la France
1984|Sortie du Macintosh
1989|Invention du Web
1991|Première version de Linux
1994|Fondation d’Amazon
1997|Deep Blue bat Kasparov
1998|Fondation de Google
2001|Naissance de Wikipédia
2004|Lancement de Facebook
2005|Lancement de YouTube
2007|Premier iPhone
2009|Naissance du bitcoin
2010|Lancement d’Instagram
2016|AlphaGo bat Lee Sedol
2017|Publication de l’architecture transformer
2018|Entrée en application du RGPD
2022|Lancement de ChatGPT
2024|Adoption de l’AI Act européen`)},
{id:'dac',th:'actu',n:'Dates de l’actualité',r:fr(`
2015|Attentats de Charlie Hebdo et du 13 novembre
2016|Référendum sur le Brexit
2017|Élection d’Emmanuel Macron
2018|Début des gilets jaunes
2019|Incendie de Notre-Dame
2020|Premier confinement en France
2021|Assaut du Capitole
2022|Invasion de l’Ukraine et mort d’Élisabeth II
2023|Attaque du 7 octobre
2024|Jeux olympiques de Paris et chute d’Assad
2025|Élection de Léon XIV et cambriolage du Louvre
2026|Mission Artemis II et capture de Maduro`)}
];
// À l'oreille : airs du domaine public (note+octave:durée en temps), accords et intervalles
window.AIRS=[
['L’Hymne à la joie','Beethoven, Neuvième symphonie',150,'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:.5 D4:2'],
['La Lettre à Élise','Beethoven, pour piano',170,'E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1.5 C4:.5 E4:.5 A4:.5 B4:1.5'],
['La Cinquième symphonie de Beethoven','les quatre notes les plus célèbres du monde',150,'G4:.5 G4:.5 G4:.5 D#4:3 F4:.5 F4:.5 F4:.5 D4:3.5'],
['La Petite Musique de nuit','Mozart',140,'G4:1.5 D4:.5 G4:1.5 D4:.5 G4:.5 D4:.5 G4:.5 B4:.5 D5:2 C5:1.5 A4:.5 C5:1.5 A4:.5 C5:.5 A4:.5 F#4:.5 A4:.5 D4:2'],
['La Symphonie n° 40 de Mozart','Mozart, en sol mineur',200,'D#5:.5 D5:.5 D5 D#5:.5 D5:.5 D5 D#5:.5 D5:.5 D5 A#5:2 A#5:.5 A5:.5 G5 G5:.5 F5:.5 D#5 D#5:.5 D5:.5 C5 C5'],
['Le Canon de Pachelbel','Johann Pachelbel',80,'F#5:2 E5:2 D5:2 C#5:2 B4:2 A4:2 B4:2 C#5:2'],
['Dans l’antre du roi de la montagne','Grieg, Peer Gynt',130,'A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 C4:.5 E4 D#4:.5 B3:.5 D#4 D4:.5 A#3:.5 D4 A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 C4:.5 E4:.5 A4:.5 G4:.5 E4:.5 C4:.5 E4:.5 G4:2'],
['La Marche nuptiale de Lohengrin','Wagner, « Voici la mariée »',90,'C4 F4:.75 F4:.25 F4:2 C4 G4:.75 E4:.25 F4:2'],
['Greensleeves','air anglais du XVIe siècle',150,'A4 C5:2 D5 E5:1.5 F5:.5 E5 D5:2 B4 G4:1.5 A4:.5 B4 C5:2 A4 A4:1.5 G#4:.5 A4 B4:2 G#4 E4:2'],
['La Marseillaise','Rouget de Lisle, 1792',110,'D4:.25 D4:.75 D4:.25 G4 G4 A4 A4 D5:1.5 B4:.5 G4:.75 G4:.25 B4:.75 G4:.25 E4 C5:2 A4:.75 F#4:.25 G4:2'],
['Le Galop infernal, dit cancan','Offenbach, Orphée aux Enfers',240,'C5:2 D5 F5 E5 D5 G5:2 G5:2 G5 A5 E5 F5 D5:2 D5:2 D5 F5 E5 D5 C5 C6 B5 A5 G5 F5 E5 D5 C5:2'],
['Le Printemps','Vivaldi, Les Quatre Saisons',110,'E5:.5 G#5:.5 G#5:.5 G#5:.5 F#5:.25 E5:.25 B5:1.5 B5:.25 A5:.25 G#5:.5 G#5:.5 G#5:.5 F#5:.25 E5:.25 B5:1.5'],
['Le Lac des cygnes','Tchaïkovski',110,'E5:2 A4:.5 B4:.5 C5:.5 D5:.5 E5:1.5 C5:.5 E5:1.5 C5:.5 E5:1.5 A4:.5 C5:.5 A4:.5 F4:.5 C5:.5 A4:2'],
['Le Beau Danube bleu','Johann Strauss fils',170,'C4 C4 E4 G4 G4:2 G5 G5:2 E5 E5:2 C4 C4 C4 E4 G4 G4:2 G5 G5:2 F5 F5:2'],
['L’ouverture de Guillaume Tell','Rossini',150,'G4:.25 G4:.25 G4:.5 G4:.25 G4:.25 G4:.5 G4:.25 G4:.25 C5:.5 D5:.5 E5:.5 G4:.25 G4:.25 G4:.5 G4:.25 G4:.25 C5:.5 E5:.25 E5:.25 D5:.5 B4:.5 G4:.5'],
['La Berceuse de Brahms','Brahms',90,'E4:.5 E4:.5 G4:2 E4:.5 E4:.5 G4:2 E4:.5 G4:.5 C5 B4 A4 A4 G4:2'],
['La Toccata et fugue en ré mineur','Bach, pour orgue',120,'A5:.2 G5:.2 A5:2.5 G5:.25 F5:.25 E5:.25 D5:.25 C#5:1 D5:2.500 A4:.2 G4:.2 A4:2.5 E4:.5 F4:.5 C#4:.5 D4:2'],
['Vive le vent (Jingle Bells)','James Pierpont, 1857',180,'E5 E5 E5:2 E5 E5 E5:2 E5 G5 C5:1.5 D5:.5 E5:4']
];
window.OREILLE=[
['Cet accord est…','Majeur','Mineur',null,null,'C4+E4+G4:3','Do, mi, sol : accord de do majeur, plutôt lumineux.'],
['Cet accord est…','Mineur','Majeur',null,null,'A3+C4+E4:3','La, do, mi : accord de la mineur, plutôt sombre.'],
['Cet accord est…','Mineur','Majeur',null,null,'D4+F4+A4:3','Ré, fa, la : accord de ré mineur.'],
['Cet accord est…','Majeur','Mineur',null,null,'F4+A4+C5:3','Fa, la, do : accord de fa majeur.'],
['Entre ces deux notes, il y a…','Une octave','Une quinte','Une tierce','Un demi-ton','C4:1.5 C5:2.5','La même note, plus haut. Repère : les deux premières notes de Over the Rainbow.'],
['Entre ces deux notes, il y a…','Un demi-ton','Une octave','Une quinte','Une tierce','E4:1 F4:1 E4:1 F4:2','Le plus petit écart du piano. Celui qui annonce le requin des Dents de la mer.'],
['Entre ces deux notes, il y a…','Une quinte','Un demi-ton','Une octave','Un ton','C4:1.5 G4:2.5','Sept demi-tons. Ouverte et solide.'],
['La mélodie…','Monte','Descend','Reste sur une note','Monte puis descend','C4:.5 D4:.5 E4:.5 F4:.5 G4:.5 A4:.5 B4:.5 C5:2','C’est la gamme de do majeur.'],
['La mélodie…','Monte puis descend','Monte','Descend','Reste sur une note','C4:.5 E4:.5 G4:.5 C5 G4:.5 E4:.5 C4:2','Un arpège : les notes d’un accord, une par une.'],
['Ce rythme est…','À trois temps, comme une valse','À deux temps, comme une marche',null,null,'C3:1 E4+G4:1 E4+G4:1 G2:1 E4+G4:1 E4+G4:1 C3:1 E4+G4:1 E4+G4:1 C3:2','UN, deux, trois : la basse marque le premier temps.'],
['Ce rythme est…','À deux temps, comme une marche','À trois temps, comme une valse',null,null,'C3:1 E4+G4:1 G2:1 E4+G4:1 C3:1 E4+G4:1 G2:1 E4+G4:1 C3:2','UN, deux, UN, deux.'],
['Ces deux mélodies sont…','Dans le même rythme, avec des notes différentes','Exactement identiques','Dans un rythme différent',null,'C4:.5 D4:.5 E4 C4 R:1 E4:.5 F4:.5 G4 E4','Le motif est repris un peu plus haut : les musiciens appellent ça une marche.']
];
