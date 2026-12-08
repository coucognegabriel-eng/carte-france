// Régions et départements. Pour corriger ou ajouter un texte : modifier ce fichier, c'est tout.
// villes : [nom, latitude, longitude, ce qu'il faut retenir]
window.REGIONS = {
 "11": { nom:"Île-de-France", chef:"Paris", accroche:"La capitale de la gastronomie et le plus grand marché de gros du monde, Rungis.",
  villes:[["Paris",48.857,2.352,"Capitale : palaces, grandes tables, naissance du restaurant au XVIIIe siècle."],["Versailles",48.804,2.134,"Château et Potager du Roi."],["Meaux",48.961,2.879,"Cathédrale et vieille ville épiscopale."],["Provins",48.559,3.299,"Cité médiévale classée à l'UNESCO, connue pour ses roses."],["Fontainebleau",48.405,2.702,"Château et forêt."]],
  plats:["Soupe à l'oignon gratinée","Jambon de Paris","Navarin d'agneau","Paris-brest","Saint-honoré","Opéra"],
  produits:["Brie de Meaux et brie de Melun (AOP)","Champignon de Paris","Asperge d'Argenteuil","Menthe poivrée de Milly","Moutarde de Meaux","Confiture et miel de rose de Provins"],
  savais:"Le paris-brest a la forme d'une roue : il célèbre la course cycliste Paris-Brest-Paris." },
 "24": { nom:"Centre-Val de Loire", chef:"Orléans", accroche:"Le jardin de la France : châteaux, fromages de chèvre et vins de Loire.",
  villes:[["Orléans",47.903,1.909,"Chef-lieu, la ville de Jeanne d'Arc."],["Tours",47.394,0.688,"Porte des châteaux de la Loire."],["Bourges",47.081,2.399,"Cathédrale et vieux quartiers."],["Chartres",48.447,1.489,"Célèbre cathédrale aux vitraux bleus."],["Blois",47.586,1.336,"Château royal."]],
  plats:["Tarte Tatin","Rillons et rillettes de Tours","Géline de Touraine","Pithiviers","Pâté de Chartres","Forestines de Bourges (bonbons)"],
  produits:["Crottin de Chavignol, Valençay, Selles-sur-Cher, Sainte-Maure (AOP)","Lentille verte du Berry","Safran du Gâtinais","Vinaigre d'Orléans","Chocolat de Blois"],
  savais:"La tarte Tatin serait née à Lamotte-Beuvron, en Sologne, dans l'hôtel des sœurs Tatin." },
 "27": { nom:"Bourgogne-Franche-Comté", chef:"Dijon", accroche:"Deux terres de grands goûts : les vins de Bourgogne, le Comté et le vin jaune du Jura.",
  villes:[["Dijon",47.322,5.041,"Chef-lieu, Cité de la gastronomie et du vin."],["Besançon",47.238,6.024,"Capitale de la Franche-Comté et de l'horlogerie."],["Beaune",47.025,4.840,"Hospices de Beaune et leur vente aux enchères de vins."],["Arbois",46.903,5.774,"Vins du Jura ; la ville de Louis Pasteur."],["Poligny",46.837,5.707,"Capitale du Comté."],["Mâcon",46.306,4.828,"Vins blancs du Mâconnais."]],
  plats:["Bœuf bourguignon","Œufs en meurette","Coq au vin jaune et aux morilles","Jambon persillé","Gougères","Saucisse de Morteau"],
  produits:["Comté, Morbier, Mont d'Or, Époisses (AOP)","Saucisses de Morteau et de Montbéliard (IGP)","Volaille de Bresse","Moutarde de Bourgogne","Cancoillotte","Crème de cassis de Dijon"],
  savais:"Il faut environ 400 litres de lait pour fabriquer une seule meule de Comté." },
 "28": { nom:"Normandie", chef:"Rouen", accroche:"Pommes, crème, beurre et fromages : la Normandie est généreuse.",
  villes:[["Rouen",49.443,1.099,"Chef-lieu, la ville aux cent clochers."],["Caen",49.183,-0.371,"La ville de Guillaume le Conquérant."],["Le Havre",49.494,0.108,"Grand port, ville reconstruite classée à l'UNESCO."],["Deauville",49.357,0.075,"Station balnéaire chic."],["Isigny-sur-Mer",49.320,-1.100,"Au bord de la baie des Veys, en plein bocage."],["Le Mont-Saint-Michel",48.636,-1.511,"Abbaye au milieu de la baie."]],
  plats:["Tripes à la mode de Caen","Sole normande","Canard à la rouennaise","Teurgoule","Tarte aux pommes normande","Omelette du Mont-Saint-Michel"],
  produits:["Camembert, Livarot, Pont-l'Évêque, Neufchâtel (AOP)","Beurre et crème d'Isigny","Cidre, pommeau et calvados","Coquille Saint-Jacques","Agneau de pré-salé"],
  savais:"Le « trou normand » est un verre de calvados (ou un sorbet au calvados) servi au milieu du repas." },
 "32": { nom:"Hauts-de-France", chef:"Lille", accroche:"Le Nord réchauffe : bière, carbonade, maroilles et gaufres.",
  villes:[["Lille",50.629,3.057,"Chef-lieu, célèbre pour sa grande braderie."],["Amiens",49.894,2.296,"Grande cathédrale gothique."],["Boulogne-sur-Mer",50.725,1.614,"Premier port de pêche français."],["Calais",50.951,1.859,"Porte vers l'Angleterre."],["Cambrai",50.176,3.235,"Ville d'art au riche passé textile."],["Chantilly",49.194,2.471,"Château et courses de chevaux."]],
  plats:["Carbonade flamande","Potjevleesch","Welsh","Ficelle picarde","Tarte au maroilles","Moules-frites","Gaufres fourrées","Macarons d'Amiens","Bêtises de Cambrai","Crème chantilly"],
  produits:["Maroilles (AOP)","Hareng et maquereau","Endive","Bières du Nord","Genièvre"],
  savais:"Les bêtises de Cambrai seraient nées de l'erreur d'un apprenti confiseur." },
 "44": { nom:"Grand Est", chef:"Strasbourg", accroche:"Alsace, Lorraine, Champagne et Ardenne : choucroute, quiche et bulles.",
  villes:[["Strasbourg",48.573,7.752,"Chef-lieu, Parlement européen, marché de Noël."],["Reims",49.258,4.032,"Cathédrale des sacres et maisons de champagne."],["Metz",49.119,6.176,"Cathédrale aux immenses vitraux."],["Nancy",48.692,6.184,"Place Stanislas et Art nouveau."],["Colmar",48.079,7.358,"Capitale des vins d'Alsace."],["Troyes",48.297,4.074,"Maisons à pans de bois."],["Épernay",49.042,3.960,"L'avenue de Champagne et ses caves."]],
  plats:["Choucroute garnie","Baeckeoffe","Flammekueche","Quiche lorraine","Andouillette de Troyes","Kouglof","Biscuit rose de Reims","Bergamotes et macarons de Nancy"],
  produits:["Munster, Chaource, Langres (AOP)","Champagne","Mirabelle de Lorraine","Madeleine de Commercy"],
  savais:"La vraie quiche lorraine ne contient pas de fromage : appareil à crème et œufs, avec lard." },
 "52": { nom:"Pays de la Loire", chef:"Nantes", accroche:"Entre Loire et océan : sel de Guérande, beurre blanc et muscadet.",
  villes:[["Nantes",47.218,-1.554,"Chef-lieu, château des ducs de Bretagne."],["Angers",47.478,-0.563,"Château et vins d'Anjou."],["Le Mans",48.008,0.199,"Vieille ville et course des 24 Heures."],["Saumur",47.260,-0.077,"Château, vins effervescents, Cadre noir."],["Guérande",47.328,-2.429,"Marais salants."],["La Roche-sur-Yon",46.670,-1.426,"Chef-lieu de la Vendée."]],
  plats:["Poisson au beurre blanc","Rillettes du Mans","Mogettes de Vendée","Gâteau nantais","Fouace","Petit-beurre nantais"],
  produits:["Sel et fleur de sel de Guérande","Volailles de Loué","Canard de Challans","Muscadet","Cointreau (Angers)","Champignons de Saumur"],
  savais:"Le beurre blanc nantais est une émulsion de beurre dans une réduction d'échalotes, vinaigre et vin blanc." },
 "53": { nom:"Bretagne", chef:"Rennes", accroche:"La mer et le sarrasin : galettes, fruits de mer et beurre salé.",
  villes:[["Rennes",48.117,-1.678,"Chef-lieu, grand marché des Lices."],["Brest",48.390,-4.486,"Port militaire."],["Quimper",47.996,-4.102,"Faïence et cathédrale."],["Saint-Malo",48.649,-2.026,"Cité corsaire."],["Cancale",48.676,-1.852,"Port de la baie du Mont-Saint-Michel."],["Vannes",47.658,-2.760,"Golfe du Morbihan."]],
  plats:["Galette de sarrasin","Crêpes","Kouign-amann","Far breton","Cotriade (soupe de poissons)","Kig ha farz","Crêpes dentelle de Quimper"],
  produits:["Artichaut camus","Coco de Paimpol (AOP)","Oignon de Roscoff (AOP)","Andouille de Guémené","Beurre salé","Huîtres de Cancale"],
  savais:"Kouign-amann signifie en breton « gâteau au beurre »." },
 "75": { nom:"Nouvelle-Aquitaine", chef:"Bordeaux", accroche:"La plus vaste région : vins de Bordeaux, foie gras, truffe, huîtres et piment d'Espelette.",
  villes:[["Bordeaux",44.838,-0.579,"Chef-lieu : grand vignoble et Cité du vin."],["Limoges",45.834,1.261,"Porcelaine et émaux."],["Poitiers",46.580,0.340,"Églises romanes ; le Futuroscope est tout proche."],["La Rochelle",46.160,-1.151,"Vieux port et ses tours."],["Bayonne",43.493,-1.475,"Vieille ville basque et grandes fêtes d'été."],["Pau",43.295,-0.370,"Ville natale d'Henri IV."],["Périgueux",45.184,0.721,"Cathédrale Saint-Front."],["Cognac",45.696,-0.329,"Eau-de-vie mondialement connue."]],
  plats:["Magret et confit de canard","Entrecôte à la bordelaise","Lamproie à la bordelaise","Piperade","Axoa","Canelé","Clafoutis","Broyé du Poitou","Mouclade","Poule au pot"],
  produits:["Piment d'Espelette (AOP)","Huîtres d'Arcachon et de Marennes-Oléron","Jambon de Bayonne","Pruneau d'Agen","Beurre Charentes-Poitou","Chabichou du Poitou, Ossau-Iraty","Chocolat de Bayonne","Truffe et foie gras du Périgord","Viande limousine"],
  savais:"Le clafoutis traditionnel du Limousin garde les noyaux des cerises : ils parfument la pâte." },
 "76": { nom:"Occitanie", chef:"Toulouse", accroche:"Cassoulet, roquefort, aligot et soleil, des Pyrénées à la Méditerranée.",
  villes:[["Toulouse",43.605,1.444,"Chef-lieu, la « ville rose », capitale de l'aéronautique."],["Montpellier",43.611,3.877,"Métropole méditerranéenne."],["Nîmes",43.837,4.360,"Arènes et Maison carrée."],["Perpignan",42.699,2.895,"Capitale du Roussillon."],["Castelnaudary",43.318,1.953,"Port sur le canal du Midi."],["Roquefort-sur-Soulzon",43.977,2.990,"Village aux caves creusées sous le Combalou."],["Sète",43.404,3.697,"Port de pêche et canaux."],["Albi",43.929,2.148,"La cité rouge."]],
  plats:["Cassoulet","Aligot","Brandade de Nîmes","Tielle sétoise","Garbure","Gâteau à la broche","Saucisse de Toulouse"],
  produits:["Roquefort, Rocamadour, Laguiole, Pélardon (AOP)","Ail rose de Lautrec","Agneau du Quercy","Anchois de Collioure","Armagnac","Violette de Toulouse"],
  savais:"L'aligot, purée à la tome fraîche, doit « filer » en longs rubans quand on le travaille." },
 "84": { nom:"Auvergne-Rhône-Alpes", chef:"Lyon", accroche:"Des bouchons lyonnais aux alpages : la région aux nombreux fromages AOP.",
  villes:[["Lyon",45.764,4.836,"Chef-lieu : ses restaurants « bouchons » et Paul Bocuse."],["Grenoble",45.188,5.724,"La capitale des Alpes."],["Clermont-Ferrand",45.777,3.087,"Capitale de l'Auvergne."],["Saint-Étienne",45.440,4.387,"Ancienne cité industrielle, design."],["Annecy",45.899,6.129,"Lac et vieille ville aux canaux."],["Valence",44.933,4.892,"La famille Pic, cuisine étoilée."],["Montélimar",44.558,4.751,"La porte de la Provence."],["Le Puy-en-Velay",45.043,3.885,"Départ d'un chemin de Saint-Jacques."]],
  plats:["Quenelle sauce Nantua","Gratin dauphinois (sans fromage)","Tartiflette","Fondue savoyarde","Potée auvergnate","Truffade","Tarte à la praline"],
  produits:["Beaufort, Reblochon, Saint-Nectaire, Cantal (AOP)","Lentille verte du Puy","Noix de Grenoble","Volaille de Bresse","Nougat de Montélimar","Verveine du Velay"],
  savais:"La tartiflette, popularisée dans les années 1980, a aidé à faire connaître encore plus le reblochon." },
 "93": { nom:"Provence-Alpes-Côte d'Azur", chef:"Marseille", accroche:"Huile d'olive, herbes, poissons : la cuisine du soleil.",
  villes:[["Marseille",43.296,5.370,"Chef-lieu et grand port méditerranéen."],["Nice",43.710,7.262,"La promenade des Anglais."],["Aix-en-Provence",43.530,5.447,"Fontaines et cours Mirabeau."],["Avignon",43.949,4.806,"Palais des Papes."],["Toulon",43.124,5.928,"Grand port militaire."],["Gap",44.559,6.079,"Porte des Alpes du Sud."],["Menton",43.775,7.500,"Ville-jardin à la frontière italienne."]],
  plats:["Bouillabaisse","Daube provençale","Ratatouille","Pissaladière","Aïoli","Les treize desserts de Noël","Salade niçoise","Socca","Calissons d'Aix","Navettes de Marseille"],
  produits:["Huile d'olive de Provence","Riz de Camargue","Agneau de Sisteron","Melon de Cavaillon","Banon, Brousse du Rove (AOP)","Pastis","Citron de Menton"],
  savais:"À Noël, la table provençale présente treize desserts, évoquant le Christ et les douze apôtres." },
 "94": { nom:"Corse", chef:"Ajaccio", accroche:"L'île de beauté : charcuterie, châtaigne et brocciu.",
  villes:[["Ajaccio",41.919,8.739,"Chef-lieu, ville natale de Napoléon."],["Bastia",42.697,9.451,"Grand port du nord."],["Corte",42.306,9.150,"Cœur historique et université."],["Calvi",42.567,8.757,"Citadelle."],["Bonifacio",41.387,9.159,"Falaises blanches."]],
  plats:["Civet de sanglier","Cannelloni au brocciu","Fiadone","Pulenta de châtaigne","Soupe corse"],
  produits:["Brocciu (AOP)","Coppa, lonzu, prisuttu (AOP)","Farine de châtaigne","Clémentine de Corse","Miel de Corse"],
  savais:"Le brocciu est fait à partir de petit-lait (lactosérum) de brebis ou de chèvre." }
};

// "code|préfecture|région|à goûter"
window.DEPTS = `01|Bourg-en-Bresse|84|Volaille de Bresse
02|Laon|32|Maroilles de Thiérache
03|Moulins|84|Pâté aux pommes de terre
04|Digne-les-Bains|93|Fromage de Banon
05|Gap|93|Tourtons du Champsaur
06|Nice|93|Socca et pissaladière
07|Privas|84|Châtaigne d'Ardèche
08|Charleville-Mézières|44|Boudin blanc de Rethel
09|Foix|76|Millas
10|Troyes|44|Andouillette
11|Carcassonne|76|Cassoulet de Castelnaudary
12|Rodez|76|Roquefort et aligot
13|Marseille|93|Bouillabaisse
14|Caen|28|Camembert et tripes
15|Aurillac|84|Cantal et salers
16|Angoulême|75|Cognac
17|La Rochelle|75|Huîtres Marennes-Oléron
18|Bourges|24|Crottin de Chavignol
19|Tulle|75|Veau élevé sous la mère
2A|Ajaccio|94|Charcuterie corse
2B|Bastia|94|Vins de Patrimonio
21|Dijon|27|Moutarde et cassis
22|Saint-Brieuc|53|Coquille Saint-Jacques
23|Guéret|75|Gâteau creusois
24|Périgueux|75|Truffe et foie gras
25|Besançon|27|Comté et saucisse de Morteau
26|Valence|84|Ravioles du Dauphiné
27|Évreux|28|Cidre
28|Chartres|24|Pâté de Chartres
29|Quimper|53|Crêpes dentelle
30|Nîmes|76|Brandade de morue
31|Toulouse|76|Saucisse de Toulouse
32|Auch|76|Armagnac
33|Bordeaux|75|Canelé et grands vins
34|Montpellier|76|Huîtres de Bouzigues
35|Rennes|53|Galette-saucisse
36|Châteauroux|24|Valençay
37|Tours|24|Rillons et Sainte-Maure
38|Grenoble|84|Noix de Grenoble
39|Lons-le-Saunier|27|Vin jaune et Comté
40|Mont-de-Marsan|75|Canard et asperge des Landes
41|Blois|24|Selles-sur-Cher
42|Saint-Étienne|84|Fourme de Montbrison
43|Le Puy-en-Velay|84|Lentille verte du Puy
44|Nantes|52|Muscadet et beurre blanc
45|Orléans|24|Vinaigre d'Orléans
46|Cahors|76|Rocamadour et vin de Cahors
47|Agen|75|Pruneau d'Agen
48|Mende|76|Aligot et saucisse d'Aubrac
49|Angers|52|Vins d'Anjou
50|Saint-Lô|28|Agneau de pré-salé
51|Châlons-en-Champagne|44|Champagne
52|Chaumont|44|Fromage de Langres
53|Laval|52|Cidre et fromage d'Entrammes
54|Nancy|44|Bergamote et macaron
55|Bar-le-Duc|44|Madeleine de Commercy
56|Vannes|53|Andouille de Guémené
57|Metz|44|Mirabelle
58|Nevers|27|Pouilly-Fumé
59|Lille|32|Carbonade flamande
60|Beauvais|32|Crème chantilly
61|Alençon|28|Boudin noir de Mortagne
62|Arras|32|Andouillette d'Arras
63|Clermont-Ferrand|84|Saint-Nectaire
64|Pau|75|Jambon de Bayonne et piment d'Espelette
65|Tarbes|76|Haricot tarbais
66|Perpignan|76|Anchois de Collioure
67|Strasbourg|44|Choucroute
68|Colmar|44|Munster et kouglof
69|Lyon|84|Quenelle et beaujolais
70|Vesoul|27|Kirsch de Fougerolles
71|Mâcon|27|Bœuf charolais
72|Le Mans|52|Rillettes
73|Chambéry|84|Beaufort
74|Annecy|84|Reblochon
75|Paris|11|Jambon de Paris
76|Rouen|28|Neufchâtel et canard
77|Melun|11|Brie de Meaux et de Melun
78|Versailles|11|Potager du Roi
79|Niort|75|Angélique confite
80|Amiens|32|Ficelle picarde
81|Albi|76|Ail rose de Lautrec
82|Montauban|76|Chasselas de Moissac
83|Toulon|93|Vins rosés de Provence
84|Avignon|93|Melon de Cavaillon et truffe
85|La Roche-sur-Yon|52|Brioche vendéenne et mogettes
86|Poitiers|75|Broyé du Poitou
87|Limoges|75|Viande limousine
88|Épinal|44|Bonbon des Vosges
89|Auxerre|27|Chablis
90|Belfort|27|Belflore (gâteau)
91|Évry-Courcouronnes|11|Cresson de Méréville
92|Nanterre|11|Vin de Suresnes
93|Bobigny|11|Pêches de Montreuil (historiques)
94|Créteil|11|Marché de Rungis
95|Cergy|11|Poireau et chou de Pontoise`.split("\n").map(l => { const [code, pref, reg, gout] = l.split("|"); return { code, pref, reg, gout }; });
