// Collections, deuxième partie. On AJOUTE à la fin d'une liste, on ne réordonne jamais.
COL.push(
{id:'pre',th:'geo',n:'Préfectures',d:'Département et chef-lieu, sans tricher',a:'Quelle est la préfecture de ce département : {} ?',b:'De quel département cette ville est-elle la préfecture : {} ?',r:rows(`
Ain|Bourg-en-Bresse
Aisne|Laon
Allier|Moulins
Alpes-de-Haute-Provence|Digne-les-Bains
Hautes-Alpes|Gap
Alpes-Maritimes|Nice
Ardèche|Privas
Ardennes|Charleville-Mézières
Ariège|Foix
Aube|Troyes
Aude|Carcassonne
Aveyron|Rodez
Bouches-du-Rhône|Marseille
Calvados|Caen
Cantal|Aurillac
Charente|Angoulême
Charente-Maritime|La Rochelle
Cher|Bourges
Corrèze|Tulle
Corse-du-Sud|Ajaccio
Haute-Corse|Bastia
Côte-d’Or|Dijon
Côtes-d’Armor|Saint-Brieuc
Creuse|Guéret
Dordogne|Périgueux
Doubs|Besançon
Drôme|Valence
Eure|Évreux
Eure-et-Loir|Chartres
Finistère|Quimper
Gard|Nîmes
Haute-Garonne|Toulouse
Gers|Auch
Gironde|Bordeaux
Hérault|Montpellier
Ille-et-Vilaine|Rennes
Indre|Châteauroux
Indre-et-Loire|Tours
Isère|Grenoble
Jura|Lons-le-Saunier
Landes|Mont-de-Marsan
Loir-et-Cher|Blois
Loire|Saint-Étienne
Haute-Loire|Le Puy-en-Velay
Loire-Atlantique|Nantes
Loiret|Orléans
Lot|Cahors
Lot-et-Garonne|Agen
Lozère|Mende
Maine-et-Loire|Angers
Manche|Saint-Lô
Marne|Châlons-en-Champagne
Haute-Marne|Chaumont
Mayenne|Laval
Meurthe-et-Moselle|Nancy
Meuse|Bar-le-Duc
Morbihan|Vannes
Moselle|Metz
Nièvre|Nevers
Nord|Lille
Oise|Beauvais
Orne|Alençon
Pas-de-Calais|Arras
Puy-de-Dôme|Clermont-Ferrand
Pyrénées-Atlantiques|Pau
Hautes-Pyrénées|Tarbes
Pyrénées-Orientales|Perpignan
Bas-Rhin|Strasbourg
Haut-Rhin|Colmar
Rhône|Lyon
Haute-Saône|Vesoul
Saône-et-Loire|Mâcon
Sarthe|Le Mans
Savoie|Chambéry
Haute-Savoie|Annecy
Seine-Maritime|Rouen
Seine-et-Marne|Melun
Yvelines|Versailles
Deux-Sèvres|Niort
Somme|Amiens
Tarn|Albi
Tarn-et-Garonne|Montauban
Var|Toulon
Vaucluse|Avignon
Vendée|La Roche-sur-Yon
Vienne|Poitiers
Haute-Vienne|Limoges
Vosges|Épinal
Yonne|Auxerre
Territoire de Belfort|Belfort
Essonne|Évry
Hauts-de-Seine|Nanterre
Seine-Saint-Denis|Bobigny
Val-de-Marne|Créteil
Val-d’Oise|Cergy
Guadeloupe|Basse-Terre
Martinique|Fort-de-France
Guyane|Cayenne
La Réunion|Saint-Denis
Mayotte|Mamoudzou`)},
{id:'fle',th:'geo',n:'Fleuves et villes',d:'Quelle eau coule sous les ponts ?',a:'Quel cours d’eau traverse cette ville : {} ?',b:'Quelle ville est traversée par ce cours d’eau : {} ?',r:rows(`
Paris|La Seine
Lyon|Le Rhône et la Saône
Toulouse|La Garonne
Nantes|La Loire
Grenoble|L’Isère
Strasbourg|L’Ill
Londres|La Tamise
Rome|Le Tibre
Florence|L’Arno
Vienne|Le Danube
Budapest|Le Danube
Prague|La Vltava
Berlin|La Spree
Hambourg|L’Elbe
Cologne|Le Rhin
Varsovie|La Vistule
Moscou|La Moskova
Saint-Pétersbourg|La Neva
Kiev|Le Dniepr
Lisbonne|Le Tage
Séville|Le Guadalquivir
Dublin|La Liffey
Le Caire|Le Nil
Khartoum|Le Nil
Bagdad|Le Tigre
Varanasi|Le Gange
Agra|La Yamuna
Shanghai|Le Huangpu
Wuhan|Le Yangtsé
Séoul|Le Han
Bangkok|Le Chao Phraya
Phnom Penh|Le Mékong
La Nouvelle-Orléans|Le Mississippi
Washington|Le Potomac
New York|L’Hudson
Montréal|Le Saint-Laurent
Manaus|Le rio Negro
Kinshasa|Le Congo
Bamako|Le Niger`)},
{id:'bat',th:'histoire',n:'Grandes batailles',d:'Qui a gagné, et contre qui ?',a:'Quelle est l’issue de cette bataille : {} ?',b:'De quelle bataille s’agit-il ? {}',r:rows(`
Marathon, 490 av. J.-C.|Athènes repousse les Perses
Salamine, 480 av. J.-C.|La flotte grecque écrase celle de Xerxès
Gaugamèles, 331 av. J.-C.|Alexandre le Grand bat Darius III
Cannes, 216 av. J.-C.|Hannibal encercle et détruit une armée romaine
Alésia, 52 av. J.-C.|César fait capituler Vercingétorix
Actium, 31 av. J.-C.|Octave bat Antoine et Cléopâtre
Poitiers, 732|Charles Martel arrête une armée omeyyade
Hastings, 1066|Guillaume de Normandie bat le roi Harold
Hattin, 1187|Saladin écrase les croisés
Bouvines, 1214|Philippe Auguste bat une coalition
Azincourt, 1415|Les archers anglais déciment la chevalerie française
Orléans, 1429|Jeanne d’Arc aide à lever un siège anglais
Marignan, 1515|François Ier bat les Suisses près de Milan
Lépante, 1571|Une ligue chrétienne bat la flotte ottomane
Rocroi, 1643|Le futur Grand Condé bat les Espagnols
Valmy, 1792|L’armée de la Révolution fait reculer les Prussiens
Trafalgar, 1805|Nelson détruit la flotte franco-espagnole et meurt au combat
Austerlitz, 1805|Napoléon bat les Russes et les Autrichiens
Waterloo, 1815|Wellington et Blücher battent Napoléon
Gettysburg, 1863|Le Nord arrête l’armée sudiste de Lee
Sedan, 1870|Napoléon III est capturé par les Prussiens
Tsushima, 1905|Le Japon anéantit la flotte russe
La Marne, 1914|Les Français et les Anglais arrêtent les Allemands près de Paris
Verdun, 1916|Les Français tiennent dix mois face aux Allemands
Midway, 1942|Les Américains coulent quatre porte-avions japonais
El-Alamein, 1942|Montgomery fait reculer Rommel en Égypte
Stalingrad, 1943|Une armée allemande encerclée capitule
Koursk, 1943|Les Soviétiques gagnent une gigantesque bataille de chars
Diên Biên Phu, 1954|Le Viêt-minh bat l’armée française`)},
{id:'reg',th:'cuisine',n:'La France dans l’assiette',d:'Chaque région et sa spécialité',a:'De quelle région vient surtout cette spécialité : {} ?',b:'Quelle spécialité vient de cette région : {} ?',r:rows(`
Choucroute garnie|Alsace
Flammekueche|Alsace
Kouign-amann|Bretagne
Far|Bretagne
Galette de sarrasin|Bretagne
Bouillabaisse|Provence
Ratatouille|Nice et la Provence
Socca|Nice et la Provence
Cassoulet|Languedoc
Tielle|Languedoc
Aligot|Aubrac
Truffade|Auvergne
Pounti aux pruneaux|Auvergne
Bœuf bourguignon|Bourgogne
Gougères|Bourgogne
Œufs en meurette|Bourgogne
Quenelle de brochet|Lyon
Tablier de sapeur|Lyon
Quiche|Lorraine
Baba au rhum|Lorraine
Tartiflette|Savoie
Fondue au beaufort|Savoie
Crozets|Savoie
Gratin de pommes de terre à la crème|Dauphiné
Piperade|Pays basque
Axoa de veau|Pays basque
Gâteau à la cerise noire ou à la crème|Pays basque
Cannelé|Bordeaux
Lamproie à la bordelaise|Bordeaux
Confit de canard|Sud-Ouest
Garbure|Gascogne et Béarn
Carbonade flamande|Nord
Welsh|Nord
Gaufre fourrée à la vergeoise|Nord
Teurgoule|Normandie
Tripes à la mode de Caen|Normandie
Tarte aux pommes et calvados|Normandie
Rillettes|Tours et Le Mans
Tarte Tatin|Sologne
Fiadone au brocciu|Corse
Clafoutis aux cerises|Limousin
Rougail saucisse|La Réunion
Colombo|Antilles`)},
{id:'fro',th:'cuisine',n:'Plateau de fromages',d:'Reconnaître les grands noms',a:'{} : de quel fromage s’agit-il ?',b:'Comment décrire ce fromage : {} ?',r:rows(`
Vache, croûte fleurie, né en Normandie, dans une boîte ronde en bois|Camembert
Vache, large disque de Seine-et-Marne, « roi des fromages »|Brie de Meaux
Brebis, persillé, affiné dans des grottes de l’Aveyron|Roquefort
Vache, pâte pressée cuite du Jura, en grandes meules|Comté
Vache, pâte pressée cuite de Savoie, sans trous|Beaufort
Vache, Savoie, croûte orangée, star de la tartiflette|Reblochon
Vache, Alsace, croûte lavée, odeur puissante|Munster
Vache, Bourgogne, croûte lavée au marc|Époisses
Vache, en forme de cœur, normand|Neufchâtel
Vache, pavé rouge du Nord à l’odeur légendaire|Maroilles
Chèvre, petit cylindre traversé d’une paille|Sainte-maure-de-touraine
Chèvre, pyramide tronquée cendrée|Valençay
Chèvre, tout petit palet du Lot|Rocamadour
Chèvre, crottin rond de la région de Sancerre|Crottin de Chavignol
Vache, coulant, cerclé d’épicéa, vendu en hiver|Mont-d’or
Vache, bande de cendre au milieu|Morbier
Vache, grosse tomme pressée non cuite d’Auvergne|Cantal
Vache, croûte grise, parfum de noisette et de cave, d’Auvergne|Saint-nectaire
Brebis, pâte pressée du Pays basque et du Béarn|Ossau-iraty
Vache, boule orange du Nord|Mimolette
Vache, Italie, très dur, affiné au moins un an|Parmesan
Brebis, Italie, dur et salé, pour la carbonara|Pecorino romano
Vache, Italie, bleu crémeux de Lombardie et du Piémont|Gorgonzola
Brebis et chèvre, Grèce, en saumure|Feta
Vache, Angleterre, bleu à croûte brune|Stilton
Brebis, Espagne, croûte marquée d’un tressage|Manchego
Vache, Suisse, à fondue, sans grands trous|Gruyère`)},
{id:'vin',th:'cuisine',n:'Vins : qui vient d’où ?',d:'Les appellations à situer',a:'Dans quelle région viticole se trouve cette appellation : {} ?',b:'Quelle appellation vient de cette région viticole : {} ?',r:rows(`
Saint-émilion|Bordeaux
Pauillac|Bordeaux
Sauternes|Bordeaux
Gevrey-chambertin|Bourgogne
Chablis|Bourgogne
Meursault|Bourgogne
Pommard|Bourgogne
Morgon|Beaujolais
Moulin-à-vent|Beaujolais
Châteauneuf-du-pape|Vallée du Rhône
Côte-rôtie|Vallée du Rhône
Gigondas|Vallée du Rhône
Sancerre|Loire
Muscadet|Loire
Vouvray|Loire
Chinon|Loire
Bandol|Provence
Cahors|Sud-Ouest
Madiran|Sud-Ouest
Jurançon|Sud-Ouest
Vin jaune d’Arbois|Jura
Riesling grand cru|Alsace
Gewurztraminer|Alsace
Minervois|Languedoc
Pic-saint-loup|Languedoc
Banyuls|Roussillon
Patrimonio|Corse
Barolo|Piémont, en Italie
Chianti|Toscane, en Italie
Rioja|Nord de l’Espagne`)},
{id:'ani',th:'sciences',n:'Animaux extraordinaires',d:'Champions et bizarreries',a:'Quel est l’exploit ou la bizarrerie de cet animal : {} ?',b:'Quel animal est-ce ? {}',r:rows(`
Le guépard|Le plus rapide sur terre, autour de 100 km/h
Le faucon pèlerin|Le plus rapide du monde, à plus de 300 km/h en piqué
La baleine bleue|Le plus gros animal ayant jamais existé
Le colibri|Le seul oiseau capable de voler en marche arrière
L’ornithorynque|Un mammifère à bec qui pond des œufs
Le tardigrade|Survit au gel, au vide et à la sécheresse
L’axolotl|Fait repousser ses pattes perdues
Le caméléon|Bouge ses deux yeux séparément
La girafe|Sept vertèbres au cou, comme nous
Le paresseux|Descend de son arbre environ une fois par semaine
Le requin du Groenland|Vit plusieurs siècles
La méduse Turritopsis|Peut redevenir jeune
La sterne arctique|Vole d’un pôle à l’autre chaque année
Le hérisson|S’enroule en boule de piquants
L’hippocampe|C’est le mâle qui porte les petits
Le castor|Bâtit des barrages et des huttes
La fourmi coupe-feuille|Cultive des champignons sous terre
L’abeille|Danse pour indiquer où sont les fleurs
Le caribou, ou renne|Même les femelles ont des bois
Le chat|Retombe presque toujours sur ses pattes
La crevette-mante|Frappe assez fort pour casser une coquille ou une vitre d’aquarium
L’autruche|Le plus gros œuf du monde, et le plus grand oiseau
Le condor des Andes|Plane des heures presque sans battre des ailes
Le wombat|Fait des crottes en forme de cube
Le manchot empereur|Couve son œuf sur ses pattes, en plein hiver polaire
Le poisson-clown|Peut changer de sexe et vit dans une anémone
Le coelacanthe|Un poisson qu’on croyait disparu avec les dinosaures
L’okapi|Des rayures de zèbre, mais cousin de la girafe`)},
{id:'arc',th:'art',n:'Architectes et bâtiments',d:'Qui a dessiné ça ?',a:'Quel architecte a conçu ce lieu : {} ?',b:'Quel lieu a été conçu par {} ?',img:'Quel architecte a conçu ce bâtiment ?',r:rows(`
La villa Savoye|Le Corbusier|Villa Savoye
La chapelle de Ronchamp|Le Corbusier|Chapelle Notre-Dame-du-Haut de Ronchamp
La maison sur la cascade|Frank Lloyd Wright|Maison sur la cascade
Le musée Guggenheim de Bilbao|Frank Gehry|Musée Guggenheim (Bilbao)
Le Centre Pompidou|Renzo Piano et Richard Rogers|
La pyramide du Louvre|Ieoh Ming Pei|
L’opéra Garnier, à Paris|Charles Garnier|Opéra Garnier
La casa Batlló, à Barcelone|Antoni Gaudí|Casa Batlló
Le pavillon de Barcelone|Ludwig Mies van der Rohe|Pavillon allemand de l'Exposition internationale de Barcelone de 1929
Le bâtiment du Bauhaus, à Dessau|Walter Gropius|
Le congrès national de Brasilia|Oscar Niemeyer|
Le musée juif de Berlin|Daniel Libeskind|
Le Shard, à Londres|Renzo Piano|
Le « Cornichon » de Londres, 30 St Mary Axe|Norman Foster|
Le centre Heydar Aliyev, à Bakou|Zaha Hadid|
Le stade « nid d’oiseau » de Pékin|Herzog et de Meuron|
La Philharmonie de Paris|Jean Nouvel|
L’église de la Lumière, à Osaka|Tadao Ando|
L’opéra de Sydney|Jørn Utzon|
La coupole de la cathédrale de Florence|Filippo Brunelleschi|
La villa Rotonda, près de Vicence|Andrea Palladio|Villa Rotonda
La cathédrale Saint-Paul de Londres|Christopher Wren|Cathédrale Saint-Paul de Londres
La colonnade de la place Saint-Pierre|Le Bernin|Place Saint-Pierre
Les entrées de métro Art nouveau de Paris|Hector Guimard|
La Grande Arche de la Défense|Johan Otto von Spreckelsen|
Le palais idéal, à Hauterives|Le facteur Cheval|Palais idéal
Le musée du quai Branly|Jean Nouvel|
La Maison du Peuple, à Clichy|Jean Prouvé et ses associés|
L’hôtel Tassel, à Bruxelles|Victor Horta|Hôtel Tassel
Le Chrysler Building|William Van Alen|Chrysler Building`)},
{id:'des',th:'art',n:'Icônes du design',d:'Un objet, un nom',a:'Qui a dessiné cet objet : {} ?',b:'Quel objet a été dessiné par {} ?',r:rows(`
La chaise Wassily|Marcel Breuer
La chaise Barcelona|Mies van der Rohe et Lilly Reich
Le fauteuil Lounge Chair et son repose-pieds|Charles et Ray Eames
La chaise Tulipe, au pied unique|Eero Saarinen
Le fauteuil Œuf|Arne Jacobsen
La chaise Panton, tout en plastique|Verner Panton
Le tabouret 60, trois pieds en bouleau|Alvar Aalto
Le presse-agrumes sur trois longues pattes|Philippe Starck
La table basse en verre et bois sculpté|Isamu Noguchi
La lampe Arco, au grand arc et socle de marbre|Achille et Pier Giacomo Castiglioni
La lampe Tizio|Richard Sapper
La table E-1027, réglable en hauteur|Eileen Gray
La chaise Standard|Jean Prouvé
La chaise de bistrot n° 14|Michael Thonet
La chaise rouge et bleue|Gerrit Rietveld
La chaise Wishbone, au dossier en Y|Hans Wegner
Le fauteuil Boule, ouvert comme une bulle|Eero Aarnio
La bibliothèque Carlton, colorée|Ettore Sottsass
Le tabouret Tam Tam|Henry Massonnet
La chaise longue LC4|Le Corbusier, Charlotte Perriand et Pierre Jeanneret
La lampe PH, à plusieurs coupelles|Poul Henningsen
Les radios et calculatrices Braun|Dieter Rams
Le premier iPhone|Jony Ive et son équipe
La lampe articulée Anglepoise|George Carwardine`)},
{id:'pei',th:'art',n:'Peintres et mouvements',d:'Ranger chacun dans sa famille',a:'À quel mouvement rattache-t-on surtout {} ?',b:'Quel peintre rattache-t-on surtout à ce mouvement : {} ?',r:rows(`
Claude Monet|Impressionnisme
Camille Pissarro|Impressionnisme
Pablo Picasso, vers 1910|Cubisme
Georges Braque|Cubisme
Salvador Dalí|Surréalisme
René Magritte|Surréalisme
Max Ernst|Surréalisme
Andy Warhol|Pop art
Roy Lichtenstein|Pop art
Le Caravage|Baroque
Pierre Paul Rubens|Baroque
Eugène Delacroix|Romantisme
Caspar David Friedrich|Romantisme
Gustave Courbet|Réalisme
Jacques-Louis David|Néoclassicisme
Jean-Honoré Fragonard|Rococo
Antoine Watteau|Rococo
Paul Signac|Pointillisme
André Derain|Fauvisme
Maurice de Vlaminck|Fauvisme
Ernst Ludwig Kirchner|Expressionnisme
Umberto Boccioni|Futurisme
Marcel Duchamp|Dadaïsme
Francis Picabia|Dadaïsme
Jackson Pollock|Expressionnisme abstrait
Mark Rothko|Expressionnisme abstrait
Kasimir Malevitch|Suprématisme
Piet Mondrian|De Stijl, ou néoplasticisme
Victor Vasarely|Op art
Raphaël|Renaissance
Sandro Botticelli|Renaissance
Gustav Klimt|Sécession viennoise
Pontormo|Maniérisme
Maurice Denis|Nabis
Frank Stella|Minimalisme`)},
{id:'exp',th:'plus',n:'Expressions françaises',d:'Ce qu’on dit vraiment',a:'Que veut dire « {} » ?',b:'Quelle expression veut dire ceci : {} ?',r:rows(`
Avoir le melon|Se croire supérieur
Poser un lapin|Ne pas venir à un rendez-vous
Tirer les vers du nez|Faire parler quelqu’un habilement
Se mettre sur son trente et un|S’habiller avec élégance
Battre son plein|Être à son moment le plus fort
Être au four et au moulin|Vouloir être partout à la fois
Faire la grasse matinée|Se lever tard
Avoir un poil dans la main|Être très paresseux
Mettre les pieds dans le plat|Aborder un sujet délicat sans tact
Passer du coq à l’âne|Changer brusquement de sujet
Se faire l’avocat du diable|Défendre l’avis contraire pour débattre
Tomber dans le panneau|Se laisser piéger
Couper les cheveux en quatre|Être trop pointilleux
Une victoire à la Pyrrhus|Gagner au prix de pertes énormes
Franchir le Rubicon|Prendre une décision sans retour
Un travail de Titan|Une tâche immense
Une épée de Damoclès|Un danger qui menace en permanence
Ouvrir la boîte de Pandore|Déclencher une suite de malheurs
Le talon d’Achille|Le point faible
Se croire sorti de la cuisse de Jupiter|Se croire d’une origine exceptionnelle
Tomber de Charybde en Scylla|Aller de mal en pis
Une réponse de Normand|Une réponse qui ne dit ni oui ni non
Un coup de Trafalgar|Une catastrophe soudaine
Un cheval de Troie|Un ennemi introduit par ruse
Être limogé|Perdre son poste sur décision d’en haut
Filer à l’anglaise|Partir sans se faire remarquer
Payer rubis sur l’ongle|Payer tout, tout de suite
Vendre la mèche|Révéler un secret
Avoir du pain sur la planche|Avoir beaucoup de travail devant soi
Mettre la puce à l’oreille|Éveiller les soupçons
Jeter l’éponge|Abandonner
Donner sa langue au chat|Renoncer à deviner
Ménager la chèvre et le chou|Ne vouloir fâcher aucun des deux camps
Faire long feu|Échouer, ne pas aboutir
Avoir voix au chapitre|Avoir le droit de donner son avis
Tenir la dragée haute|Résister, faire sentir son pouvoir
Noyer le poisson|Embrouiller pour éviter de répondre
Avoir maille à partir|Avoir un différend avec quelqu’un
Au temps pour moi|Je reconnais mon erreur
Découvrir le pot aux roses|Mettre au jour ce qui était caché`)},
{id:'rac',th:'plus',n:'Racines grecques et latines',d:'Deviner un mot qu’on n’a jamais vu',a:'Que veut dire la racine « {} » ?',b:'Quelle racine veut dire ceci : {} ?',r:rows(`
Démo-, comme démocratie|Peuple
-cratie, comme démocratie|Pouvoir
Chrono-, comme chronomètre|Temps
Géo-, comme géologie|Terre
Hydro-, comme hydraulique|Eau, en grec
Aqua-, comme aquarium|Eau, en latin
Pyro-, comme pyromane|Feu
Bio-, comme biologie|Vie
Thanato-, comme thanatologie|Mort
Anthropo-, comme anthropologie|Être humain
Miso-, comme misogyne|Haine
Phil-, comme philosophie|Amour, ami
-phobie, comme claustrophobie|Peur
Poly-, comme polyglotte|Plusieurs
Mono-, comme monologue|Un seul
Omni-, comme omnivore|Tout
-vore, comme carnivore|Qui mange
Cardio-, comme cardiologue|Cœur
Hépato-, comme hépatite|Foie
Néphro-, comme néphrologue|Rein
Derm-, comme dermatologue|Peau
Ostéo-, comme ostéopathe|Os
Céphal-, comme céphalée|Tête
Rhino-, comme rhinocéros|Nez
Podo-, comme podologue|Pied
Dactylo-, comme dactylographie|Doigt
Ophtalmo-, comme ophtalmologue|Œil
Oto-, comme otite|Oreille
Photo-, comme photographie|Lumière
Hélio-, comme héliocentrique|Soleil
Séléno-, comme sélénite|Lune
Cosmo-, comme cosmonaute|Univers
Topo-, comme topographie|Lieu
Xéno-, comme xénophobie|Étranger
Ortho-, comme orthographe|Droit, correct
Pseudo-, comme pseudonyme|Faux
Néo-, comme néologisme|Nouveau
Paléo-, comme paléontologie|Ancien
Macro-, comme macroéconomie|Grand
Micro-, comme microscope|Petit
Auto-, comme autonome|Soi-même
Hétéro-, comme hétéroclite|Autre, différent
Homo-, comme homonyme|Semblable
Hypo-, comme hypothermie|En dessous, trop peu
Hyper-, comme hypertension|Au-dessus, trop
-cide, comme insecticide|Qui tue
-algie, comme névralgie|Douleur
Patho-, comme pathologie|Maladie
Biblio-, comme bibliothèque|Livre
Graph-, comme calligraphie|Écrire
Cali-, comme calligraphie|Beau
Équi-, comme équilibre|Égal
Igni-, comme ignifugé|Feu, en latin
Noct-, comme noctambule|Nuit`)},
{id:'cit',th:'plus',n:'Qui a dit ça ?',d:'Phrases célèbres, vraies ou attribuées',a:'À qui attribue-t-on cette phrase : {} ?',b:'Quelle phrase attribue-t-on à {} ?',r:rows(`
« Veni, vidi, vici »|Jules César
« Eurêka ! »|Archimède
« Et pourtant, elle tourne »|Galilée
« L’État, c’est moi »|Louis XIV
« L’enfer, c’est les autres »|Jean-Paul Sartre
« Un petit pas pour l’homme, un bond de géant pour l’humanité »|Neil Armstrong
« Ich bin ein Berliner »|John F. Kennedy
« I have a dream »|Martin Luther King
« Je vous ai compris »|Charles de Gaulle
« Du sang, du labeur, des larmes et de la sueur »|Winston Churchill
« Il faut cultiver notre jardin »|Voltaire
« Science sans conscience n’est que ruine de l’âme »|Rabelais
« Le cœur a ses raisons que la raison ne connaît point »|Blaise Pascal
« Être ou ne pas être »|Hamlet, de Shakespeare
« J’accuse… ! »|Émile Zola
« Après moi, le déluge »|Louis XV ou Madame de Pompadour
« La religion est l’opium du peuple »|Karl Marx
« Dieu ne joue pas aux dés »|Albert Einstein
« De l’audace, encore de l’audace, toujours de l’audace »|Danton
« L’essentiel est invisible pour les yeux »|Le Petit Prince, de Saint-Exupéry
« La propriété, c’est le vol »|Proudhon
« Ceci tuera cela »|Victor Hugo
« Rien n’est permanent, sauf le changement »|Héraclite
« À l’avenir, chacun aura son quart d’heure de célébrité »|Andy Warhol
« Paris outragé ! Paris brisé ! Paris martyrisé ! mais Paris libéré ! »|Charles de Gaulle`)},
{id:'sig',th:'actu',n:'Sigles du journal',d:'Les lettres qu’on lit sans les comprendre',a:'Que désigne le sigle {} ?',b:'Quel sigle désigne ceci : {} ?',r:rows(`
OTAN|Alliance militaire née en 1949
ONU|Organisation de presque tous les pays du monde
OMS|Agence mondiale de la santé
OMC|Organisation qui fixe les règles du commerce
FMI|Prêteur des États en crise
OPEP|Club de pays exportateurs de pétrole
BCE|Banque centrale de la zone euro
CPI|Tribunal qui juge des personnes pour crimes de guerre
CIJ|Tribunal qui juge les litiges entre États
GIEC|Experts qui font le bilan des études sur le climat
COP|Réunion annuelle des pays sur le climat
AIEA|Agence de contrôle du nucléaire
UNESCO|Culture, science, éducation et patrimoine mondial
UNICEF|Agence de l’ONU pour l’enfance
HCR|Agence de l’ONU pour les réfugiés
CNIL|Gardienne des données personnelles en France
Insee|Statistiques officielles de la France
CNRS|Grand organisme de recherche français
CGT|Un des grands syndicats français
Medef|Principale organisation patronale française
SMIC|Salaire minimum en France
RSA|Revenu minimum pour les personnes sans ressources
CDI|Contrat de travail sans date de fin
PIB|Richesse produite en un an
TVA|Taxe payée sur chaque achat
IVG|Interruption volontaire de grossesse
ESA|Agence spatiale européenne
NASA|Agence spatiale américaine
DGSE|Renseignement extérieur français
DGSI|Renseignement intérieur français
FBI|Police fédérale américaine
CIA|Renseignement extérieur américain
ZAD|Lieu occupé par des opposants à un grand projet
QPC|Contestation d’une loi devant le Conseil constitutionnel`)},
{id:'inv',th:'tech',n:'Inventions et inventeurs',d:'À qui doit-on quoi ?',a:'À qui associe-t-on cette invention : {} ?',b:'Quelle invention associe-t-on à {} ?',r:rows(`
Le paratonnerre|Benjamin Franklin
La machine à calculer, la Pascaline|Blaise Pascal
La photographie|Nicéphore Niépce
La machine à coudre|Barthélemy Thimonnier
Le code Morse|Samuel Morse
La poubelle|Eugène Poubelle
Le stylo à bille|László Bíró
La fermeture éclair moderne|Gideon Sundbäck
Le Velcro|George de Mestral
Le micro-ondes|Percy Spencer
Le moteur diesel|Rudolf Diesel
L’automobile à essence brevetée en 1886|Carl Benz
Le pneu gonflable pour vélo|John Boyd Dunlop
La radio sans fil commerciale|Guglielmo Marconi
Les essuie-glaces|Mary Anderson
Le Kevlar|Stephanie Kwolek
L’étalement de fréquence, ancêtre du wifi|Hedy Lamarr et George Antheil
La carte à puce|Roland Moreno
La souris d’ordinateur|Douglas Engelbart
Le premier compilateur|Grace Hopper
Le QR code|Masahiro Hara
Le Rubik’s Cube|Ernő Rubik
Le Monopoly, à l’origine|Lizzie Magie
La conserve alimentaire|Nicolas Appert
La pasteurisation|Louis Pasteur
L’ascenseur de sécurité|Elisha Otis
Le scaphandre autonome|Jacques-Yves Cousteau et Émile Gagnan
La cocotte-minute, à l’origine|Denis Papin`)},
{id:'pol',th:'plus',n:'Prix Nobel à connaître',d:'Pour quoi l’ont-ils eu ?',a:'Que retenir du Nobel de {} ?',b:'Quel prix Nobel est-ce ? {}',r:rows(`
Marie Curie|Deux Nobel, en physique puis en chimie
Albert Einstein|L’effet photoélectrique, et non la relativité
Alexander Fleming, Florey et Chain|La pénicilline
Watson, Crick et Wilkins|La structure de l’ADN
Martin Luther King|La lutte non violente pour les droits civiques
Mère Teresa|L’aide aux plus pauvres de Calcutta
Nelson Mandela et Frederik de Klerk|La fin de l’apartheid
Malala Yousafzai|Le droit des filles à l’école, à 17 ans
Barack Obama|La diplomatie internationale, dès sa première année de mandat
Albert Camus|Son œuvre littéraire, en 1957
Jean-Paul Sartre|Un Nobel de littérature qu’il a refusé
Annie Ernaux|Ses récits de mémoire personnelle et sociale
Bob Dylan|La poésie de ses chansons
Esther Duflo|Tester sur le terrain la lutte contre la pauvreté
Emmanuelle Charpentier et Jennifer Doudna|Les ciseaux génétiques CRISPR
Françoise Barré-Sinoussi et Luc Montagnier|La découverte du virus du sida
Muhammad Yunus|Le microcrédit
Médecins sans frontières|Son action humanitaire, en 1999
Katalin Karikó et Drew Weissman|L’ARN messager
Anne L’Huillier, Pierre Agostini et Ferenc Krausz|Des éclairs de lumière ultra-courts`)}
);
