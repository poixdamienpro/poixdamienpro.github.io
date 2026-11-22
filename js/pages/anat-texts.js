// Textes (FR/EN) des quatre véhicules : nom, rôle et critères de comparaison de chaque famille.
export const TXT = {
 "fr": {
  "doc": "Un annuaire, tous les domaines : satellite, voiture, avion, drone | Buy-inner",
  "ui": {
   "hint": "Survolez ou touchez un équipement · glissez pour tourner",
   "explode": "Éclater",
   "assemble": "Assembler",
   "noGl": "La vue 3D n'est pas disponible sur cet appareil : choisissez un équipement dans la liste.",
   "cmpTitle": "CE QU'ON COMPARE AVANT DE CHOISIR",
   "see": "Voir ces équipements dans le catalogue →",
   "join": "Créer un compte gratuit pour les comparer →",
   "chipsLabel": "Équipements du satellite",
   "figLabel": "Vue éclatée d'un satellite : douze familles d'équipements"
  },
  "v": {
   "sat": {
    "tab": "Satellite",
    "sector": "Secteur : Spatial",
    "lead": "Du panneau solaire à la charge utile : douze familles d'équipements, souvent douze fournisseurs.",
    "fig": "Vue éclatée d'un satellite : douze familles d'équipements",
    "parts": {
     "solar": {
      "name": "Panneaux solaires",
      "role": "Ils transforment la lumière du Soleil en électricité : c'est la seule source d'énergie du satellite.",
      "cmp": [
       "Rendement des cellules et tenue au vieillissement",
       "Mode de déploiement et masse",
       "Héritage de vol et tenue aux radiations"
      ]
     },
     "batt": {
      "name": "Batteries",
      "role": "Elles stockent l'énergie pour les passages dans l'ombre de la Terre, quand les panneaux ne produisent plus rien.",
      "cmp": [
       "Chimie et tenue au cyclage en orbite",
       "Qualification spatiale",
       "Densité d'énergie et masse"
      ]
     },
     "pdu": {
      "name": "Distribution d'énergie",
      "role": "Elle régule la tension venue des panneaux, protège et répartit l'énergie vers chaque équipement.",
      "cmp": [
       "Tension du bus et nombre de sorties",
       "Protections et reprise sur défaut",
       "Durcissement aux radiations"
      ]
     },
     "obc": {
      "name": "Calculateur de bord",
      "role": "Le cerveau du satellite : il exécute le logiciel de vol, commande les équipements et traite la télémétrie.",
      "cmp": [
       "Processeur et tolérance aux radiations",
       "Interfaces disponibles",
       "Héritage de vol et normes appliquées"
      ]
     },
     "mem": {
      "name": "Mémoires",
      "role": "Elles conservent le logiciel de vol et les données de la mission jusqu'à leur transmission au sol.",
      "cmp": [
       "Technologie de mémoire et tenue aux radiations",
       "Capacité adaptée à la mission",
       "Interfaces et vitesse d'accès"
      ]
     },
     "rf": {
      "name": "Communication RF",
      "role": "Transpondeur et antennes : c'est la liaison avec le sol, pour recevoir les ordres et renvoyer les données.",
      "cmp": [
       "Bande de fréquence",
       "Débit et puissance d'émission",
       "Compatibilité avec le segment sol"
      ]
     },
     "pay": {
      "name": "Charge utile",
      "role": "La raison d'être de la mission : instrument optique, capteur ou terminal laser selon l'application.",
      "cmp": [
       "Performance de l'instrument",
       "Masse, volume et consommation",
       "Tenue aux vibrations du lancement"
      ]
     },
     "adcs": {
      "name": "Roues à réaction",
      "role": "Elles orientent le satellite sans consommer de carburant, pour pointer l'instrument ou l'antenne vers la bonne direction.",
      "cmp": [
       "Couple et précision de pointage",
       "Durée de vie et niveau de vibrations",
       "Masse et consommation"
      ]
     },
     "sens": {
      "name": "Capteurs d'attitude",
      "role": "Viseurs d'étoiles et capteurs solaires : ils indiquent au satellite comment il est orienté dans l'espace.",
      "cmp": [
       "Précision et champ de vue",
       "Tenue à la lumière parasite et aux radiations",
       "Interfaces et compatibilité avec le calculateur"
      ]
     },
     "prop": {
      "name": "Propulsion",
      "role": "Elle maintient l'orbite, permet d'éviter une collision et de désorbiter le satellite en fin de vie.",
      "cmp": [
       "Type de propulsion adapté à la mission",
       "Vannes et composants qualifiés",
       "Poussée et impulsion nécessaires"
      ]
     },
     "therm": {
      "name": "Contrôle thermique",
      "role": "Il garde chaque équipement dans sa plage de température, malgré le Soleil direct d'un côté et le froid de l'espace de l'autre.",
      "cmp": [
       "Capacité à évacuer ou conserver la chaleur",
       "Masse ajoutée",
       "Compatibilité avec le vide et les revêtements"
      ]
     },
     "harn": {
      "name": "Câblage et connecteurs",
      "role": "Ils relient tous les équipements : alimentation, données et masse. Une panne de câblage immobilise la mission entière.",
      "cmp": [
       "Qualification pour le vide et le dégazage",
       "Masse et blindage",
       "Connecteurs adaptés aux vibrations"
      ]
     }
    }
   },
   "car": {
    "tab": "Voiture électrique",
    "sector": "Secteur : Véhicules électriques",
    "lead": "De la batterie à la borne de recharge : douze familles d'équipements sur une voiture électrique.",
    "fig": "Vue éclatée d'une voiture électrique",
    "parts": {
     "batt": {
      "name": "Batterie haute tension",
      "role": "Elle stocke l'énergie qui fait avancer la voiture : des modules de cellules assemblés dans un plateau refroidi.",
      "cmp": [
       "Chimie des cellules et durée de vie en cycles",
       "Densité d'énergie et masse du pack",
       "Sécurité thermique et protection mécanique"
      ]
     },
     "bms": {
      "name": "Gestion de batterie (BMS)",
      "role": "Elle surveille chaque module, équilibre les cellules et coupe le courant en cas de défaut.",
      "cmp": [
       "Précision des mesures de tension et de température",
       "Sécurité fonctionnelle",
       "Communication avec le calculateur"
      ]
     },
     "motor": {
      "name": "Moteur de traction",
      "role": "Il transforme l'énergie électrique en couple sur les roues, souvent intégré à un réducteur.",
      "cmp": [
       "Rendement sur l'ensemble du cycle de conduite",
       "Couple, puissance continue et compacité",
       "Refroidissement et bruit"
      ]
     },
     "inv": {
      "name": "Onduleur de traction",
      "role": "Il convertit le courant continu de la batterie en courant alternatif pour piloter le moteur.",
      "cmp": [
       "Rendement et pertes de commutation",
       "Tension et puissance admissibles",
       "Refroidissement et compacité"
      ]
     },
     "obc": {
      "name": "Chargeur embarqué",
      "role": "Il convertit le courant alternatif du réseau pour recharger la batterie.",
      "cmp": [
       "Puissance de charge et rendement",
       "Monophasé ou triphasé, charge bidirectionnelle",
       "Compacité et refroidissement"
      ]
     },
     "dcdc": {
      "name": "Convertisseur DC/DC",
      "role": "Il abaisse la haute tension pour alimenter le réseau de bord 12 V : phares, calculateurs, accessoires.",
      "cmp": [
       "Rendement à faible charge",
       "Isolation galvanique et sécurité",
       "Masse et compacité"
      ]
     },
     "pdu": {
      "name": "Distribution haute tension",
      "role": "Elle répartit l'énergie vers les équipements, avec fusibles et contacteurs de protection.",
      "cmp": [
       "Protections et coupure en cas de défaut",
       "Tension et courant admissibles",
       "Étanchéité et tenue aux vibrations"
      ]
     },
     "ecu": {
      "name": "Calculateur central",
      "role": "Il coordonne la conduite : commandes du moteur, freinage, gestion de l'énergie et diagnostic.",
      "cmp": [
       "Puissance de calcul et interfaces",
       "Sécurité fonctionnelle",
       "Mises à jour logicielles à distance"
      ]
     },
     "adas": {
      "name": "Capteurs d'aide à la conduite",
      "role": "Radar, caméra et lidar : ils perçoivent la route pour le freinage d'urgence et le maintien dans la voie.",
      "cmp": [
       "Portée et champ de vision",
       "Fonctionnement par tous temps",
       "Fusion avec les autres capteurs"
      ]
     },
     "chg": {
      "name": "Borne et prise de recharge",
      "role": "La prise du véhicule et la borne, reliées par un câble, assurent la charge en courant alternatif ou continu.",
      "cmp": [
       "Puissance de charge et protocoles",
       "Robustesse du connecteur et du câble",
       "Communication avec le réseau"
      ]
     },
     "harn": {
      "name": "Câblage haute tension",
      "role": "Les câbles orange acheminent la forte puissance entre batterie, onduleur, chargeur et moteur.",
      "cmp": [
       "Section, blindage et tenue en température",
       "Connecteurs étanches et verrouillés",
       "Masse et rayon de courbure"
      ]
     },
     "therm": {
      "name": "Gestion thermique",
      "role": "Radiateur, ventilateur et circuit de refroidissement gardent batterie, onduleur et moteur à la bonne température.",
      "cmp": [
       "Capacité à évacuer la chaleur",
       "Consommation des pompes et ventilateurs",
       "Compacité et masse"
      ]
     }
    }
   },
   "plane": {
    "tab": "Avion",
    "sector": "Secteur : Aéronautique et défense",
    "lead": "Des calculateurs de vol à l'enregistreur : douze familles d'équipements dans un avion de ligne.",
    "fig": "Vue éclatée d'un avion de ligne",
    "parts": {
     "calc": {
      "name": "Calculateurs de vol",
      "role": "Ils gèrent le pilotage automatique, les commandes de vol et les écrans du cockpit, avec plusieurs unités redondantes.",
      "cmp": [
       "Redondance et sûreté de fonctionnement",
       "Certification aéronautique",
       "Interfaces avioniques"
      ]
     },
     "nav": {
      "name": "Navigation inertielle",
      "role": "Elle donne la position, la vitesse et l'attitude de l'avion, même sans signal satellite.",
      "cmp": [
       "Précision et dérive dans le temps",
       "Temps de mise en route",
       "Masse et consommation"
      ]
     },
     "capt": {
      "name": "Sondes et capteurs",
      "role": "Tubes de Pitot et girouette d'incidence mesurent la vitesse et l'angle de l'avion dans l'air.",
      "cmp": [
       "Précision et dégivrage",
       "Tenue aux conditions extrêmes",
       "Redondance des mesures"
      ]
     },
     "com": {
      "name": "Communication et antennes",
      "role": "Radôme satellite et antennes lames assurent la radio, les données et la connexion à bord.",
      "cmp": [
       "Bandes de fréquence et débit",
       "Couverture et fiabilité du lien",
       "Aérodynamique et masse"
      ]
     },
     "pdu": {
      "name": "Distribution électrique",
      "role": "Elle répartit l'énergie des générateurs vers les équipements, avec protections et reconfiguration automatique.",
      "cmp": [
       "Protections et reprise sur défaut",
       "Courant et tension admissibles",
       "Tenue aux vibrations et à l'altitude"
      ]
     },
     "batt": {
      "name": "Batteries de bord",
      "role": "Elles démarrent le groupe auxiliaire et alimentent les systèmes essentiels en cas de panne.",
      "cmp": [
       "Chimie et sécurité en cas de défaut",
       "Densité d'énergie et masse",
       "Performance à basse température"
      ]
     },
     "therm": {
      "name": "Conditionnement d'air et thermique",
      "role": "Un échangeur régule la température et la pression de la cabine et refroidit l'électronique.",
      "cmp": [
       "Capacité d'échange et efficacité",
       "Masse et encombrement",
       "Fiabilité en exploitation"
      ]
     },
     "vanne": {
      "name": "Vannes de carburant",
      "role": "Elles isolent les réservoirs, orientent le carburant vers les moteurs et permettent son transfert.",
      "cmp": [
       "Étanchéité et résistance au carburant",
       "Temps de commutation",
       "Qualification aéronautique"
      ]
     },
     "act": {
      "name": "Actionneurs de commandes de vol",
      "role": "Ils déplacent les gouvernes (ailerons, volets, dérive) à partir des ordres du pilote ou du pilote automatique.",
      "cmp": [
       "Force, vitesse et précision",
       "Redondance et mode de défaillance",
       "Masse et efficacité énergétique"
      ]
     },
     "motor": {
      "name": "Démarreur-générateur",
      "role": "Machine électrique montée sur le moteur : elle démarre le réacteur puis produit l'électricité de bord.",
      "cmp": [
       "Puissance et rendement",
       "Refroidissement et tenue en température",
       "Masse et fiabilité"
      ]
     },
     "fdr": {
      "name": "Enregistreur de vol",
      "role": "La boîte noire conserve les paramètres de vol et les sons du cockpit pour les enquêtes.",
      "cmp": [
       "Capacité d'enregistrement",
       "Résistance au choc et au feu",
       "Balise de localisation"
      ]
     },
     "harn": {
      "name": "Câblage et connecteurs",
      "role": "Des centaines de kilomètres de câbles relient les équipements : alimentation, données et commandes.",
      "cmp": [
       "Masse et tenue au feu",
       "Connecteurs étanches et verrouillés",
       "Qualification aéronautique"
      ]
     }
    }
   },
   "rocket": {
    "tab": "Lanceur",
    "sector": "Secteur : Spatial · Lanceurs",
    "lead": "Des batteries de bord à la tuyère : douze familles d'équipements dans un lanceur.",
    "fig": "Vue éclatée d'un lanceur spatial",
    "parts": {
     "batt": {
      "name": "Batteries de bord",
      "role": "Elles alimentent l'avionique et les actionneurs pendant les quelques minutes d'un vol, avec de très forts appels de courant.",
      "cmp": [
       "Puissance instantanée",
       "Masse",
       "Tenue aux vibrations du décollage"
      ]
     },
     "pdu": {
      "name": "Distribution d'énergie",
      "role": "Elle répartit l'énergie aux calculateurs, vannes et actionneurs, et coupe en cas de défaut.",
      "cmp": [
       "Protections et reprise sur défaut",
       "Fiabilité sur un vol unique",
       "Masse"
      ]
     },
     "obc": {
      "name": "Calculateur de vol",
      "role": "Il pilote la trajectoire, la séquence de vol et les décisions de sécurité en temps réel.",
      "cmp": [
       "Puissance de calcul et déterminisme",
       "Redondance",
       "Interfaces avec les capteurs et actionneurs"
      ]
     },
     "nav": {
      "name": "Navigation inertielle",
      "role": "Elle mesure l'attitude et l'accélération pour guider le lanceur sur sa trajectoire.",
      "cmp": [
       "Précision et dérive",
       "Tenue aux vibrations et aux chocs",
       "Temps de réponse"
      ]
     },
     "mem": {
      "name": "Enregistreur de données",
      "role": "Il conserve les mesures de vol pour analyser chaque lancement et améliorer le suivant.",
      "cmp": [
       "Capacité et débit",
       "Tenue aux chocs",
       "Récupération des données"
      ]
     },
     "com": {
      "name": "Télémesure et antennes",
      "role": "Elles envoient en continu l'état du lanceur et reçoivent les ordres de sécurité du sol.",
      "cmp": [
       "Débit et portée",
       "Fiabilité du lien",
       "Encombrement et masse"
      ]
     },
     "sens": {
      "name": "Capteurs de pression et de température",
      "role": "Ils surveillent réservoirs, moteurs et structures tout au long du vol.",
      "cmp": [
       "Plage de mesure et précision",
       "Tenue au froid cryogénique",
       "Temps de réponse"
      ]
     },
     "act": {
      "name": "Actionneurs d'orientation",
      "role": "Ils orientent la tuyère pour piloter la poussée et tenir la trajectoire.",
      "cmp": [
       "Force, vitesse et précision",
       "Masse et consommation",
       "Fiabilité"
      ]
     },
     "vanne": {
      "name": "Vannes de propulsion",
      "role": "Elles dosent et coupent l'arrivée d'ergols vers les moteurs, avec des cadences très rapides.",
      "cmp": [
       "Compatibilité avec les ergols et le froid",
       "Temps de réponse",
       "Étanchéité"
      ]
     },
     "motor": {
      "name": "Moteurs de pompes",
      "role": "Sur les moteurs à pompes électriques, un moteur électrique entraîne les pompes d'ergols.",
      "cmp": [
       "Puissance massique",
       "Refroidissement",
       "Vitesse de rotation"
      ]
     },
     "therm": {
      "name": "Protection thermique",
      "role": "Boucliers et isolants protègent la structure et l'électronique de la chaleur du moteur et du frottement.",
      "cmp": [
       "Résistance à la chaleur",
       "Masse",
       "Tenue aux vibrations"
      ]
     },
     "harn": {
      "name": "Câblage et connecteurs",
      "role": "Les harnais relient tous les équipements d'un étage à l'autre, avec des connecteurs qui se séparent en vol.",
      "cmp": [
       "Connecteurs de séparation",
       "Masse",
       "Tenue aux vibrations et à la chaleur"
      ]
     }
    }
   },
   "train": {
    "tab": "Train",
    "sector": "Domaine : Transport ferroviaire",
    "lead": "De la caténaire à la climatisation : douze familles d'équipements dans un train.",
    "fig": "Vue éclatée d'un train électrique",
    "parts": {
     "panto": {
      "name": "Pantographe et captage",
      "role": "Il capte le courant de la caténaire et l'amène à bord du train.",
      "cmp": [
       "Qualité de contact et usure",
       "Tenue au vent et aux vibrations",
       "Isolation haute tension"
      ]
     },
     "conv": {
      "name": "Convertisseur de traction",
      "role": "Il transforme le courant de la ligne en courant adapté aux moteurs, en réglant la vitesse.",
      "cmp": [
       "Rendement et refroidissement",
       "Tension et puissance admissibles",
       "Compacité et masse"
      ]
     },
     "motor": {
      "name": "Moteurs de traction",
      "role": "Placés sur les bogies, ils entraînent les essieux.",
      "cmp": [
       "Puissance continue et rendement",
       "Refroidissement et bruit",
       "Durée de vie et maintenance"
      ]
     },
     "batt": {
      "name": "Batteries embarquées",
      "role": "Elles alimentent les services de bord et permettent de rouler sur de courts trajets sans ligne.",
      "cmp": [
       "Capacité et sécurité",
       "Tenue au cyclage",
       "Tenue en température"
      ]
     },
     "dcdc": {
      "name": "Alimentation auxiliaire",
      "role": "Elle convertit la haute tension en basse tension pour l'éclairage, les portes et les calculateurs.",
      "cmp": [
       "Rendement",
       "Isolation et sécurité",
       "Masse et compacité"
      ]
     },
     "pdu": {
      "name": "Armoire de distribution",
      "role": "Elle répartit l'énergie entre les systèmes, avec fusibles et contacteurs de protection.",
      "cmp": [
       "Protections",
       "Courant et tension admissibles",
       "Tenue aux vibrations"
      ]
     },
     "tcms": {
      "name": "Calculateur de train",
      "role": "Il supervise traction, freinage, portes et diagnostic, et dialogue avec le conducteur.",
      "cmp": [
       "Fiabilité et sécurité fonctionnelle",
       "Interfaces et bus de train",
       "Maintenance prédictive"
      ]
     },
     "com": {
      "name": "Communication et signalisation",
      "role": "Antennes et lecteurs relient le train au sol pour la signalisation, la radio et le suivi.",
      "cmp": [
       "Fiabilité du lien",
       "Compatibilité avec les réseaux ferroviaires",
       "Résistance aux vibrations"
      ]
     },
     "sens": {
      "name": "Capteurs d'essieu",
      "role": "Capteurs de vitesse et accéléromètres surveillent le roulement, le freinage et l'état des boîtes d'essieu.",
      "cmp": [
       "Précision et robustesse",
       "Tenue aux chocs et à la poussière",
       "Interfaces avec le calculateur"
      ]
     },
     "act": {
      "name": "Freinage et portes (actionneurs)",
      "role": "Vérins et vannes commandent le freinage et l'ouverture des portes.",
      "cmp": [
       "Sécurité en cas de défaut",
       "Temps de réponse",
       "Durée de vie en cycles"
      ]
     },
     "therm": {
      "name": "Climatisation",
      "role": "L'unité de toit régule la température et la qualité de l'air pour les voyageurs.",
      "cmp": [
       "Efficacité énergétique",
       "Masse et hauteur",
       "Fiabilité et entretien"
      ]
     },
     "harn": {
      "name": "Câblage et connecteurs",
      "role": "Les câbles de puissance et de données courent sous la caisse et entre les voitures.",
      "cmp": [
       "Tenue au feu",
       "Connecteurs étanches et verrouillés",
       "Souplesse et tenue aux vibrations"
      ]
     }
    }
   },
   "boat": {
    "tab": "Navire",
    "sector": "Secteur : Maritime et offshore",
    "lead": "Des batteries au robot sous-marin : douze familles d'équipements à bord d'un navire.",
    "fig": "Vue éclatée d'un navire électrique-hybride",
    "parts": {
     "batt": {
      "name": "Batteries de propulsion",
      "role": "Elles stockent l'énergie pour la propulsion électrique ou hybride et les services de bord.",
      "cmp": [
       "Chimie et sécurité en cas d'incendie",
       "Densité d'énergie et masse",
       "Tenue au milieu marin"
      ]
     },
     "pdu": {
      "name": "Tableau électrique principal",
      "role": "Il répartit l'énergie entre générateurs, batteries et consommateurs, avec protections et sélectivité.",
      "cmp": [
       "Protections et sélectivité",
       "Courant de court-circuit admissible",
       "Tenue au milieu salin"
      ]
     },
     "plc": {
      "name": "Automates et supervision",
      "role": "Ils pilotent les machines, les pompes et les alarmes, et remontent l'état du navire à la passerelle.",
      "cmp": [
       "Robustesse et plage de température",
       "Redondance",
       "Protocoles de communication"
      ]
     },
     "drive": {
      "name": "Variateurs de fréquence",
      "role": "Ils règlent la vitesse des moteurs de propulsion et des pompes pour économiser l'énergie.",
      "cmp": [
       "Rendement et harmoniques",
       "Refroidissement",
       "Classification maritime"
      ]
     },
     "motor": {
      "name": "Moteur de propulsion",
      "role": "Moteur électrique qui entraîne l'hélice par un arbre : il remplace ou assiste le moteur thermique.",
      "cmp": [
       "Rendement et couple à basse vitesse",
       "Bruit et vibrations",
       "Protection contre l'eau et le sel"
      ]
     },
     "vanne": {
      "name": "Vannes et circuits",
      "role": "Elles isolent et dirigent l'eau, le carburant et l'huile : ballasts, refroidissement, lutte contre l'incendie.",
      "cmp": [
       "Matériaux résistant à l'eau de mer",
       "Étanchéité et pression",
       "Certification de classe"
      ]
     },
     "com": {
      "name": "Radar et communication",
      "role": "Radar, antennes VHF et satellite : ils assurent l'anticollision et la liaison avec la terre.",
      "cmp": [
       "Portée et fiabilité du lien",
       "Résistance aux embruns et au vent",
       "Conformité aux normes maritimes"
      ]
     },
     "nav": {
      "name": "Navigation",
      "role": "Compas, centrale inertielle et GNSS donnent le cap et la position, même par mauvaise visibilité.",
      "cmp": [
       "Précision du cap",
       "Stabilité en mer agitée",
       "Interfaces avec le pilote automatique"
      ]
     },
     "sonar": {
      "name": "Sondeur et capteurs",
      "role": "Les transducteurs sous la coque mesurent la profondeur et détectent obstacles et bancs.",
      "cmp": [
       "Portée et résolution",
       "Étanchéité à la pression",
       "Compatibilité avec les systèmes de bord"
      ]
     },
     "conn": {
      "name": "Connecteurs sous-marins",
      "role": "Ils relient les équipements immergés sans que l'eau n'entre, jusqu'à de grandes profondeurs.",
      "cmp": [
       "Profondeur et pression admissibles",
       "Étanchéité et cycles de connexion",
       "Courant et signaux transmis"
      ]
     },
     "therm": {
      "name": "Refroidissement",
      "role": "Un échangeur à plaques évacue la chaleur des machines vers l'eau de mer.",
      "cmp": [
       "Capacité d'échange",
       "Résistance à la corrosion",
       "Encrassement et entretien"
      ]
     },
     "rov": {
      "name": "Robots et manipulateurs sous-marins",
      "role": "Le robot filoguidé et son bras inspectent et interviennent sous l'eau, pour l'offshore et les ports.",
      "cmp": [
       "Force et précision du bras",
       "Profondeur de travail",
       "Fiabilité du système hydraulique ou électrique"
      ]
     }
    }
   },
   "drone": {
    "tab": "Drone",
    "sector": "Secteur : Aéronautique et défense · Drones",
    "lead": "De la batterie à la caméra : onze familles d'équipements dans un drone.",
    "fig": "Vue éclatée d'un drone",
    "parts": {
     "motor": {
      "name": "Moteurs et hélices",
      "role": "Quatre moteurs sans balais font tourner les hélices : ils fournissent la poussée et pilotent l'orientation.",
      "cmp": [
       "Poussée et rendement",
       "Masse et refroidissement",
       "Durée de vie des roulements"
      ]
     },
     "esc": {
      "name": "Variateurs de vitesse (ESC)",
      "role": "Ils alimentent chaque moteur avec le bon courant, à la bonne cadence.",
      "cmp": [
       "Courant admissible et rendement",
       "Réactivité de la commande",
       "Échauffement et masse"
      ]
     },
     "batt": {
      "name": "Batterie",
      "role": "Une batterie lithium légère fournit toute l'énergie du vol : l'autonomie en dépend.",
      "cmp": [
       "Densité d'énergie",
       "Courant de décharge",
       "Sécurité et durée de vie en cycles"
      ]
     },
     "fc": {
      "name": "Contrôleur de vol",
      "role": "Il stabilise l'appareil des dizaines de fois par seconde à partir des mesures de ses capteurs.",
      "cmp": [
       "Puissance de calcul et fréquence",
       "Capteurs intégrés et interfaces",
       "Logiciel de vol compatible"
      ]
     },
     "ai": {
      "name": "Calculateur embarqué (IA)",
      "role": "Il traite images et données en vol pour détecter, suivre et décider sans liaison avec le sol.",
      "cmp": [
       "Puissance de calcul par watt",
       "Refroidissement et masse",
       "Interfaces caméras et capteurs"
      ]
     },
     "imu": {
      "name": "Navigation (GNSS et inertielle)",
      "role": "Antenne satellite et centrale inertielle donnent la position et l'orientation exactes.",
      "cmp": [
       "Précision de la position",
       "Robustesse aux perturbations",
       "Constellations et fréquences prises en charge"
      ]
     },
     "rf": {
      "name": "Radio et télémétrie",
      "role": "Le récepteur et l'émetteur relient le drone à son pilote et transmettent la vidéo.",
      "cmp": [
       "Portée et fréquence",
       "Latence et fiabilité",
       "Résistance aux brouillages"
      ]
     },
     "cam": {
      "name": "Caméra et nacelle stabilisée",
      "role": "La nacelle à trois axes garde l'image stable pendant les manœuvres du drone.",
      "cmp": [
       "Résolution et qualité de l'optique",
       "Stabilisation et masse",
       "Interfaces et enregistrement"
      ]
     },
     "sens": {
      "name": "Capteurs d'obstacles",
      "role": "Capteurs à ultrasons ou à temps de vol : ils détectent les obstacles pour les éviter.",
      "cmp": [
       "Portée et champ de vision",
       "Tenue à la lumière du jour",
       "Temps de réponse"
      ]
     },
     "pdu": {
      "name": "Distribution d'énergie",
      "role": "La carte répartit la batterie vers les variateurs et les alimentations des électroniques.",
      "cmp": [
       "Courant admissible",
       "Régulateurs intégrés",
       "Masse et connectique"
      ]
     },
     "harn": {
      "name": "Câblage et connecteurs",
      "role": "Les fils de phase et les connecteurs relient moteurs, variateurs et batterie, en limitant masse et pertes.",
      "cmp": [
       "Section et masse",
       "Connecteurs fiables sous vibrations",
       "Souplesse et résistance à l'usure"
      ]
     }
    }
   }
  }
 },
 "en": {
  "doc": "One directory, every field: satellite, car, aircraft, drone | Buy-inner",
  "ui": {
   "hint": "Hover or tap a piece of equipment · drag to rotate",
   "explode": "Explode",
   "assemble": "Assemble",
   "noGl": "3D view is not available on this device: pick a piece of equipment from the list.",
   "cmpTitle": "WHAT YOU COMPARE BEFORE CHOOSING",
   "see": "See this equipment in the catalogue →",
   "join": "Create a free account to compare them →",
   "chipsLabel": "Satellite equipment",
   "figLabel": "Exploded view of a satellite: twelve equipment families"
  },
  "v": {
   "sat": {
    "tab": "Satellite",
    "sector": "Sector: Space",
    "lead": "From the solar panel to the payload: twelve equipment families, often twelve suppliers.",
    "fig": "Exploded view of a satellite: twelve equipment families",
    "parts": {
     "solar": {
      "name": "Solar panels",
      "role": "They turn sunlight into electricity: the satellite's only source of energy.",
      "cmp": [
       "Cell efficiency and ageing behaviour",
       "Deployment method and mass",
       "Flight heritage and radiation tolerance"
      ]
     },
     "batt": {
      "name": "Batteries",
      "role": "They store energy for the passes through Earth's shadow, when the panels produce nothing.",
      "cmp": [
       "Chemistry and in-orbit cycling behaviour",
       "Space qualification",
       "Energy density and mass"
      ]
     },
     "pdu": {
      "name": "Power distribution",
      "role": "It regulates the voltage coming from the panels, then protects and shares the energy between every unit.",
      "cmp": [
       "Bus voltage and number of outputs",
       "Protections and fault recovery",
       "Radiation hardening"
      ]
     },
     "obc": {
      "name": "On-board computer",
      "role": "The satellite's brain: it runs the flight software, commands the equipment and processes telemetry.",
      "cmp": [
       "Processor and radiation tolerance",
       "Available interfaces",
       "Flight heritage and applied standards"
      ]
     },
     "mem": {
      "name": "Memory",
      "role": "It holds the flight software and the mission data until they are sent down to the ground.",
      "cmp": [
       "Memory technology and radiation tolerance",
       "Capacity suited to the mission",
       "Interfaces and access speed"
      ]
     },
     "rf": {
      "name": "RF communication",
      "role": "Transponder and antennas: the link with the ground, to receive commands and send data back.",
      "cmp": [
       "Frequency band",
       "Data rate and transmit power",
       "Compatibility with the ground segment"
      ]
     },
     "pay": {
      "name": "Payload",
      "role": "The reason for the mission: an optical instrument, a sensor or a laser terminal depending on the application.",
      "cmp": [
       "Instrument performance",
       "Mass, volume and power draw",
       "Resistance to launch vibration"
      ]
     },
     "adcs": {
      "name": "Reaction wheels",
      "role": "They orient the satellite without using fuel, so the instrument or antenna points the right way.",
      "cmp": [
       "Torque and pointing accuracy",
       "Lifetime and vibration level",
       "Mass and power draw"
      ]
     },
     "sens": {
      "name": "Attitude sensors",
      "role": "Star trackers and sun sensors: they tell the satellite how it is oriented in space.",
      "cmp": [
       "Accuracy and field of view",
       "Tolerance to stray light and radiation",
       "Interfaces and compatibility with the computer"
      ]
     },
     "prop": {
      "name": "Propulsion",
      "role": "It keeps the orbit, allows a collision to be avoided and brings the satellite down at end of life.",
      "cmp": [
       "Propulsion type suited to the mission",
       "Qualified valves and components",
       "Required thrust and impulse"
      ]
     },
     "therm": {
      "name": "Thermal control",
      "role": "It keeps each unit within its temperature range, despite direct sunlight on one side and the cold of space on the other.",
      "cmp": [
       "Ability to reject or retain heat",
       "Added mass",
       "Compatibility with vacuum and coatings"
      ]
     },
     "harn": {
      "name": "Cabling and connectors",
      "role": "They link every unit: power, data and ground. A cabling fault can stop the whole mission.",
      "cmp": [
       "Qualification for vacuum and outgassing",
       "Mass and shielding",
       "Connectors suited to vibration"
      ]
     }
    }
   },
   "car": {
    "tab": "Electric car",
    "sector": "Sector: Electric vehicles",
    "lead": "From the battery to the charging station: twelve equipment families on an electric car.",
    "fig": "Exploded view of an electric car",
    "parts": {
     "batt": {
      "name": "High-voltage battery",
      "role": "It stores the energy that moves the car: cell modules assembled in a cooled tray.",
      "cmp": [
       "Cell chemistry and cycle life",
       "Energy density and pack mass",
       "Thermal safety and mechanical protection"
      ]
     },
     "bms": {
      "name": "Battery management (BMS)",
      "role": "It monitors every module, balances the cells and cuts the current on a fault.",
      "cmp": [
       "Accuracy of voltage and temperature readings",
       "Functional safety",
       "Communication with the computer"
      ]
     },
     "motor": {
      "name": "Traction motor",
      "role": "It turns electrical energy into torque at the wheels, often built together with a gearbox.",
      "cmp": [
       "Efficiency over the whole driving cycle",
       "Torque, continuous power and compactness",
       "Cooling and noise"
      ]
     },
     "inv": {
      "name": "Traction inverter",
      "role": "It converts the battery's direct current into alternating current to drive the motor.",
      "cmp": [
       "Efficiency and switching losses",
       "Voltage and power rating",
       "Cooling and compactness"
      ]
     },
     "obc": {
      "name": "On-board charger",
      "role": "It converts mains alternating current to recharge the battery.",
      "cmp": [
       "Charging power and efficiency",
       "Single or three phase, bidirectional charging",
       "Compactness and cooling"
      ]
     },
     "dcdc": {
      "name": "DC/DC converter",
      "role": "It steps the high voltage down to feed the 12 V network: lights, computers, accessories.",
      "cmp": [
       "Efficiency at light load",
       "Galvanic isolation and safety",
       "Mass and compactness"
      ]
     },
     "pdu": {
      "name": "High-voltage distribution",
      "role": "It shares the energy between the units, with fuses and protective contactors.",
      "cmp": [
       "Protections and fault cut-off",
       "Voltage and current rating",
       "Sealing and vibration resistance"
      ]
     },
     "ecu": {
      "name": "Central computer",
      "role": "It coordinates driving: motor control, braking, energy management and diagnostics.",
      "cmp": [
       "Computing power and interfaces",
       "Functional safety",
       "Over-the-air software updates"
      ]
     },
     "adas": {
      "name": "Driver-assistance sensors",
      "role": "Radar, camera and lidar: they perceive the road for emergency braking and lane keeping.",
      "cmp": [
       "Range and field of view",
       "All-weather operation",
       "Fusion with the other sensors"
      ]
     },
     "chg": {
      "name": "Charging station and socket",
      "role": "The vehicle socket and the charging station, linked by a cable, supply AC or DC charging.",
      "cmp": [
       "Charging power and protocols",
       "Connector and cable robustness",
       "Communication with the grid"
      ]
     },
     "harn": {
      "name": "High-voltage cabling",
      "role": "The orange cables carry the high power between battery, inverter, charger and motor.",
      "cmp": [
       "Cross-section, shielding and temperature rating",
       "Sealed, locking connectors",
       "Mass and bend radius"
      ]
     },
     "therm": {
      "name": "Thermal management",
      "role": "Radiator, fan and coolant circuit keep battery, inverter and motor at the right temperature.",
      "cmp": [
       "Ability to reject heat",
       "Pump and fan consumption",
       "Compactness and mass"
      ]
     }
    }
   },
   "plane": {
    "tab": "Aircraft",
    "sector": "Sector: Aerospace and defence",
    "lead": "From the flight computers to the recorder: twelve equipment families in an airliner.",
    "fig": "Exploded view of an airliner",
    "parts": {
     "calc": {
      "name": "Flight computers",
      "role": "They run the autopilot, the flight controls and the cockpit displays, with several redundant units.",
      "cmp": [
       "Redundancy and dependability",
       "Aviation certification",
       "Avionics interfaces"
      ]
     },
     "nav": {
      "name": "Inertial navigation",
      "role": "It gives the aircraft's position, speed and attitude, even without a satellite signal.",
      "cmp": [
       "Accuracy and drift over time",
       "Start-up time",
       "Mass and power draw"
      ]
     },
     "capt": {
      "name": "Probes and sensors",
      "role": "Pitot tubes and the angle-of-attack vane measure the aircraft's speed and angle in the air.",
      "cmp": [
       "Accuracy and de-icing",
       "Tolerance to extreme conditions",
       "Measurement redundancy"
      ]
     },
     "com": {
      "name": "Communication and antennas",
      "role": "The satellite radome and blade antennas provide radio, data and on-board connectivity.",
      "cmp": [
       "Frequency bands and data rate",
       "Coverage and link reliability",
       "Aerodynamics and mass"
      ]
     },
     "pdu": {
      "name": "Electrical distribution",
      "role": "It shares the generators' energy between the units, with protections and automatic reconfiguration.",
      "cmp": [
       "Protections and fault recovery",
       "Current and voltage rating",
       "Vibration and altitude tolerance"
      ]
     },
     "batt": {
      "name": "Aircraft batteries",
      "role": "They start the auxiliary power unit and supply the essential systems after a failure.",
      "cmp": [
       "Chemistry and fault safety",
       "Energy density and mass",
       "Low-temperature performance"
      ]
     },
     "therm": {
      "name": "Air conditioning and thermal",
      "role": "A heat exchanger regulates cabin temperature and pressure and cools the electronics.",
      "cmp": [
       "Exchange capacity and efficiency",
       "Mass and size",
       "In-service reliability"
      ]
     },
     "vanne": {
      "name": "Fuel valves",
      "role": "They isolate the tanks, direct fuel to the engines and allow transfer.",
      "cmp": [
       "Sealing and fuel resistance",
       "Switching time",
       "Aviation qualification"
      ]
     },
     "act": {
      "name": "Flight-control actuators",
      "role": "They move the control surfaces (ailerons, flaps, rudder) from pilot or autopilot commands.",
      "cmp": [
       "Force, speed and accuracy",
       "Redundancy and failure mode",
       "Mass and energy efficiency"
      ]
     },
     "motor": {
      "name": "Starter-generator",
      "role": "An electrical machine mounted on the engine: it starts the engine, then produces the on-board electricity.",
      "cmp": [
       "Power and efficiency",
       "Cooling and temperature tolerance",
       "Mass and reliability"
      ]
     },
     "fdr": {
      "name": "Flight data recorder",
      "role": "The black box keeps the flight parameters and cockpit sounds for investigations.",
      "cmp": [
       "Recording capacity",
       "Shock and fire resistance",
       "Locator beacon"
      ]
     },
     "harn": {
      "name": "Cabling and connectors",
      "role": "Hundreds of kilometres of cable link the units: power, data and commands.",
      "cmp": [
       "Mass and fire resistance",
       "Sealed, locking connectors",
       "Aviation qualification"
      ]
     }
    }
   },
   "rocket": {
    "tab": "Launcher",
    "sector": "Sector: Space · Launchers",
    "lead": "From the on-board batteries to the nozzle: twelve equipment families in a launcher.",
    "fig": "Exploded view of a space launcher",
    "parts": {
     "batt": {
      "name": "On-board batteries",
      "role": "They power the avionics and actuators for the few minutes of a flight, with very high current peaks.",
      "cmp": [
       "Instantaneous power",
       "Mass",
       "Lift-off vibration tolerance"
      ]
     },
     "pdu": {
      "name": "Power distribution",
      "role": "It shares the energy between computers, valves and actuators, and cuts off on a fault.",
      "cmp": [
       "Protections and fault recovery",
       "Reliability on a single flight",
       "Mass"
      ]
     },
     "obc": {
      "name": "Flight computer",
      "role": "It controls the trajectory, the flight sequence and the safety decisions in real time.",
      "cmp": [
       "Computing power and determinism",
       "Redundancy",
       "Interfaces with sensors and actuators"
      ]
     },
     "nav": {
      "name": "Inertial navigation",
      "role": "It measures attitude and acceleration to guide the launcher along its trajectory.",
      "cmp": [
       "Accuracy and drift",
       "Vibration and shock tolerance",
       "Response time"
      ]
     },
     "mem": {
      "name": "Data recorder",
      "role": "It keeps the flight measurements to analyse each launch and improve the next.",
      "cmp": [
       "Capacity and data rate",
       "Shock tolerance",
       "Data recovery"
      ]
     },
     "com": {
      "name": "Telemetry and antennas",
      "role": "They continuously send the launcher's status and receive the safety commands from the ground.",
      "cmp": [
       "Data rate and range",
       "Link reliability",
       "Size and mass"
      ]
     },
     "sens": {
      "name": "Pressure and temperature sensors",
      "role": "They monitor tanks, engines and structures throughout the flight.",
      "cmp": [
       "Measurement range and accuracy",
       "Cryogenic cold tolerance",
       "Response time"
      ]
     },
     "act": {
      "name": "Thrust-vector actuators",
      "role": "They swivel the nozzle to steer the thrust and hold the trajectory.",
      "cmp": [
       "Force, speed and accuracy",
       "Mass and power draw",
       "Reliability"
      ]
     },
     "vanne": {
      "name": "Propulsion valves",
      "role": "They meter and shut off the propellant flow to the engines, at very fast rates.",
      "cmp": [
       "Compatibility with propellants and cold",
       "Response time",
       "Sealing"
      ]
     },
     "motor": {
      "name": "Pump motors",
      "role": "On electric-pump engines, an electric motor drives the propellant pumps.",
      "cmp": [
       "Power-to-mass ratio",
       "Cooling",
       "Rotation speed"
      ]
     },
     "therm": {
      "name": "Thermal protection",
      "role": "Shields and insulation protect the structure and electronics from engine heat and friction.",
      "cmp": [
       "Heat resistance",
       "Mass",
       "Vibration tolerance"
      ]
     },
     "harn": {
      "name": "Cabling and connectors",
      "role": "Harnesses link all the units from one stage to the next, with connectors that separate in flight.",
      "cmp": [
       "Separation connectors",
       "Mass",
       "Vibration and heat tolerance"
      ]
     }
    }
   },
   "train": {
    "tab": "Train",
    "sector": "Field: Rail transport",
    "lead": "From the overhead line to the air conditioning: twelve equipment families in a train.",
    "fig": "Exploded view of an electric train",
    "parts": {
     "panto": {
      "name": "Pantograph and current collection",
      "role": "It collects the current from the overhead line and brings it on board.",
      "cmp": [
       "Contact quality and wear",
       "Wind and vibration tolerance",
       "High-voltage insulation"
      ]
     },
     "conv": {
      "name": "Traction converter",
      "role": "It turns the line current into current suited to the motors, setting the speed.",
      "cmp": [
       "Efficiency and cooling",
       "Voltage and power rating",
       "Compactness and mass"
      ]
     },
     "motor": {
      "name": "Traction motors",
      "role": "Mounted on the bogies, they drive the axles.",
      "cmp": [
       "Continuous power and efficiency",
       "Cooling and noise",
       "Service life and maintenance"
      ]
     },
     "batt": {
      "name": "On-board batteries",
      "role": "They power the on-board services and allow short runs without a line.",
      "cmp": [
       "Capacity and safety",
       "Cycling tolerance",
       "Temperature tolerance"
      ]
     },
     "dcdc": {
      "name": "Auxiliary power supply",
      "role": "It steps the high voltage down to low voltage for lighting, doors and computers.",
      "cmp": [
       "Efficiency",
       "Isolation and safety",
       "Mass and compactness"
      ]
     },
     "pdu": {
      "name": "Distribution cabinet",
      "role": "It shares the energy between the systems, with fuses and protective contactors.",
      "cmp": [
       "Protections",
       "Current and voltage rating",
       "Vibration tolerance"
      ]
     },
     "tcms": {
      "name": "Train computer",
      "role": "It supervises traction, braking, doors and diagnostics, and talks to the driver.",
      "cmp": [
       "Reliability and functional safety",
       "Interfaces and train bus",
       "Predictive maintenance"
      ]
     },
     "com": {
      "name": "Communication and signalling",
      "role": "Antennas and readers link the train to the ground for signalling, radio and tracking.",
      "cmp": [
       "Link reliability",
       "Compatibility with rail networks",
       "Vibration resistance"
      ]
     },
     "sens": {
      "name": "Axle sensors",
      "role": "Speed sensors and accelerometers monitor running, braking and axle-box condition.",
      "cmp": [
       "Accuracy and robustness",
       "Shock and dust tolerance",
       "Interfaces with the computer"
      ]
     },
     "act": {
      "name": "Braking and door actuators",
      "role": "Cylinders and valves command braking and door opening.",
      "cmp": [
       "Fail-safe behaviour",
       "Response time",
       "Cycle life"
      ]
     },
     "therm": {
      "name": "Air conditioning",
      "role": "The roof unit regulates temperature and air quality for passengers.",
      "cmp": [
       "Energy efficiency",
       "Mass and height",
       "Reliability and upkeep"
      ]
     },
     "harn": {
      "name": "Cabling and connectors",
      "role": "Power and data cables run under the body and between cars.",
      "cmp": [
       "Fire resistance",
       "Sealed, locking connectors",
       "Flexibility and vibration tolerance"
      ]
     }
    }
   },
   "boat": {
    "tab": "Ship",
    "sector": "Sector: Maritime and offshore",
    "lead": "From the batteries to the subsea robot: twelve equipment families on board a ship.",
    "fig": "Exploded view of a hybrid-electric ship",
    "parts": {
     "batt": {
      "name": "Propulsion batteries",
      "role": "They store the energy for electric or hybrid propulsion and the ship's services.",
      "cmp": [
       "Chemistry and fire safety",
       "Energy density and mass",
       "Marine-environment tolerance"
      ]
     },
     "pdu": {
      "name": "Main switchboard",
      "role": "It shares energy between generators, batteries and consumers, with protections and selectivity.",
      "cmp": [
       "Protections and selectivity",
       "Short-circuit rating",
       "Salt-atmosphere tolerance"
      ]
     },
     "plc": {
      "name": "Controllers and supervision",
      "role": "They run machinery, pumps and alarms, and report the ship's status to the bridge.",
      "cmp": [
       "Robustness and temperature range",
       "Redundancy",
       "Communication protocols"
      ]
     },
     "drive": {
      "name": "Frequency drives",
      "role": "They set the speed of the propulsion motors and pumps to save energy.",
      "cmp": [
       "Efficiency and harmonics",
       "Cooling",
       "Marine classification"
      ]
     },
     "motor": {
      "name": "Propulsion motor",
      "role": "An electric motor that turns the propeller through a shaft: it replaces or assists the engine.",
      "cmp": [
       "Efficiency and low-speed torque",
       "Noise and vibration",
       "Water and salt protection"
      ]
     },
     "vanne": {
      "name": "Valves and piping",
      "role": "They isolate and direct water, fuel and oil: ballast, cooling, fire fighting.",
      "cmp": [
       "Seawater-resistant materials",
       "Sealing and pressure",
       "Class certification"
      ]
     },
     "com": {
      "name": "Radar and communication",
      "role": "Radar, VHF and satellite antennas provide collision avoidance and the link with shore.",
      "cmp": [
       "Range and link reliability",
       "Resistance to spray and wind",
       "Compliance with maritime standards"
      ]
     },
     "nav": {
      "name": "Navigation",
      "role": "Compass, inertial unit and GNSS give heading and position, even in poor visibility.",
      "cmp": [
       "Heading accuracy",
       "Stability in rough seas",
       "Autopilot interfaces"
      ]
     },
     "sonar": {
      "name": "Echo sounder and sensors",
      "role": "Transducers under the hull measure depth and detect obstacles and shoals.",
      "cmp": [
       "Range and resolution",
       "Pressure sealing",
       "Compatibility with on-board systems"
      ]
     },
     "conn": {
      "name": "Subsea connectors",
      "role": "They link submerged equipment without letting water in, down to great depths.",
      "cmp": [
       "Depth and pressure rating",
       "Sealing and mating cycles",
       "Current and signals carried"
      ]
     },
     "therm": {
      "name": "Cooling",
      "role": "A plate heat exchanger rejects the machinery heat into the sea water.",
      "cmp": [
       "Exchange capacity",
       "Corrosion resistance",
       "Fouling and maintenance"
      ]
     },
     "rov": {
      "name": "Subsea robots and manipulators",
      "role": "The tethered robot and its arm inspect and work underwater, for offshore and ports.",
      "cmp": [
       "Arm force and accuracy",
       "Working depth",
       "Hydraulic or electric system reliability"
      ]
     }
    }
   },
   "drone": {
    "tab": "Drone",
    "sector": "Sector: Aerospace and defence · Drones",
    "lead": "From the battery to the camera: eleven equipment families in a drone.",
    "fig": "Exploded view of a drone",
    "parts": {
     "motor": {
      "name": "Motors and propellers",
      "role": "Four brushless motors spin the propellers: they provide thrust and steer the drone.",
      "cmp": [
       "Thrust and efficiency",
       "Mass and cooling",
       "Bearing life"
      ]
     },
     "esc": {
      "name": "Speed controllers (ESC)",
      "role": "They feed each motor the right current at the right pace.",
      "cmp": [
       "Current rating and efficiency",
       "Command responsiveness",
       "Heating and mass"
      ]
     },
     "batt": {
      "name": "Battery",
      "role": "A light lithium battery supplies all the flight energy: endurance depends on it.",
      "cmp": [
       "Energy density",
       "Discharge current",
       "Safety and cycle life"
      ]
     },
     "fc": {
      "name": "Flight controller",
      "role": "It stabilises the aircraft dozens of times a second from its sensor readings.",
      "cmp": [
       "Computing power and loop rate",
       "Built-in sensors and interfaces",
       "Compatible flight software"
      ]
     },
     "ai": {
      "name": "On-board computer (AI)",
      "role": "It processes images and data in flight to detect, track and decide without a link to the ground.",
      "cmp": [
       "Computing power per watt",
       "Cooling and mass",
       "Camera and sensor interfaces"
      ]
     },
     "imu": {
      "name": "Navigation (GNSS and inertial)",
      "role": "A satellite antenna and an inertial unit give the exact position and orientation.",
      "cmp": [
       "Position accuracy",
       "Robustness to interference",
       "Supported constellations and frequencies"
      ]
     },
     "rf": {
      "name": "Radio and telemetry",
      "role": "The receiver and transmitter link the drone to its pilot and send the video.",
      "cmp": [
       "Range and frequency",
       "Latency and reliability",
       "Jamming resistance"
      ]
     },
     "cam": {
      "name": "Camera and stabilised gimbal",
      "role": "The three-axis gimbal keeps the picture steady during the drone's manoeuvres.",
      "cmp": [
       "Resolution and optics quality",
       "Stabilisation and mass",
       "Interfaces and recording"
      ]
     },
     "sens": {
      "name": "Obstacle sensors",
      "role": "Ultrasonic or time-of-flight sensors: they detect obstacles so the drone can avoid them.",
      "cmp": [
       "Range and field of view",
       "Daylight tolerance",
       "Response time"
      ]
     },
     "pdu": {
      "name": "Power distribution",
      "role": "The board shares the battery between the speed controllers and the electronics supplies.",
      "cmp": [
       "Current rating",
       "Built-in regulators",
       "Mass and connectors"
      ]
     },
     "harn": {
      "name": "Cabling and connectors",
      "role": "Phase wires and connectors link motors, controllers and battery while limiting mass and losses.",
      "cmp": [
       "Cross-section and mass",
       "Connectors reliable under vibration",
       "Flexibility and wear resistance"
      ]
     }
    }
   }
  }
 }
};

// Familles de chaque véhicule : clé, catégorie du catalogue (valeur réelle de products.category),
// colonnes d'étiquettes (gauche/droite, de haut en bas) et cadrage de la caméra.
export const VEH = {
  sat: { parts: [['solar', 'Panneaux solaires'], ['batt', 'Modules batteries'], ['pdu', 'PDU (Power Distribution)'], ['obc', 'Calculateurs embarqués'], ['mem', 'Mémoires'], ['rf', 'Communication & RF'], ['pay', 'Photonique & Optique'], ['adcs', 'Actionneurs & GNC'], ['sens', 'Capteurs & Instrumentation'], ['prop', 'Vannes & Actionneurs'], ['therm', 'Contrôle thermique'], ['harn', 'Câblage & Connecteurs']],
    side: { L: ['rf', 'sens', 'obc', 'harn', 'adcs', 'prop'], R: ['pay', 'mem', 'therm', 'solar', 'pdu', 'batt'] },
    cam: { target: [0, 168, 0], fitH: 520, fitW: 760, pol: 1.0 } },
  car: { parts: [['batt', 'Modules batteries'], ['bms', 'BMS'], ['motor', 'Moteurs & Entraînements'], ['inv', 'Convertisseurs & Onduleurs'], ['obc', 'Chargeur embarqué'], ['dcdc', 'DC/DC Converters'], ['pdu', 'PDU (Power Distribution)'], ['ecu', 'Calculateurs embarqués'], ['adas', 'Capteurs ADAS'], ['chg', 'Bornes de recharge'], ['harn', 'Câblage & Connecteurs'], ['therm', 'Contrôle thermique']],
    side: { L: ['ecu', 'inv', 'bms', 'harn', 'motor', 'chg'], R: ['pdu', 'dcdc', 'obc', 'therm', 'adas', 'batt'] },
    cam: { target: [10, 84, 0], fitH: 400, fitW: 900, pol: 1.0 } },
  plane: { parts: [['calc', 'Calculateurs embarqués'], ['nav', 'Navigation inertielle'], ['capt', 'Capteurs & Instrumentation'], ['com', 'Communication & RF'], ['pdu', 'PDU (Power Distribution)'], ['batt', 'Modules batteries'], ['therm', 'Contrôle thermique'], ['vanne', 'Vannes & Actionneurs'], ['act', 'Actionneurs & GNC'], ['motor', 'Moteurs & Entraînements'], ['fdr', 'Mémoires'], ['harn', 'Câblage & Connecteurs']],
    side: { L: ['harn', 'fdr', 'act', 'vanne', 'therm', 'motor'], R: ['com', 'capt', 'calc', 'pdu', 'nav', 'batt'] },
    cam: { target: [0, -20, 0], fitH: 560, fitW: 1050, pol: 0.95 } },
  rocket: { parts: [['batt', 'Modules batteries'], ['pdu', 'PDU (Power Distribution)'], ['obc', 'Calculateurs embarqués'], ['nav', 'Navigation inertielle'], ['mem', 'Mémoires'], ['com', 'Communication & RF'], ['sens', 'Capteurs & Instrumentation'], ['act', 'Actionneurs & GNC'], ['vanne', 'Vannes & Actionneurs'], ['motor', 'Moteurs & Entraînements'], ['therm', 'Contrôle thermique'], ['harn', 'Câblage & Connecteurs']],
    side: { L: ['com', 'mem', 'pdu', 'motor', 'vanne', 'act'], R: ['nav', 'obc', 'batt', 'sens', 'harn', 'therm'] },
    cam: { target: [0, 200, 0], fitH: 470, fitW: 520, pol: 0.95 } },
  train: { parts: [['panto', 'Électrification'], ['conv', 'Convertisseurs & Onduleurs'], ['motor', 'Moteurs & Entraînements'], ['batt', 'Modules batteries'], ['dcdc', 'DC/DC Converters'], ['pdu', 'PDU (Power Distribution)'], ['tcms', 'Calculateurs embarqués'], ['com', 'Communication & RF'], ['sens', 'Capteurs & Instrumentation'], ['act', 'Vannes & Actionneurs'], ['therm', 'Contrôle thermique'], ['harn', 'Câblage & Connecteurs']],
    side: { L: ['panto', 'com', 'pdu', 'batt', 'conv', 'act'], R: ['dcdc', 'therm', 'tcms', 'motor', 'sens', 'harn'] },
    cam: { target: [0, 110, 0], fitH: 400, fitW: 900, pol: 1.0 } },
  boat: { parts: [['batt', 'Modules batteries'], ['pdu', 'PDU (Power Distribution)'], ['plc', 'Calculateurs embarqués'], ['drive', 'Convertisseurs & Onduleurs'], ['motor', 'Moteurs & Entraînements'], ['vanne', 'Vannes & Actionneurs'], ['com', 'Communication & RF'], ['nav', 'Navigation inertielle'], ['sonar', 'Capteurs & Instrumentation'], ['conn', 'Connecteurs sous-marins'], ['therm', 'Contrôle thermique'], ['rov', 'Manipulateurs sous-marins']],
    side: { L: ['rov', 'drive', 'motor', 'vanne', 'therm', 'conn'], R: ['com', 'nav', 'plc', 'pdu', 'batt', 'sonar'] },
    cam: { target: [-10, 20, 0], fitH: 440, fitW: 930, pol: 0.98 } },
  drone: { parts: [['motor', 'Moteurs & Entraînements'], ['esc', 'Convertisseurs & Onduleurs'], ['batt', 'Modules batteries'], ['fc', 'Calculateurs embarqués'], ['ai', 'Calculateurs embarqués Edge IA'], ['imu', 'Navigation inertielle'], ['rf', 'Communication & RF'], ['cam', 'Photonique & Optique'], ['sens', 'Capteurs & Instrumentation'], ['pdu', 'PDU (Power Distribution)'], ['harn', 'Câblage & Connecteurs']],
    side: { L: ['ai', 'fc', 'imu', 'rf', 'esc', 'harn'], R: ['motor', 'sens', 'pdu', 'cam', 'batt'] },
    cam: { target: [0, 56, 0], fitH: 420, fitW: 640, pol: 0.95 } },
};
export const ORDER = ['sat', 'rocket', 'plane', 'drone', 'car', 'train', 'boat'];
// Les cinq familles communes à tous les domaines, mises en évidence sur la page d'accueil (énergie, distribution, calcul, action, régulation)
export const COMMON = { sat: ['batt', 'pdu', 'obc', 'adcs', 'prop'], car: ['batt', 'pdu', 'ecu', 'motor', 'therm'], plane: ['batt', 'pdu', 'calc', 'act', 'vanne'], drone: ['batt', 'pdu', 'fc', 'motor', 'esc'], boat: ['batt', 'pdu', 'plc', 'motor', 'vanne'], rocket: ['batt', 'pdu', 'obc', 'act', 'vanne'], train: ['batt', 'pdu', 'tcms', 'motor', 'therm'] };
