/* RPAS.OPS Full Bilingual EN / FR Localization Engine — Zero Dependencies
 * Lossless WeakMap-backed DOM translator covering static HTML, dynamic renders,
 * modals, placeholders, titles, aria-labels, select options, and optgroups.
 * Uses Canadian Transport Canada CARs Part IX French terminology.
 */
(function (root) {
  'use strict';

  // Exact trimmed English -> Canadian French dictionary
  const EXACT = {
    // --- Page & Header / Brand ---
    'Skip to main content': 'Aller au contenu principal',
    'RPAS Ops — Canadian CARs Part IX EFB': 'RPAS Ops — EFB canadien RAC Partie IX',
    'CARs Part IX • Canada': 'RAC Partie IX • Canada',
    'Install App': 'Installer',
    'Day': 'Jour',
    'Red': 'Rouge',
    'Dark': 'Sombre',
    'Emergency': 'Urgence',
    'Clearance': 'Autorisation',
    'Aide-Mémoire': 'Aide-Mémoire',
    'Share': 'Partager',
    'Fleet & Crew': 'Flotte & Équipage',
    'Recency: Set Date': 'Mise à jour : définir date',
    'Recency: Invalid Date': 'Mise à jour : date invalide',
    'Recency Expired': 'Mise à jour expirée',
    'Not set': 'Non définie',
    'Invalid date — please re-enter': 'Date invalide — veuillez ressaisir',

    // --- Go/No-Go Status Badge ---
    'NO-GO • Checks Incomplete': 'INTERDIT • Vérifications incomplètes',
    'NO-GO • Weather / Limit': 'INTERDIT • Météo / Limite',
    'NO-GO • Recency Expired': 'INTERDIT • Mise à jour expirée',
    'CLEARED FOR FLIGHT': 'AUTORISÉ AU VOL',
    'Click to inspect flight readiness': 'Cliquez pour vérifier la préparation au vol',
    'Click to set or update your 24-month recency date': 'Cliquez pour définir votre date de mise à jour (24 mois)',
    'Hard weather or altitude limit exceeded — click to view Site & Wind': 'Limite météo ou d’altitude dépassée — cliquez pour voir Site & Vent',
    'CAR 901.65 24-month recency expired — click to update in Fleet': 'Mise à jour 24 mois (RAC 901.65) expirée — cliquez pour mettre à jour',
    'Complete remaining pre-flight checks': 'Terminez les vérifications prévol restantes',
    'All checks, site limits, and recency verified': 'Toutes les vérifications, limites du site et mise à jour sont conformes',

    // --- Telemetry Strip ---
    'Wind Load': 'Charge vent',
    'Civil Twilight': 'Crépuscule civil',
    'Risk Score': 'Score risque',
    'Kp Index': 'Indice Kp',
    'Network': 'Réseau',
    'Tap Check': 'Vérifier',
    'Online': 'En ligne',
    'Offline Ready': 'Prêt hors ligne',

    // --- Primary Tabs ---
    'Checklist': 'Vérifications',
    'Site & Wind': 'Site & Vent',
    'Logbook': 'Carnet de vol',
    'Exam': 'Examen',

    // --- Mission SOP Strip ---
    'Mission SOP': 'SOP Mission',
    'Drone & Mode': 'Appareil & Mode',
    'Drone': 'Drone',
    'Airframe & ruleset': 'Cellule et règles',
    'Site & Sky': 'Site & Ciel',
    'Site': 'Site',
    'Check wind & map': 'Vérifier vent et carte',
    'Limit exceeded — tap to fix': 'Limite dépassée — corriger',
    'Within wind & airspace limits': 'Dans les limites vent et espace',
    'Fit & Legal': 'Aptitude & Règles',
    'Checks': 'Vérif.',
    'Tick pre-flight checks': 'Cocher les vérifications',
    '24-mo recency expired': 'Mise à jour 24 mois expirée',
    'All checks verified': 'Toutes les vérifications validées',
    'Fly & Log': 'Vol & Carnet',
    'Fly': 'Vol',
    'Timer & logbook': 'Chrono et carnet',
    'Timer running...': 'Chrono en cours…',
    'Flight active / logged': 'Vol actif / enregistré',
    'Start timer & log flight': 'Démarrer chrono et consigner',
    'HOLD • Step 2: Site/weather limit exceeded': 'ARRÊT • Étape 2 : limite site/météo dépassée',
    'HOLD • Step 3: Update 24-mo recency in Fleet': 'ARRÊT • Étape 3 : mettre à jour la récence (24 mois)',
    'NEXT • Step 3: Tick pre-flight checks below': 'SUIVANT • Étape 3 : cocher les vérifications ci-dessous',
    'NEXT • Step 3: Tick pre-flight checks': 'SUIVANT • Étape 3 : cocher les vérifications',
    'GREEN LIGHT • Step 4: Cleared to launch & start timer': 'FEU VERT • Étape 4 : prêt au décollage et chrono',

    // --- Weight Classes & Modes ---
    'Weight Class:': 'Catégorie de masse :',
    'Auto from aircraft •': 'Auto selon l’appareil •',
    'Override ▾': 'Modifier ▾',
    'Micro (< 250 g)': 'Micro (< 250 g)',
    'Mini 4K • No cert/reg': 'Mini 4K • Sans cert./imm.',
    '< 250 g (Exempt)': '< 250 g (Exempté)',
    'Small (250 g–25 kg)': 'Petit (250 g–25 kg)',
    'Standard Part IX RPAS': 'SATP Partie IX standard',
    '250 g–25 kg (Part IX)': '250 g–25 kg (Partie IX)',
    'Medium (> 25–150 kg)': 'Moyen (> 25–150 kg)',
    'Advanced / Complex only': 'Avancé / Complexe seul.',
    '> 25–150 kg (152.4 m sep)': '> 25–150 kg (sép. 152,4 m)',
    'Operation Mode': 'Mode d’exploitation',
    'CARs Part IX • Basic Ops': 'RAC Partie IX • Opérations de base',
    'CARs Part IX • Medium Class G (Adv)': 'RAC Partie IX • Moyen Classe G (Avancé)',
    'CARs Part IX (Small Adv)': 'RAC Partie IX (Petit Avancé)',
    'CARs Part IX • RPOC + Std 922.07/08': 'RAC Partie IX • CO-SATP + Normes 922.07/08',
    'RPAS Std 922.04': 'Norme SATP 922.04',
    'RPAS Std 922.05': 'Norme SATP 922.05',
    'RPAS Std 922.06': 'Norme SATP 922.06',
    'Basic (Class G)': 'De base (Classe G)',
    'Class G VLOS (Medium)': 'VLOS Classe G (Moyen)',
    'Controlled Airspace': 'Espace aérien contrôlé',
    'Near People (<30 m)': 'Près des personnes (<30 m)',
    'Over People (<5 m)': 'Au-dessus des pers. (<5 m)',
    'Sheltered Ops': 'Opérations abritées',
    'EVLOS': 'EVLOS',
    'Level 1 Complex (BVLOS)': 'Complexe Niveau 1 (BVLOS)',
    'Airspace': 'Espace aérien',
    'Bystander Limit': 'Limite spectateurs',
    'Sight / Range': 'Visibilité / Portée',
    'Uncontrolled (Class G) only': 'Non contrôlé (Classe G) seul.',
    'Controlled (NAV Auth)': 'Contrôlé (Aut. NAV CANADA)',
    'Uncontrolled (or Auth if Controlled)': 'Non contrôlé (ou Aut. si contrôlé)',
    'Uncontrolled (Class G) • > 5.6 km airport': 'Non contrôlé (Classe G) • > 5,6 km aéroport',
    '≥ 30 m (100 ft) horizontal': '≥ 30 m (100 pi) horizontal',
    '5 m to 30 m (16.4–100 ft)': '5 m à 30 m (16,4–100 pi)',
    '< 5 m (16.4 ft) or directly over': '< 5 m (16,4 pi) ou directement au-dessus',
    '≥ 30 m (100 ft) at any altitude': '≥ 30 m (100 pi) à toute altitude',
    '> 152.4 m (500 ft) without PVD': '> 152,4 m (500 pi) sans DPP',
    'Sparsely populated (≥ 1 km populated area)': 'Peu peuplé (≥ 1 km zone peuplée)',
    'Unaided VLOS • > 5.6 km airport': 'VLOS sans aide • > 5,6 km aéroport',
    'Unaided VLOS at all times': 'VLOS sans aide en tout temps',
    '≤ 30 m above / ≤ 61 m from structure': '≤ 30 m au-dessus / ≤ 61 m de la structure',
    'Certified VO • ≤ 3.7 km (2 NM)': 'OV certifié • ≤ 3,7 km (2 NM)',
    'Lower-Risk BVLOS • ≤ 400 ft AGL • DAA': 'BVLOS faible risque • ≤ 400 pi AGL • DAA',

    // --- Checklists (Micro, Base, Mode Extra) ---
    'Microdrone Safety & Airspace Go/No-Go (< 250 g)': 'Sécurité microdrone et espace aérien (< 250 g)',
    'Pilot fit to fly — rested, 12h alcohol & unimpaired': 'Pilote apte au vol — reposé, 12 h sans alcool, lucide',
    'Rested, alert, ≥ 12 hours since alcohol, and not impaired by any drug or medication (operating impaired violates CAR 900.06).': 'Reposé, alerte, ≥ 12 h sans alcool et sans facultés affaiblies par drogue ou médicament (infraction au RAC 900.06).',
    'Restricted airspace, National Parks & emergency scenes clear': 'Zones réglementées, parcs nationaux et zones d’urgence dégagés',
    'Not taking off/landing in a National Park, inside Class F Restricted (CYR) airspace, or within a police/fire emergency perimeter (CAR 900.08).': 'Aucun décollage/atterrissage dans un parc national, une zone réglementée Classe F (CYR) ou un périmètre d’urgence police/pompiers (RAC 900.08).',
    'Not an advertised public event (unless holding SFOC)': 'Pas d’événement public annoncé (sauf COAS)',
    'Confirmed site is not an advertised concert, festival, or sporting event (CAR 903.01 requires an SFOC-RPAS even for < 250 g microdrones).': 'Confirmé que le site n’est pas un concert, festival ou événement sportif annoncé (COAS-SATP exigé par RAC 903.01 même sous 250 g).',
    'CAR 900.06 safe separation, VLOS & manned-aircraft scan': 'RAC 900.06 séparation sécuritaire, VLOS et veille trafic',
    'Staying well clear of aerodromes, aircraft, and crowds; keeping drone in direct unaided sight below 400 ft AGL.': 'Rester bien à l’écart des aérodromes, aéronefs et foules; garder le drone à vue directe sans aide sous 400 pi AGL.',
    'Props, warm battery, RTH height & SD card checked': 'Hélices, batterie tiède, altitude RTH et carte SD vérifiées',
    'Batteries charged & warm, props clean (zero frost/cracks), gimbal guard off, and RTH height set above nearby trees/buildings.': 'Batteries chargées et tempérées, hélices propres (sans givre ni fissure), protection nacelle retirée et altitude RTH réglée au-dessus des obstacles.',

    '1. Crew Fitness, Docs & Airworthiness': '1. Aptitude équipage, documents et navigabilité',
    'CAR 901.19 fit for duty — rested, 12h alcohol & unimpaired': 'RAC 901.19 apte au service — reposé, 12 h sans alcool, lucide',
    'Pilot & any VO are rested and fit: ≥ 12 hours since any alcohol, and not under the influence of alcohol or any impairing drug (CAR 901.19).': 'Le pilote et tout OV sont reposés et aptes : ≥ 12 h depuis toute consommation d’alcool, et non sous l’influence de l’alcool ou de drogues affaiblissantes (RAC 901.19).',
    'Drone registered & TC registration # marked on hull': 'Drone immatriculé et n° TC apposé sur la cellule',
    'RPAS (≥ 250 g) registered with Transport Canada and registration number clearly visible on the exterior (CAR 901.02–901.03).': 'SATP (≥ 250 g) immatriculé auprès de Transports Canada et numéro clairement visible à l’extérieur (RAC 901.02–901.03).',
    'Pilot certificate, Photo ID & drone manual on site': 'Certificat pilote, pièce d’identité et manuel sur site',
    'Valid Transport Canada RPAS Pilot Certificate, government photo ID, registration proof, and manufacturer operating manual immediately accessible (CAR 901.30).': 'Certificat de pilote SATP valide, pièce d’identité avec photo, preuve d’immatriculation et manuel du fabricant immédiatement accessibles (RAC 901.30).',
    'Airframe, props, zero frost/ice & RTH height set': 'Cellule, hélices, zéro givre/glace et altitude RTH réglée',
    'No cracks/prop wear; zero frost, ice, or snow adhering (CAR 901.29); batteries warm & charged; RTH failsafe altitude set above tallest obstacle (CAR 901.23).': 'Aucune fissure ni usure d’hélice; zéro givre, glace ou neige adhérente (RAC 901.29); batteries chargées/chaudes; RTH réglé au-dessus du plus haut obstacle (RAC 901.23).',

    '2. CAR 901.27 Site Survey, Airspace & Weather': '2. Relevé de site RAC 901.27, espace aérien et météo',
    'CAR 901.27 site survey, NOTAMs & VLOS weather verified': 'Relevé de site RAC 901.27, NOTAM et météo VLOS vérifiés',
    'Surveyed airspace, obstacles/wires, aerodromes, active NOTAMs, wind/gusts, and confirmed visibility supports continuous VLOS with no expected icing (CAR 901.28).': 'Espace aérien, obstacles/fils, aérodromes, NOTAM actifs, vent/rafales et visibilité vérifiés pour un VLOS continu sans givrage prévu (RAC 901.28).',
    'Launch pad, bystander buffer & emergency zone clear': 'Aire de décollage, marge spectateurs et zone d’urgence dégagées',
    'Take-off/landing area level and clear of uninvolved bystanders, pets, and overhead hazards; backup emergency landing spot picked.': 'Zone de décollage/atterrissage plane et libre de personnes non impliquées, animaux et obstacles en hauteur; zone d’atterrissage d’urgence choisie.',

    'Class G uncontrolled airspace & aerodrome buffers verified': 'Espace non contrôlé Classe G et marges aérodromes vérifiés',
    'Confirmed outside controlled airspace, > 5.6 km (3 NM) from certified airports, > 1.9 km (1 NM) from heliports (CAR 901.47), and ≥ 30 m from uninvolved people.': 'Confirmé hors espace contrôlé, > 5,6 km (3 NM) des aéroports certifiés, > 1,9 km (1 NM) des héliports (RAC 901.47) et ≥ 30 m des personnes non impliquées.',
    'NAV CANADA RPAS Flight Authorization active (CAR 901.71)': 'Autorisation de vol SATP NAV CANADA active (RAC 901.71)',
    'Authorization approved for exact airspace class, altitude ceiling, and UTC time window; local ATC phone saved in Emergency.': 'Autorisation approuvée pour la classe d’espace, le plafond et la fenêtre UTC exacts; n° ATC local enregistré dans Urgence.',
    '922.05 Near-People declaration & 5 m buffer verified': 'Déclaration 922.05 Près des personnes et marge 5 m vérifiées',
    'Aircraft holds an active TC 922.05 declaration (or Medium PVD) and flight path keeps ≥ 5 m (16.4 ft) horizontal clearance.': 'L’appareil détient une déclaration TC 922.05 active (ou DPP Moyen) et la trajectoire garde ≥ 5 m (16,4 pi) de dégagement horizontal.',
    '922.06 Over-People declaration & emergency zone ready': 'Déclaration 922.06 Au-dessus des personnes et zone d’urgence prêtes',
    'Aircraft holds an active TC 922.06 declaration (or Medium PVD); emergency landing zone clear of crowds.': 'L’appareil détient une déclaration TC 922.06 active (ou DPP Moyen); zone d’atterrissage d’urgence dégagée des foules.',
    'Small RPAS sheltered geometry & 3.7 km limit verified': 'Géométrie abritée petit SATP et limite 3,7 km vérifiées',
    'Small RPAS (250 g–25 kg) stays ≤ 30 m (100 ft) above and ≤ 61 m (200 ft) horizontally from structure, ≥ 30 m from public, within 3.7 km (2 NM).': 'Petit SATP (250 g–25 kg) reste ≤ 30 m (100 pi) au-dessus et ≤ 61 m (200 pi) horizontalement de la structure, ≥ 30 m du public, à ≤ 3,7 km (2 NM).',
    'Visual Observer (VO) briefed, sober & certified': 'Observateur visuel (OV) briefé, sobre et certifié',
    'Small RPAS in Class G; VO holds ≥ Basic RPAS certificate, meets CAR 901.19 fitness rules, has direct comms, and stays ≤ 3.7 km (2 NM) from RPA.': 'Petit SATP en Classe G; l’OV détient ≥ certificat de base, respecte RAC 901.19, dispose d’une liaison directe et reste à ≤ 3,7 km (2 NM) du SATP.',
    'RPOC, L1 Complex cert (18+) & PVD (922.07/922.08) active': 'CO-SATP, cert. Complexe N1 (18+) et DPP (922.07/922.08) actifs',
    'Operating under an active RPAS Operator Certificate (RPOC), Level 1 Complex certificate, Pre-Validated Declaration (922.07 reliability & 922.08 containment), and DAA / lost-link plan.': 'Exploitation sous CO-SATP actif, certificat Complexe Niveau 1, déclaration prévalidée (922.07 fiabilité et 922.08 confinement), plan DAA et perte de liaison.',

    // --- Readiness, Flight Timer, Risk Assessment & Custom Checks ---
    'Flight Readiness': 'Préparation au vol',
    'Print / PDF Survey': 'Imprimer / PDF',
    'Print / PDF': 'Imprimer / PDF',
    'Reset': 'Réinitialiser',
    'Flight Timer': 'Chrono de vol',
    'Start Flight': 'Démarrer le vol',
    'Pause Flight': 'Pause',
    'Resume Flight': 'Reprendre',
    'Log This Flight': 'Consigner ce vol',
    'Operational Risk Assessment': 'Évaluation du risque opérationnel',
    '5-factor operational & IMSAFE check (printed on Site Survey)': 'Évaluation opérationnelle 5 facteurs et IMSAFE (imprimée sur le relevé)',
    'Standard operating procedures apply. Maintain VLOS and monitor conditions.': 'Les procédures standard s’appliquent. Maintenir le VLOS et surveiller les conditions.',
    'Low operational risk. Standard CARs Part IX procedures apply.': 'Risque opérationnel faible. Procédures standard RAC Partie IX.',
    'Moderate risk — brief mitigations, confirm emergency landing zone, and monitor margins closely.': 'Risque modéré — briefer les mesures d’atténuation, confirmer la zone d’urgence et surveiller les marges.',
    'High operational risk — apply mitigations (VO, tighter ceiling, alternate site) or defer launch.': 'Risque élevé — appliquer des mesures d’atténuation (OV, plafond réduit, autre site) ou reporter le vol.',
    'Airspace Complexity': 'Complexité espace aérien',
    'Class G': 'Classe G',
    'Near Aero': 'Près aérod.',
    'Controlled': 'Contrôlé',
    'Weather & Wind Margin': 'Marge météo et vent',
    'Calm': 'Calme',
    'Moderate': 'Modéré',
    'Near Limit': 'Près limite',
    'Obstacles & Terrain': 'Obstacles et relief',
    'Clear': 'Dégagé',
    'Trees/Wires': 'Arbres/Fils',
    'Dense Urban': 'Urbain dense',
    'Bystanders / Ground': 'Spectateurs / Sol',
    'Sparse': 'Clairsemé',
    'Nearby': 'À proximité',
    'Near/Over': 'Près/Au-dessus',
    'Pilot Fitness (IMSAFE)': 'Aptitude pilote (IMSAFE)',
    '100% Fit': '100 % apte',
    'Mild Fatigue': 'Fatigue lég.',
    'Impaired': 'Affaibli',
    'Custom Pre-Flight Checks': 'Vérifications prévol personnalisées',
    'Saved Locally': 'Enregistré localement',
    '+ Add Check': '+ Ajouter',
    'No custom checks yet. Add gear items like ND filters, strobe light, or landing pad.': 'Aucune vérification personnalisée. Ajoutez des éléments comme filtres ND, stroboscope ou tapis d’atterrissage.',

    // --- Site & Wind View ---
    'Site & Weather Verdict': 'Verdict Site & Météo',
    'GO • Within Limits': 'GO • Dans les limites',
    'CAUTION • Verify Auth': 'PRUDENCE • Vérifier autor.',
    'NO-GO • Limit Exceeded': 'INTERDIT • Limite dépassée',
    'Wind load is within aircraft limits and planned flight meets applicable Transport Canada rules.': 'La charge de vent respecte les limites de l’appareil et le vol prévu est conforme aux règles de Transports Canada.',
    'Within hard limits, but additional authorization or margin monitoring is required.': 'Dans les limites strictes, mais une autorisation supplémentaire ou surveillance accrue est requise.',
    'One or more hard weather or regulatory limits are exceeded.': 'Une ou plusieurs limites météo ou réglementaires strictes sont dépassées.',
    'Icing or expected icing conditions present — do not launch.': 'Conditions de givrage présentes ou prévues — ne pas décoller.',
    'Microdrone (< 250 g): 5.6 km/1.9 km Part IX rules do not apply, but CAR 900.06 strictly prohibits endangering manned aviation.': 'Microdrone (< 250 g) : les règles 5,6 km/1,9 km Partie IX ne s’appliquent pas, mais le RAC 900.06 interdit de mettre en danger l’aviation habitée.',
    'Within 5.6 km (3 NM) of a military aerodrome — prohibited without DND permission (CAR 900.06 / restricted zones).': 'À moins de 5,6 km (3 NM) d’un aérodrome militaire — interdit sans autorisation du MDN (RAC 900.06 / zones réglementées).',
    'Above 400 ft AGL: ensure aircraft stays ≤ 100 ft (30 m) above the structure and ≤ 200 ft (61 m) horizontally (CAR 901.25).': 'Au-dessus de 400 pi AGL : rester ≤ 100 pi (30 m) au-dessus de la structure et ≤ 200 pi (61 m) horizontalement (RAC 901.25).',
    'CAR 901.47(3): Operating within 5.6 km (3 NM) of a military aerodrome requires written DND permission + SFOC-RPAS.': 'RAC 901.47(3) : voler à moins de 5,6 km (3 NM) d’un aérodrome militaire exige une autorisation écrite du MDN + COAS-SATP.',
    'Site & Separation Map': 'Carte du site et séparation',
    'Tap map to pin launch site • Scale-accurate separation rings': 'Touchez la carte pour épingler le site • Anneaux de séparation à l’échelle',
    'Airspace, GPS & Live Wind': 'Espace aérien, GPS et vent en direct',
    'Get My GPS': 'Mon GPS',
    'Fetch Live Wind': 'Vent en direct',
    'Site Name (for PDF Survey & Log)': 'Nom du site (pour PDF et carnet)',
    'Coordinates (Lat, Lng)': 'Coordonnées (Lat, Lon)',
    'Copy': 'Copier',
    'Open NAV Drone Viewer': 'Ouvrir NAV Drone',
    'NAV Drone Auth Portal': 'Portail Aut. NAV Drone',
    'NRC Airspace Map': 'Carte espace aérien CNRC',
    'Who Do I Contact?': 'Qui contacter ?',
    'Saved Flying Sites': 'Sites de vol enregistrés',
    '+ Save Current Site': '+ Enregistrer ce site',
    'No saved sites yet — enter a site name/coords and tap “+ Save Current Site”.': 'Aucun site enregistré — saisissez un nom/coordonnées puis appuyez sur « + Enregistrer ce site ».',
    'Solar, Civil Twilight & Kp Index': 'Soleil, crépuscule civil et indice Kp',
    'Sunrise/sunset, CAR 901.39 strobe cutoff & GPS geomagnetic check': 'Lever/coucher, limite feux RAC 901.39 et vérification géomagnétique GPS',
    'Update Solar': 'Calculer soleil',
    'Check Kp Index': 'Vérifier indice Kp',
    'Checking...': 'Vérification…',
    'Sunrise / Sunset': 'Lever / Coucher',
    'Civil Twilight (CAR 901.39)': 'Crépuscule civil (RAC 901.39)',
    'Kp Geomagnetic (GPS)': 'Kp géomagnétique (GPS)',
    'Tap Check Kp': 'Vérifier Kp',
    'Calculated offline from site coordinates (defaults to Vancouver/Richmond if blank). Night strobes required after civil twilight.': 'Calculé hors ligne selon les coordonnées du site (Vancouver/Richmond par défaut). Feux de nuit requis après le crépuscule civil.',
    'Wind & Gust Instruments': 'Instruments vent et rafales',
    'Gust Load Gauge': 'Jauge charge rafales',
    'Wind Vector': 'Vecteur vent',
    'Rated Max Wind (km/h)': 'Vent max nominal (km/h)',
    'Wind Direction (° True)': 'Direction du vent (° vrai)',
    'Steady Wind (km/h)': 'Vent soutenu (km/h)',
    'Wind Gusts (km/h)': 'Rafales (km/h)',
    'Gust Wind Load vs. Rated Limit': 'Charge de rafales vs limite nominale',
    'Icing or expected icing conditions present': 'Conditions de givrage présentes ou prévues',
    '6-Hour Wind & Gust Forecast': 'Prévisions vent & rafales (6 h)',
    'Hourly gusts vs. aircraft limit • Auto-loads with Fetch Live Wind': 'Rafales horaires vs limite de l’appareil • Chargé avec Météo en direct',
    'Load 6h Forecast': 'Charger prévisions 6 h',
    'Tap "Load 6h Forecast" or "Fetch Live Wind" to view upcoming hourly gusts and precipitation.': 'Appuyez sur « Charger prévisions 6 h » ou « Vent en direct » pour voir les rafales et précipitations à venir.',
    'METAR Lookup & Decoder': 'Recherche et décodeur METAR',
    'Fetch live Canadian METAR by ICAO or paste raw offline': 'Obtenir un METAR canadien par code OACI ou coller hors ligne',
    'Fetch Live METAR': 'METAR en direct',
    'Sample CYVR': 'Exemple CYVR',
    'Sample CYYZ': 'Exemple CYYZ',
    'Decode & Apply': 'Décoder et appliquer',
    'Station / UTC': 'Station / UTC',
    'Wind': 'Vent',
    'Visibility / Wx': 'Visibilité / Météo',
    'Clouds / Ceiling': 'Nuages / Plafond',
    'Temp / Dewpoint': 'Temp. / Pt rosée',
    'Altimeter': 'Altimètre',
    'Enter a valid 4-letter Canadian ICAO code (e.g., CYVR, CYYZ, CYUL, CYYC).': 'Saisissez un code OACI canadien valide à 4 lettres (ex. CYVR, CYYZ, CYUL, CYYC).',
    'Density Altitude & Cold Battery': 'Altitude-densité et batterie froide',
    'Rotor thrust efficiency & cold-weather LiPo endurance derating': 'Efficacité de poussée rotor et réduction d’autonomie LiPo par temps froid',
    'Field Elev (ft ASL)': 'Alt. terrain (pi ASL)',
    'Ambient Temp (°C)': 'Temp. ambiante (°C)',
    'Altimeter (inHg)': 'Altimètre (poHg)',
    'Density Altitude': 'Altitude-densité',
    'Rotor Thrust': 'Poussée rotor',
    'LiPo Endurance': 'Autonomie LiPo',
    'Nominal': 'Nominale',
    '100% (Nominal)': '100 % (Nominale)',
    'High DA (-15%+ thrust)': 'AD élevée (-15 %+ poussée)',
    'Reduced (-5 to -10%)': 'Réduite (-5 à -10 %)',
    '~65% (Severe Cold)': '~65 % (Froid extrême)',
    '~80% (Cold Derate)': '~80 % (Froid)',
    '~90% (Cool)': '~90 % (Frais)',
    '~90% (Heat Stress)': '~90 % (Chaleur)',
    'Auto-syncs temperature and altimeter when you decode a METAR.': 'Synchronise automatiquement la température et l’altimètre lors du décodage METAR.',
    'Air density and battery temperatures are within nominal operating range.': 'La densité de l’air et la température batterie sont dans la plage nominale.',
    'Extreme cold: pre-warm LiPo packs to ≥ 20 °C before launch and hover 30s to check voltage sag.': 'Froid extrême : préchauffez les LiPo à ≥ 20 °C avant le vol et faites un stationnaire de 30 s pour surveiller la chute de tension.',
    'Freezing temperatures increase LiPo internal resistance. Pre-warm packs and land at ≥ 30% battery.': 'Le gel augmente la résistance interne des LiPo. Préchauffez les batteries et atterrissez à ≥ 30 %.',
    'Cool ambient air: expect ~10% shorter flight endurance; monitor battery voltage under climb.': 'Air frais : prévoyez ~10 % d’autonomie en moins; surveillez la tension en montée.',
    'High ambient heat & density altitude: watch motor/battery temps and avoid full-throttle sustained climbs.': 'Chaleur et altitude-densité élevées : surveillez les températures moteurs/batterie et évitez les montées prolongées à plein régime.',
    'Altitude & Aerodrome Proximity (CARs 901.25 & 901.47)': 'Altitude et proximité des aérodromes (RAC 901.25 et 901.47)',
    'Planned Altitude (ft AGL)': 'Altitude prévue (pi AGL)',
    'Nearest Airport (km)': 'Aéroport le plus proche (km)',
    'Nearest Heliport (km)': 'Héliport le plus proche (km)',
    'Operating within 61 m (200 ft) horizontally of a structure (+100 ft / 30 m above structure)': 'Vol à ≤ 61 m (200 pi) horizontalement d’une structure (+100 pi / 30 m au-dessus)',
    'Within 5.6 km (3 NM) of a military aerodrome (requires DND permission)': 'À moins de 5,6 km (3 NM) d’un aérodrome militaire (autorisation MDN requise)',
    'Coordinates copied to clipboard.': 'Coordonnées copiées dans le presse-papiers.',
    'Coordinates copied.': 'Coordonnées copiées.',
    'Copy ready — select from field.': 'Copie prête — sélectionnez le champ.',
    'Enter Lat, Lng coordinates (e.g., 49.1747, -123.1516) and tap Fetch Live Wind again.': 'Saisissez des coordonnées Lat, Lon (ex. 49.1747, -123.1516) puis appuyez sur Vent en direct.',

    // --- Logbook View ---
    'Log Completed Flight': 'Enregistrer un vol',
    'CAR 901.48: Retain flight logs ≥ 12 mos (maintenance ≥ 24 mos)': 'RAC 901.48 : conserver carnets de vol ≥ 12 mois (entretien ≥ 24 mois)',
    'Editing Entry': 'Modification en cours',
    'Date': 'Date',
    'Duration (minutes)': 'Durée (minutes)',
    'Location / Site': 'Lieu / Site',
    'Aircraft / Reg #': 'Appareil / Imm.',
    'Battery Used (auto +1 cycle)': 'Batterie utilisée (+1 cycle auto)',
    'None / Not tracked': 'Aucune / Non suivie',
    'Pilot & Crew (PIC / VO — CAR 901.48)': 'Pilote et équipage (CDB / OV — RAC 901.48)',
    'Notes (Auth #, wind, etc.)': 'Notes (n° autorisation, vent, etc.)',
    'Cancel Edit': 'Annuler',
    'Save Changes': 'Enregistrer',
    'Add Flight to Logbook': 'Ajouter au carnet de vol',
    'Backup & Data': 'Sauvegarde et données',
    'Everything stays in your browser. Export a JSON backup before switching devices.': 'Tout reste stocké localement dans votre navigateur. Exportez une sauvegarde JSON avant de changer d’appareil.',
    'Export JSON Backup': 'Exporter sauvegarde JSON',
    'Import JSON Backup': 'Importer sauvegarde JSON',
    'Clear All Local Data': 'Effacer toutes les données',
    'Erase all saved logs, profiles, and settings?': 'Effacer tous les carnets, profils et réglages ?',
    'Yes, Erase': 'Oui, effacer',
    'Cancel': 'Annuler',
    'Flight Time Summary': 'Résumé du temps de vol',
    'Export CSV': 'Exporter CSV',
    'Search Flights': 'Rechercher des vols',
    'Filter by Aircraft': 'Filtrer par appareil',
    'All Aircraft': 'Tous les appareils',
    'Filter by Mode': 'Filtrer par mode',
    'All Modes': 'Tous les modes',
    'No flights match your current search or filters.': 'Aucun vol ne correspond à votre recherche ou vos filtres.',
    'No flights logged yet.': 'Aucun vol enregistré pour l’instant.',
    'Edit': 'Modifier',
    'Delete': 'Supprimer',

    // --- Exam & Flight Review View ---
    'Advanced & Level 1 Complex Exam Prep': 'Examen Avancé & Complexe Niveau 1 (BVLOS)',
    '100-Q Bank • 80% Pass': 'Banque 100 Q • Seuil 80 %',
    'Quick 10': 'Rapide 10',
    '10 random • Instant': '10 aléatoires • Immédiat',
    'Full Exam (50)': 'Examen complet (50)',
    '60:00 timer • TC format': 'Chrono 60:00 • Format TC',
    'L1 Complex (15)': 'Complexe N1 (15)',
    'Lower-Risk BVLOS': 'BVLOS faible risque',
    'Weak Spots': 'Points faibles',
    '0 due • Spaced rep': '0 à revoir • Rép. espacée',
    'Track as you quiz': 'Suivi au fil des quiz',
    'Flight Review': 'Révision en vol',
    'TP 15395 / Std 921.02': 'TP 15395 / Norme 921.02',
    'Quick 10 • Instant Feedback': 'Rapide 10 • Correction immédiate',
    'Full Mock Exam (50 Qs) • 60:00 Limit': 'Examen blanc (50 Q) • Limite 60:00',
    'Targeted Review • Instant Feedback': 'Révision ciblée • Correction immédiate',
    'Reviewing Missed': 'Révision des erreurs',
    'New Set': 'Nouvelle série',
    'Flag': 'Marquer',
    'Flagged': 'Marquée',
    'Previous': 'Précédent',
    'Next': 'Suivant',
    'Submit Exam': 'Soumettre l’examen',
    'Confirm Submit': 'Confirmer',
    'Keep Reviewing': 'Continuer',
    'Correct': 'Correct',
    'Not Quite': 'Inexact',
    'See Results': 'Voir les résultats',
    'Next Question': 'Question suivante',
    'PASS (≥ 80%)': 'RÉUSSI (≥ 80 %)',
    'REVIEW NEEDED (< 80%)': 'À RÉVISER (< 80 %)',
    'Solid grasp of TP 15263E Small Advanced Operations.': 'Bonne maîtrise des opérations avancées (TP 15263F).',
    'Review your weak domains below and drill the missed items.': 'Révisez vos domaines faibles ci-dessous et reprenez les questions manquées.',
    'TP 15263E Domain Breakdown': 'Répartition par domaine TP 15263F',
    'Exam Readiness & Spaced Repetition': 'Préparation examen et répétition espacée',
    'No attempts yet': 'Aucune tentative',
    'Complete a Quick 10 or 50-Q Exam to track your readiness trend.': 'Terminez un Rapide 10 ou un Examen 50 Q pour suivre votre progression.',
    'New 50-Q Exam': 'Nouvel Examen 50 Q',
    'New L1 Complex': 'Nouveau Complexe N1',
    'New Weak Spots': 'Nouveaux Points faibles',
    'New Quick 10': 'Nouveau Rapide 10',
    '✓ Correct': '✓ Correct',
    '✕ Missed': '✕ Manquée',
    'Unanswered': 'Sans réponse',
    'Your answer:': 'Votre réponse :',
    'Correct:': 'Bonne réponse :',

    // Exam domains
    'Air Law': 'Droit aérien',
    'Meteorology': 'Météorologie',
    'Navigation': 'Navigation',
    'Human Factors': 'Facteurs humains',
    'General Knowledge': 'Connaissances générales',
    'Flight Operations': 'Opérations de vol',
    'Theory of Flight': 'Théorie du vol',
    'Radiotelephony': 'Radiotéléphonie',
    'Level 1 Complex': 'Complexe Niveau 1',

    // --- Flight Review Trainer (TP 15395 / Std 921.02) ---
    'Flight Review Trainer • TP 15395 / Std 921.02': 'Préparation Révision en vol • TP 15395 / Std 921.02',
    'Competency-based Pass/Fail evaluation (not a 1–4 numeric scale)': 'Évaluation par compétences Réussite/Échec (sans échelle numérique 1–4)',
    'Print Score Sheet': 'Imprimer grille',
    'Reset All Prep': 'Réinitialiser',
    'Oral Q&A': 'Oral',
    'Oral Q&A (18)': 'Oral (18)',
    'Maneuvers': 'Manœuvres',
    'Maneuvers (5)': 'Manœuvres (5)',
    '60s Briefing': 'Briefing 60 s',
    'All': 'Tout',
    'Regs & Docs': 'Règles & Docs',
    'Airspace & Wx': 'Espace & Météo',
    'Emergencies': 'Urgences',
    'Systems & Ops': 'Systèmes & Ops',
    'Auto Audio': 'Audio auto',
    'Stop': 'Arrêt',
    'Shuffle': 'Mélanger',
    'Speak Q': 'Lire Q',
    'Speak A': 'Lire R',
    'Confident': 'Maîtrisé',
    'Practice': 'À pratiquer',
    'Model Reviewer Answer': 'Réponse modèle attendue',
    'Show Model Answer': 'Afficher la réponse modèle',
    'Prev': 'Préc.',
    '✓ Marked Confident': '✓ Maîtrisé',
    'Mark Confident': 'Marquer maîtrisé',
    'No cards in this category.': 'Aucune carte dans cette catégorie.',
    '✓ Practiced': '✓ Pratiqué',
    'Mark Practiced': 'Marquer pratiqué',
    'Goal:': 'Objectif :',
    'Pass Criteria (Std 921.02):': 'Critères de réussite (Norme 921.02) :',
    '60-Second Pre-Flight Briefing Script': 'Script de briefing prévol (60 secondes)',
    'Auto-filled from your active drone, Pilot Profile, Site & Wind. Read out loud to your Flight Reviewer.': 'Prérempli selon votre appareil, profil pilote, site et vent. À lire à voix haute à votre évaluateur.',
    'Copy Script': 'Copier le script',
    'Print Site Survey': 'Imprimer relevé',
    'Pro Tip for Review Day:': 'Conseil le jour de la révision :',
    'Narrate what you’re checking': 'Commentez à voix haute ce que vous vérifiez',
    'before': 'avant',
    'touching the sticks—reviewers score your decision-making and hazard scan just as heavily as smooth flying. If wind feels sketchy or a plane flies overhead, calling a hold or yielding immediately earns you points.': 'de toucher les commandes : les évaluateurs jugent votre prise de décision et votre veille des dangers autant que votre pilotage. Si le vent est douteux ou qu’un aéronef approche, annoncer une attente ou céder le passage vous fait gagner des points.',

    // FR Checklist Groups & 16 items
    '1. Documents & Checklists Pack': '1. Dossier documents et listes',
    'Small Advanced Exam pass confirmation (≥ 80%)': 'Confirmation de réussite à l’examen Avancé (≥ 80 %)',
    'Printed or digital reference from Transport Canada Drone Management Portal.': 'Référence imprimée ou numérique du Portail de gestion des drones de Transports Canada.',
    'Government-issued photo ID': 'Pièce d’identité officielle avec photo',
    'Matches your name on the Drone Management Portal exactly.': 'Correspond exactement au nom sur le Portail de gestion des drones.',
    'Certificate of Registration + marked airframe': 'Certificat d’immatriculation et appareil marqué',
    'Registration number visibly marked on exterior of RPAS (≥ 250 g).': 'Numéro d’immatriculation clairement visible sur l’extérieur du SATP (≥ 250 g).',
    'Operating manual & written checklists': 'Manuel d’utilisation et listes écrites',
    'Site survey, Normal pre-flight, and Emergency checklists ready on site (CAR 901.30).': 'Relevé de site, listes normale et d’urgence disponibles sur place (RAC 901.30).',

    '2. CAR 901.27 Site Survey & Oral Brief': '2. Relevé RAC 901.27 et briefing oral',
    'Walk through full CAR 901.27 site survey': 'Présenter le relevé de site RAC 901.27 complet',
    'Cover operational boundaries, airspace class, altitudes/routes, obstacles, aerodromes, bystanders, and weather.': 'Couvrir limites opérationnelles, classe d’espace aérien, altitudes/routes, obstacles, aérodromes, personnes et météo.',
    'Airspace check, NOTAMs & NAV Drone workflow': 'Vérification espace aérien, NOTAM et NAV Drone',
    'Show how you check active NOTAMs, request controlled airspace auth, and locate ATC contact numbers.': 'Montrer comment vérifier les NOTAM actifs, demander une autorisation et trouver les numéros ATC.',
    'Battery limits, RTH height & lost-link config': 'Limites batterie, hauteur RTH et perte de liaison',
    'Set RTH above tallest nearby obstacle; state your low/critical battery abort thresholds.': 'Régler le RTH au-dessus du plus haut obstacle proche; énoncer les seuils batterie faible/critique.',
    'Crew fitness (IMSAFE) & VO briefing': 'Aptitude équipage (IMSAFE) et briefing OV',
    'Confirm CAR 901.19 fitness, bystander buffer, and emergency landing zone before powering on.': 'Confirmer l’aptitude RAC 901.19, la marge spectateurs et la zone d’urgence avant la mise sous tension.',

    '3. Practical Flight Maneuvers (Std 921.02)': '3. Manœuvres pratiques en vol (Norme 921.02)',
    'Controlled takeoff & stable eye-level hover': 'Décollage contrôlé et stationnaire à hauteur des yeux',
    'Announce "Launching", climb smoothly to eye level, verify drift/controls/battery before departing.': 'Annoncer « Décollage », monter doucement à hauteur des yeux, vérifier dérive/commandes/batterie avant de partir.',
    'Box / rectangular circuit in VLOS': 'Circuit rectangulaire / boîte en VLOS',
    'Hold steady altitude and heading legs nose-out, side-on, and nose-in without staring at the screen.': 'Maintenir altitude et cap stables (nez éloigné, de côté, nez vers soi) sans fixer l’écran.',
    'Smooth figure-8 coordination': 'Huit coordonné fluide',
    'Demonstrate coordinated pitch, roll, and yaw turns at constant altitude and safe distance.': 'Démontrer des virages coordonnés tangage/roulis/lacet à altitude constante et distance sécuritaire.',
    'Orbit / POI circle + distance judgment': 'Orbite / Cercle POI et jugement des distances',
    'Maintain consistent radius around a fixed point and accurately estimate distance to obstacles/people.': 'Maintenir un rayon constant autour d’un point fixe et estimer avec précision les distances aux obstacles/personnes.',

    '4. Emergency Drills & Post-Flight': '4. Exercices d’urgence et après-vol',
    'Lost C2 Link & Flyaway verbal drill': 'Exercice oral perte liaison C2 et échappée (flyaway)',
    'State failsafe behavior, antenna/LOS steps, and immediate ATC notification if entering controlled airspace.': 'Énoncer la sécurité intégrée, les gestes antenne/LOS et l’avis immédiat à l’ATC si espace contrôlé.',
    'Simulated manned aircraft incursion': 'Simulation d’intrusion d’aéronef habité',
    'Immediately yield right-of-way, descend safely, and land until the sky is clear.': 'Céder immédiatement la priorité, descendre prudemment et atterrir jusqu’à ce que le ciel soit dégagé.',
    'Reviewer-called emergency & precision landing': 'Urgence simulée et atterrissage de précision',
    'Handle GPS/sensor/power fault calmly and land cleanly inside the designated landing zone.': 'Gérer calmement une panne GPS/capteur/batterie et poser proprement dans la zone désignée.',
    'Post-flight shutdown, inspection & logbook': 'Arrêt après-vol, inspection et carnet',
    'Power down props-safe, inspect frame/batteries, and record flight duration + PIC name (CAR 901.48).': 'Arrêter hélices sécurisées, inspecter cellule/batteries et consigner la durée + nom du CDB (RAC 901.48).',

    // FR 18 Oral Q&A Cards
    'What documents must be immediately accessible during an Advanced RPAS flight?': 'Quels documents doivent être immédiatement accessibles lors d’un vol SATP Avancé ?',
    '1) Pilot Certificate — Advanced Operations + gov’t photo ID; 2) Certificate of Registration (and registration # marked on the drone); 3) Manufacturer operating manual (CAR 901.30); 4) Written site survey, normal & emergency checklists; 5) Any active NAV CANADA authorization or SFOC.': '1) Certificat pilote — Opérations avancées + pièce d’identité officielle; 2) Certificat d’immatriculation (et n° marqué sur le drone); 3) Manuel du fabricant (RAC 901.30); 4) Relevé de site, listes normale et d’urgence écrites; 5) Autorisation NAV CANADA ou COAS actif.',
    'How often do you need a recency activity to keep flying legally?': 'À quelle fréquence faut-il une activité de mise à jour des connaissances pour voler légalement ?',
    'Every 24 months under CAR 901.65 (flight review, written exam, or approved recurrent training).': 'Tous les 24 mois selon le RAC 901.65 (révision en vol, examen écrit ou formation périodique approuvée).',
    'How long must you retain flight records and maintenance records?': 'Combien de temps devez-vous conserver les dossiers de vol et d’entretien ?',
    'Under CAR 901.48: retain flight records (including PIC/VO names and flight time) for at least 12 months, and maintenance/modification/repair records (including who did the work) for at least 24 months.': 'Selon le RAC 901.48 : dossiers de vol (incluant noms CDB/OV et temps de vol) pendant au moins 12 mois; dossiers d’entretien/modification/réparation (incluant l’exécutant) pendant au moins 24 mois.',
    'When are you required to STOP flying and complete an incident analysis?': 'Quand devez-vous CESSER de voler et effectuer une analyse d’incident ?',
    'Under CAR 901.49: after any injury requiring medical attention, unintended contact with a person, unanticipated airframe/C2 damage, breach of horizontal/altitude boundaries, collision risk with another aircraft, flyaway, or police/CADORS report. Document cause analysis & corrective action and keep for 12 months.': 'Selon le RAC 901.49 : après toute blessure nécessitant des soins, contact involontaire avec une personne, dommage imprévu cellule/C2, dépassement de limites, risque de collision, échappée (flyaway) ou rapport police/CADORS. Documenter l’analyse des causes et les correctifs (conserver 12 mois).',
    'When must you notify the Transportation Safety Board (TSB)?': 'Quand devez-vous aviser le Bureau de la sécurité des transports (BST) ?',
    'Immediately for any serious injury, fatality, or collision involving a manned aircraft (1-800-387-3557).': 'Immédiatement pour toute blessure grave, décès ou collision avec un aéronef habité (1-800-387-3557).',
    'Walk me through every item in a CAR 901.27 site survey.': 'Énumérez tous les éléments d’un relevé de site RAC 901.27.',
    'Boundaries of the operation, airspace class & regulatory rules, planned altitudes & routes, proximity to obstacles/wires/terrain, proximity to aerodromes & manned traffic, proximity to uninvolved people, and current/forecast weather conditions.': 'Limites de l’opération, classe d’espace aérien et règles, altitudes/routes prévues, proximité des obstacles/fils/relief, proximité des aérodromes et du trafic habité, proximité des personnes non impliquées, et météo actuelle/prévue.',
    'What is your maximum legal altitude without an SFOC?': 'Quelle est votre altitude légale maximale sans COAS ?',
    '400 ft (122 m) AGL — or up to 100 ft (30 m) above a building/structure when operating within 200 ft (61 m) horizontally of it (CAR 901.25).': '400 pi (122 m) AGL — ou jusqu’à 100 pi (30 m) au-dessus d’une structure si vous évoluez à ≤ 200 pi (61 m) horizontalement (RAC 901.25).',
    'How do you check if you are in controlled airspace and request authorization?': 'Comment vérifiez-vous si vous êtes en espace aérien contrôlé et demandez-vous une autorisation ?',
    'Check the NRC Drone Site Selection Tool or NAV Drone viewer for airspace class and restrictions. For Class C/D/E controlled airspace with a 922.04-declared RPAS, submit a Flight Authorization request in NAV Drone and save the local ATC phone number.': 'Vérifiez l’outil CNRC ou NAV Drone pour la classe d’espace et les restrictions. En Classe C/D/E avec un SATP déclaré 922.04, soumettez une demande d’autorisation dans NAV Drone et gardez le n° de l’ATC local.',
    'How do you check NOTAMs before a flight?': 'Comment consultez-vous les NOTAM avant un vol ?',
    'Via NAV CANADA’s CFPS / NAV Drone app — look for temporary airspace closures, wildfire TFRs, cranes, UAS activity, or aerodrome changes in UTC (Zulu) time.': 'Via le CFPS de NAV CANADA ou l’appli NAV Drone — repérez les fermetures temporaires, feux de forêt, grues, activités SATP ou changements d’aérodrome en heure UTC (Zoulou).',
    'What are the weather limitations for flying under CARs Part IX?': 'Quelles sont les limites météorologiques sous la Partie IX du RAC ?',
    'Weather must allow continuous unaided VLOS (no fog/low cloud obscuring the drone), stay within the manufacturer’s wind/gust/temperature limits, and have NO icing or expected icing conditions (CAR 901.28–901.29).': 'La météo doit permettre un VLOS continu sans aide (sans brouillard ni nuage bas), rester dans les limites vent/rafales/température du fabricant et ne présenter AUCUN givrage présent ou prévu (RAC 901.28–901.29).',
    'How close can you fly to a certified airport, heliport, or military aerodrome?': 'À quelle distance pouvez-vous voler d’un aéroport certifié, d’un héliport ou d’un aérodrome militaire ?',
    'Basic ops must stay > 5.6 km (3 NM) from airports and > 1.9 km (1 NM) from heliports. Advanced ops may enter with established procedures / NAV CANADA authorization. Within 5.6 km of a military aerodrome requires written DND permission + SFOC.': 'De base : > 5,6 km (3 NM) des aéroports et > 1,9 km (1 NM) des héliports. Avancé : entrée permise avec procédure établie / autorisation NAV CANADA. À < 5,6 km d’un aérodrome militaire : permission écrite du MDN + COAS.',
    'What happens if you lose your C2 (controller) link mid-flight?': 'Que faites-vous en cas de perte de liaison C2 (radiocommande) en vol ?',
    'Maintain unaided visual contact, reposition antennas/yourself for better LOS, and verify the pre-set failsafe (RTH above tallest obstacle, Hover, or Land) triggers. Clear the landing zone before automatic touchdown.': 'Garder le contact visuel sans aide, repositionner les antennes/vous-même pour rétablir la ligne de vue et vérifier que la sécurité intégrée (RTH au-dessus des obstacles, stationnaire ou atterrissage) s’active. Dégager la zone avant l’atterrissage automatique.',
    'Your drone suddenly stops responding and heads toward Class C airspace. What do you do?': 'Votre drone cesse soudainement de répondre et se dirige vers une Classe C. Que faites-vous ?',
    'Try triggering RTH or switching flight mode (e.g., Sport/ATTI) to regain control. Note heading, altitude, speed, and remaining battery. Immediately call the appropriate ATC unit / Tower because a flyaway entering controlled or Class F restricted airspace requires instant notification.': 'Tenter d’activer le RTH ou changer de mode (Sport/ATTI) pour reprendre le contrôle. Noter cap, altitude, vitesse et batterie restante. Appeler immédiatement l’ATC/tour concernée : une échappée vers l’espace contrôlé ou Classe F réglementée exige un avis instantané.',
    'A helicopter or floatplane appears nearby during your flight. What is your response?': 'Un hélicoptère ou hydravion apparaît à proximité durant votre vol. Quelle est votre réaction ?',
    'Manned aircraft ALWAYS have right-of-way. Immediately announce traffic, steer clear of its flight path, descend rapidly to a safe low altitude, and land until the airspace is completely clear.': 'Les aéronefs habités ont TOUJOURS priorité. Annoncer immédiatement le trafic, s’écarter de sa trajectoire, descendre rapidement à basse altitude sûre et atterrir jusqu’au dégagement complet.',
    'What are your low-battery and critical-battery thresholds, and what if a LiPo starts smoking?': 'Quels sont vos seuils de batterie faible/critique, et que faire si une LiPo fume ?',
    'Typical plan: Low Battery warning (25–30%) = abort mission and head back to pad; Critical (10–15%) = immediate controlled landing at nearest safe ELZ. If a pack swells, sparks, or smokes: land immediately away from people/combustibles, disconnect safely, do NOT touch bare-handed, use sand/Class D or CO₂ if available (keep water/coolant away from active hazards).': 'Plan type : faible (25–30 %) = abandonner et rentrer; critique (10–15 %) = atterrissage contrôlé immédiat sur la zone d’urgence la plus proche. Si une batterie gonfle, fait des étincelles ou fume : poser loin des personnes/combustibles, débrancher prudemment, ne pas toucher à mains nues, utiliser sable/Classe D ou CO₂ si disponible.',
    'Why does taking off from a steel deck or reinforced concrete cause flyaways?': 'Pourquoi décoller d’un pont d’acier ou de béton armé peut-il causer une échappée ?',
    'Ferrous rebar/steel distorts the drone’s magnetometer (compass), causing conflicting heading data vs. GPS — leading to erratic yaw or "toilet-bowling." Move a few metres away or use a raised non-metallic pad.': 'L’acier/ferraillage déforme le magnétomètre (boussole), créant un conflit de cap avec le GPS (lacet erratique ou spirale). Éloignez-vous de quelques mètres ou utilisez une aire surélevée non métallique.',
    'What rules apply to a Visual Observer (VO)?': 'Quelles règles s’appliquent à un observateur visuel (OV) ?',
    'Must hold direct, timely comms with the pilot, monitor only ONE drone at a time, NOT operate a moving vehicle/vessel/aircraft while observing (CAR 901.20), and meet CAR 901.19 fitness rules (12h alcohol, unimpaired).': 'Doit maintenir des communications directes et opportunes avec le pilote, surveiller UN seul drone à la fois, NE PAS conduire de véhicule/bateau/aéronef en mouvement (RAC 901.20) et respecter le RAC 901.19 (12 h sans alcool, lucide).',
    'How do you calculate the horizontal distance from uninvolved bystanders during your flight?': 'Comment évaluez-vous la distance horizontale des personnes non impliquées en vol ?',
    'Standard VLOS = ≥ 30 m (100 ft). Near People (922.05) = ≥ 5 m (16.4 ft). Over People (922.06) = < 5 m or directly over. Medium (> 25 kg) without PVD = > 152.4 m (500 ft). Use visual landmarks on the ground before launch (e.g., 30 m ≈ 6 car lengths / 100 ft).': 'VLOS standard = ≥ 30 m (100 pi). Près (922.05) = ≥ 5 m (16,4 pi). Au-dessus (922.06) = < 5 m. Moyen (> 25 kg) sans DPP = > 152,4 m (500 pi). Utilisez des repères visuels au sol avant le vol (30 m ≈ 6 voitures / 100 pi).',

    // FR 5 Maneuvers
    '1. Takeoff & Eye-Level Hover': '1. Décollage et stationnaire à hauteur des yeux',
    'Confirm aircraft stability, compass, wind drift, and control response before leaving the launch area.': 'Confirmer stabilité, boussole, dérive due au vent et réponse des commandes avant de quitter l’aire de décollage.',
    'Callout: “Area clear — launching.”': 'Annonce : « Zone dégagée — décollage. »',
    'Smooth vertical climb to 1.5–2 m; hold steady 10–15 s; check yaw/pitch/roll & battery voltage; announce clear departure.': 'Montée verticale douce à 1,5–2 m; tenir stable 10–15 s; vérifier lacet/tangage/roulis et tension batterie; annoncer le départ.',
    '2. Rectangular / Box Circuit': '2. Circuit rectangulaire (boîte)',
    'Show confident orientation control moving away, across, toward (nose-in), and landing without screen fixation.': 'Démontrer une bonne maîtrise d’orientation (éloignement, travers, nez vers soi) et atterrissage sans fixer l’écran.',
    'Callout: “Starting box pattern — eyes on aircraft.”': 'Annonce : « Début du circuit boîte — vue sur l’appareil. »',
    'Crisp 90° corners, consistent altitude & speed, smooth nose-in corrections (watch reversed roll!), stay inside operational boundary.': 'Virages francs à 90°, altitude et vitesse constantes, corrections douces nez vers soi (attention au roulis inversé!), rester dans les limites.',
    '3. Coordinated Figure-8': '3. Huit coordonné',
    'Prove smooth multi-axis stick coordination (pitch + roll + yaw together) at constant altitude.': 'Démontrer une coordination fluide multi-axes (tangage + roulis + lacet) à altitude constante.',
    'Callout: “Entering figure-8 — clear left and right.”': 'Annonce : « Entrée en huit — gauche et droite dégagées. »',
    'Two balanced loops crossing over centre pad, no jerky stops or altitude swings, keep UNAIDED VLOS throughout.': 'Deux boucles équilibrées se croisant au-dessus du tapis central, sans à-coups ni variation d’altitude, VLOS SANS AIDE continu.',
    '4. Orbit / POI Circle': '4. Orbite / Cercle POI',
    'Circle a fixed reference point while keeping constant radius, altitude, and nose aimed inward.': 'Tourner autour d’un point fixe à rayon et altitude constants, nez orienté vers le centre.',
    'Callout: “Orbiting target at [X] m radius.”': 'Annonce : « Orbite autour de la cible à [X] m de rayon. »',
    'Smooth lateral + yaw coordination, accurate distance estimation to the point of interest, continuous obstacle scan.': 'Coordination latérale + lacet fluide, estimation précise de la distance au point d’intérêt, veille continue des obstacles.',
    '5. Emergency & Precision Landing': '5. Atterrissage d’urgence et de précision',
    'Respond calmly to a reviewer-called fault and bring the aircraft safely down on the landing pad.': 'Réagir calmement à une panne annoncée par l’évaluateur et poser l’appareil en sécurité sur l’aire.',
    'Callout: “Returning to pad — clear for landing.”': 'Annonce : « Retour à l’aire — dégagé pour l’atterrissage. »',
    'Immediate hazard/ELZ decision, verbalized actions (e.g., ATTI/GPS loss or manned traffic), gentle touchdown inside pad, safe prop shutdown.': 'Décision immédiate danger/zone d’urgence, actions verbalisées (panne ATTI/GPS ou trafic), posé doux dans la zone, arrêt sûr des hélices.',

    // --- Footer ---
    'Pilot-in-Command Notice:': 'Avis au commandant de bord :',
    'Educational & pre-flight aid only. Always verify official airspace, NOTAMs, and current regulations via': 'Aide éducative et prévol uniquement. Vérifiez toujours l’espace aérien officiel, les NOTAM et la réglementation en vigueur auprès de',
    'Transport Canada': 'Transports Canada',
    'and NAV CANADA before launch.': 'et NAV CANADA avant le décollage.',
    'CARs Part IX • Made in Canada • Offline-First PWA': 'RAC Partie IX • Fait au Canada • PWA hors ligne',
    '• Shortcuts: ←/→ tabs, Esc close': '• Raccourcis : ←/→ onglets, Échap fermer',
    'Microdrone Rules (<250 g)': 'Règles microdrones (<250 g)',

    // --- Modals Common ---
    'Close': 'Fermer',
    'Quick Reference': 'Aide rapide',

    // --- Share Modal ---
    'Offline-First PWA': 'PWA hors ligne',
    'Share & Install RPAS.OPS': 'Partager et installer RPAS.OPS',
    'Scan to Open on Phone (Offline QR)': 'Scanner pour ouvrir sur téléphone (QR hors ligne)',
    'Copy Link': 'Copier le lien',
    'Share...': 'Partager…',
    '100% offline QR generator • Zero tracking • Free PWA': 'Générateur QR 100 % hors ligne • Zéro suivi • PWA gratuite',
    'iPhone / iPad (Safari)': 'iPhone / iPad (Safari)',
    'Open the link in': 'Ouvrez le lien dans',
    'Tap the': 'Appuyez sur l’icône',
    'icon (square + arrow)': '(carré + flèche)',
    'Tap': 'Appuyez sur',
    'Add to Home Screen': 'Sur l’écran d’accueil',
    'Android (Chrome)': 'Android (Chrome)',
    'in the top bar': 'dans la barre supérieure',
    'Or menu (⋮) →': 'Ou menu (⋮) →',
    'Add to Home screen': 'Ajouter à l’écran d’accueil',
    'Auto-Updates:': 'Mises à jour auto :',
    'Every time you reopen RPAS.OPS online, it quietly downloads the latest version and pops up a': 'À chaque réouverture en ligne, RPAS.OPS télécharge la dernière version et affiche un bandeau',
    'Reload': 'Recharger',
    'toast.': '.',

    // --- Emergency Modal ---
    'In-Flight Emergency Procedures': 'Procédures d’urgence en vol',
    'Local ATC / Tower / FIC Phone (Saved Locally)': 'Téléphone ATC / Tour / CIV local (enregistré localement)',
    'Call ATC': 'Appeler ATC',
    'NAV CANADA FIC (1-866-WXBRIEF)': 'CIV NAV CANADA (1-866-WXBRIEF)',
    'TSB 24/7 (1-800-387-3557)': 'BST 24/7 (1-800-387-3557)',
    'Flyaway / Controlled Airspace Entry': 'Échappée (flyaway) / Entrée en espace contrôlé',
    'Trigger Return-to-Home (RTH) or switch to manual ATTI/Sport mode to regain directional control.': 'Déclencher le retour au point de départ (RTH) ou passer en mode manuel ATTI/Sport pour reprendre le contrôle.',
    'Note last known heading, altitude, speed, and remaining battery endurance.': 'Noter le dernier cap, l’altitude, la vitesse et l’autonomie batterie restante.',
    'Notify Air Traffic Control immediately if the flyaway is likely to enter controlled airspace.': 'Aviser immédiatement le contrôle aérien (ATC) si le drone risque d’entrer en espace contrôlé.',
    'Lost C2 (Command & Control) Link': 'Perte de liaison C2 (commande et contrôle)',
    'Check controller antennas and move to an unobstructed line-of-sight position.': 'Vérifier les antennes de la radiocommande et se déplacer vers une ligne de vue dégagée.',
    'Maintain unaided visual contact and verify the configured failsafe (RTH, Hover, or Land) engages.': 'Maintenir le contact visuel sans aide et vérifier l’activation de la sécurité intégrée (RTH, stationnaire ou atterrissage).',
    'Clear the landing zone of bystanders before automatic touchdown.': 'Dégager toute personne de la zone d’atterrissage avant le posé automatique.',
    'Manned Aircraft Encounter': 'Rencontre avec un aéronef habité',
    'Give way immediately — manned aircraft always have right-of-way under CARs Part IX.': 'Céder immédiatement la priorité — les aéronefs habités ont toujours priorité sous la Partie IX du RAC.',
    'Descend rapidly to a safe altitude or steer clear of the aircraft flight path.': 'Descendre rapidement à une altitude sûre ou s’écarter de la trajectoire de l’aéronef.',
    'Land and hold on the ground until airspace is completely clear.': 'Atterrir et rester au sol jusqu’au dégagement complet de l’espace aérien.',
    'Critical Battery / Propulsion Fault': 'Batterie critique / Panne de propulsion',
    'Abort the mission immediately and descend toward the nearest clear emergency landing zone.': 'Abandonner immédiatement la mission et descendre vers la zone d’atterrissage d’urgence dégagée la plus proche.',
    'Call out loudly to warn nearby people to clear the landing area.': 'Avertir à voix haute les personnes à proximité de dégager la zone.',
    'Power down and inspect airframe/batteries before any further flight.': 'Couper l’alimentation et inspecter cellule et batteries avant tout nouveau vol.',
    'Post-Incident Stop-Work (CAR 901.49)': 'Arrêt après incident (RAC 901.49)',
    'STOP all RPAS operations immediately after any injury, unintended contact with a person, unanticipated airframe/C2 damage, boundary/altitude breach, manned-aircraft conflict, or flyaway.': 'ARRÊTER immédiatement toute opération SATP après une blessure, un contact involontaire avec une personne, un dommage imprévu cellule/C2, un dépassement de limites, un conflit avec un aéronef habité ou une échappée.',
    'Document a written cause analysis and corrective action record before resuming operations (retain record ≥ 12 months).': 'Rédiger une analyse des causes et les mesures correctives avant de reprendre les vols (conserver ≥ 12 mois).',
    'Notify TSB Canada (1-800-387-3557) for serious injury/fatality or collision with manned aircraft.': 'Aviser le BST Canada (1-800-387-3557) en cas de blessure grave, décès ou collision avec un aéronef habité.',

    // --- Fleet, Crew & Maintenance Hub ---
    'Fleet, Crew & Maintenance': 'Flotte, équipage et entretien',
    'Fleet & Crew Hub': 'Centre Flotte & Équipage',
    'Aircraft': 'Appareils',
    'Pilot & Docs': 'Pilote & Docs',
    'Batteries': 'Batteries',
    'Maintenance (901.48)': 'Entretien (901.48)',
    'Aircraft Catalog Dropdown': 'Catalogue d’aéronefs',
    '+ Add to Fleet': '+ Ajouter à la flotte',
    'No matching drone in catalog — use "Add Custom Aircraft" below.': 'Aucun drone correspondant — utilisez « Ajouter un appareil personnalisé » ci-dessous.',
    'No matching models — add custom below': 'Aucun modèle correspondant — ajoutez-le ci-dessous',
    'Add Custom Aircraft': 'Ajouter un appareil personnalisé',
    'Drone Model': 'Modèle de drone',
    'Weight Class': 'Catégorie de masse',
    'TC Registration #': 'N° immatriculation TC',
    'Max Wind (km/h)': 'Vent max (km/h)',
    'Declarations': 'Déclarations',
    'Save Aircraft Profile': 'Enregistrer l’appareil',
    'Active': 'Actif',
    'Select': 'Sélectionner',
    '24-Month Recency (CAR 901.65)': 'Mise à jour 24 mois (RAC 901.65)',
    'Last Exam, Flight Review, or Recurrent Training Date': 'Date du dernier examen, révision en vol ou formation périodique',
    'Pilot Credentials & Document Wallet (Auto-Fills PDF & Clearance)': 'Titres pilote et documents (préremplit PDF et autorisations)',
    'Pilot-in-Command Name': 'Nom du commandant de bord',
    'TC Pilot Certificate #': 'N° certificat pilote TC',
    'ROC-A # (VHF Radio)': 'N° CRO-A (radio VHF)',
    'Pilot Mobile Phone': 'Téléphone mobile du pilote',
    'Liability Insurance #': 'N° assurance responsabilité',
    'Battery Inventory Manager': 'Gestion de l’inventaire batteries',
    '+ Add': '+ Ajouter',
    'No individual batteries tracked yet.': 'Aucune batterie suivie individuellement.',
    'Storage OK': 'Stockage OK',
    'Charged': 'Chargée',
    'Mark Charged': 'Marquer chargée',
    'Mark Stored': 'Marquer stockée',
    'Log Maintenance / Inspection (CAR 901.48)': 'Consigner entretien / inspection (RAC 901.48)',
    'Action / Inspection': 'Action / Inspection',
    'Propeller Replacement': 'Remplacement d’hélices',
    'Firmware Update': 'Mise à jour micrologiciel',
    'Compass / IMU Calibration': 'Calibration boussole / IMU',
    'Airframe & Gimbal Inspection': 'Inspection cellule et nacelle',
    'Battery Health / Firmware Check': 'Vérification santé / micrologiciel batterie',
    'Other Maintenance': 'Autre entretien',
    'Completed Date': 'Date d’exécution',
    'Next Due Date (Optional)': 'Prochaine échéance (optionnel)',
    'Performed By (CAR 901.48(1)(b))': 'Exécuté par (RAC 901.48(1)(b))',
    'Notes / Part Model / Firmware': 'Notes / Pièce / Micrologiciel',
    '+ Log Maintenance': '+ Consigner entretien',
    'No CAR 901.48 maintenance records logged yet (retain ≥ 24 months).': 'Aucun registre d’entretien RAC 901.48 (conserver ≥ 24 mois).',
    'Maintenance record logged (CAR 901.48).': 'Entretien consigné (RAC 901.48).',

    // --- Clearance Router Modal ---
    'Clearance & Authorization Router': 'Guide des autorisations',
    'Contact Authority': 'Autorité à contacter',
    'Required Steps': 'Étapes requises',
    'Pre-Filled Request Template': 'Modèle de demande prérempli',
    'Copy Template': 'Copier le modèle',
    'Template copied to clipboard.': 'Modèle copié dans le presse-papiers.',
    'Airport / Heliport': 'Aéroport / Héliport',
    'Military (< 5.6 km)': 'Militaire (< 5,6 km)',
    'Advertised Event / SFOC': 'Événement / COAS',
    'National Park': 'Parc national',
    'Incident / Unsafe Flight': 'Incident / Vol dangereux',
    'NAV CANADA (via NAV Drone)': 'NAV CANADA (via NAV Drone)',
    'Aerodrome Operator (via CFS / NRC Tool)': 'Exploitant d’aérodrome (via CFS / outil CNRC)',
    'Department of National Defence (DND) + SFOC-RPAS': 'Ministère de la Défense nationale (MDN) + COAS-SATP',
    'Transport Canada RPAS Centre': 'Centre SATP de Transports Canada',
    'Parks Canada Field Unit Superintendent': 'Directeur d’unité de Parcs Canada',
    'Transport Canada / TSB Canada': 'Transports Canada / BST Canada',
    'Open NAV Drone Portal': 'Ouvrir portail NAV Drone',
    'Transport Canada SFOC Info': 'Infos COAS Transports Canada',
    'Apply for SFOC-RPAS (TC)': 'Demander un COAS-SATP (TC)',
    'Parks Canada Drone Rules': 'Règles drones Parcs Canada',
    'Report Drone Incident (TC)': 'Signaler un incident (TC)',
    'CAR 901.71 • Class C, D, or E Controlled Airspace (Small/Medium RPAS ≥ 250 g)': 'RAC 901.71 • Espace aérien contrôlé Classe C, D ou E (SATP ≥ 250 g)',
    'CAR 901.73 • Within 5.6 km (3 NM) of Certified Airport or 1.9 km (1 NM) of Heliport': 'RAC 901.73 • À < 5,6 km (3 NM) d’un aéroport certifié ou 1,9 km (1 NM) d’un héliport',
    'CAR 901.47(3) • Within 5.6 km (3 NM) of a Military Aerodrome': 'RAC 901.47(3) • À < 5,6 km (3 NM) d’un aérodrome militaire',
    'CAR 903.01 • Advertised Events (incl. Microdrones < 250 g), > 400 ft AGL, > 150 kg, or Complex BVLOS': 'RAC 903.01 • Événements annoncés (incl. microdrones < 250 g), > 400 pi AGL, > 150 kg ou BVLOS complexe',
    'National Parks Aircraft Access Regulations • Applies to ALL drones (incl. Microdrones)': 'Règlement sur l’accès par aéronef aux parcs nationaux • TOUS les drones (incl. microdrones)',
    'Mandatory reporting for serious injury, fatality, or manned-aircraft collision': 'Signalement obligatoire : blessure grave, décès ou collision avec aéronef habité',
    'Confirm your aircraft holds an active 922.04 safety assurance declaration.': 'Confirmez que votre appareil détient une déclaration 922.04 active.',
    'Submit an RPAS Flight Authorization request in NAV Drone (automatic or up to 48h for complex requests).': 'Soumettez une demande d’autorisation dans NAV Drone (automatique ou jusqu’à 48 h pour demandes complexes).',
    'Keep ATC phone number saved in your Emergency modal for active flights.': 'Gardez le n° de l’ATC enregistré dans votre fenêtre Urgence.',
    'Check the NRC Drone Site Selection Tool or Canada Flight Supplement (CFS) for the site’s established procedure.': 'Consultez l’outil CNRC ou le Supplément de vol Canada (CFS) pour la procédure établie.',
    'Contact the airport or heliport manager directly to coordinate your flight window and altitude.': 'Contactez directement le gestionnaire d’aéroport/héliport pour coordonner votre fenêtre et altitude.',
    'Monitor local ATF/MF traffic if equipped with a ROC-A certified VHF radio.': 'Surveillez le trafic local ATF/MF si vous disposez d’une radio VHF (CRO-A requis).',
    'Contact the base Wing Operations / Air Traffic Services unit listed in the CFS.': 'Contactez les opérations d’escadre / ATS de la base indiquées dans le CFS.',
    'Obtain written DND permission and an SFOC-RPAS before operating within 3 NM.': 'Obtenez l’autorisation écrite du MDN et un COAS-SATP avant de voler à moins de 3 NM.',
    'Obtain written permission from the event organizer and landowner (if applicable).': 'Obtenez la permission écrite de l’organisateur et du propriétaire foncier.',
    'Complete the SFOC-RPAS application form (AC 903-002) and email TC.RPASCentre-CentreSATP.TC@tc.gc.ca.': 'Remplissez la demande COAS-SATP (CI 903-002) et envoyez-la à TC.RPASCentre-CentreSATP.TC@tc.gc.ca.',
    'Apply early — processing fees and working-day service standards apply.': 'Faites la demande tôt — frais et délais de traitement applicables.',
    'Recreational drone flights are strictly prohibited in all Parks Canada places (fines up to $25,000).': 'Les vols récréatifs sont strictement interdits dans tous les sites de Parcs Canada (amendes jusqu’à 25 000 $).',
    'For commercial filming, research, or public safety, request a Restricted Activity / Film Permit from the specific park superintendent.': 'Pour tournage commercial, recherche ou sécurité publique, demandez un permis d’activité restreinte au directeur du parc.',
    'If a flyaway enters controlled airspace, call local ATC immediately.': 'Si une échappée pénètre un espace contrôlé, appelez l’ATC immédiatement.',
    'For serious injuries or collisions with manned aircraft, notify the Transportation Safety Board (TSB).': 'Pour blessure grave ou collision avec un aéronef habité, avisez le BST.',
    'Report unsafe operations or airspace occurrences via Transport Canada.': 'Signalez les opérations dangereuses ou événements d’espace aérien à Transports Canada.',

    // --- Aide-Mémoire Modal (4 tabs) ---
    'Offline Kneeboard • CARs Part IX': 'Planchette hors ligne • RAC Partie IX',
    'Advanced Pilot Aide-Mémoire': 'Aide-Mémoire pilote avancé',
    'Airspace & 922': 'Espace & 922',
    'Radio & Brief': 'Radio & Brief',
    'Regs & Docs': 'Règles & Docs',
    'Wx, Math & ICAO': 'Météo & OACI',
    'RPAS Standard 922 & Advanced Ops Matrix': 'Matrice Norme SATP 922 et Opérations avancées',
    'Mode / Std': 'Mode / Norme',
    'Bystanders': 'Spectateurs',
    'Key Requirement': 'Exigence clé',
    '≥ 30 m (100 ft)': '≥ 30 m (100 pi)',
    '≥ 5 m (16.4 ft)': '≥ 5 m (16,4 pi)',
    '< 5 m / Over': '< 5 m / Dessus',
    '≥ 1 km pop.': '≥ 1 km zone p.',
    '> 152.4 m (500 ft)': '> 152,4 m (500 pi)',
    'Uncontrolled only; > 5.6 km airport / > 1.9 km heliport; Basic Cert (14+)': 'Non contrôlé seul.; > 5,6 km aéroport / > 1,9 km héliport; Cert. de base (14+)',
    'Controlled airspace + NAV CANADA Auth + Adv Cert (16+)': 'Espace contrôlé + Aut. NAV CANADA + Cert. avancé (16+)',
    'Active 922.05 declaration (Near People) + Adv Cert': 'Déclaration 922.05 active (près des personnes) + Cert. avancé',
    'Active 922.06 declaration (Over People) + Adv Cert': 'Déclaration 922.06 active (au-dessus des personnes) + Cert. avancé',
    'Sheltered': 'Abritées',
    '≥ 30 m': '≥ 30 m',
    'Small RPAS only • ≤ 30 m above & ≤ 61 m from structure; ≤ 3.7 km': 'Petit SATP seul. • ≤ 30 m au-dessus et ≤ 61 m de la structure; ≤ 3,7 km',
    'Small RPAS only • Class G; Basic-cert VO; ≤ 3.7 km (2 NM)': 'Petit SATP seul. • Classe G; OV certifié Base; ≤ 3,7 km (2 NM)',
    'L1 Complex': 'Complexe N1',
    'Lower-Risk BVLOS • RPOC + L1C Cert (18+) + PVD (922.07/922.08) + DAA': 'BVLOS faible risque • CO-SATP + Cert. N1 (18+) + DPP (922.07/922.08) + DAA',
    'Medium': 'Moyen',
    '> 25–150 kg VLOS without near/over-people PVD': '> 25–150 kg VLOS sans DPP près/au-dessus des personnes',
    'Canadian Airspace Classes (A–G)': 'Classes d’espace aérien canadien (A–G)',
    'Class A / B:': 'Classe A / B :',
    'High-level / low-level controlled — ATC clearance required.': 'Contrôlé haute/basse altitude — autorisation ATC requise.',
    'Class C / D:': 'Classe C / D :',
    'Major & regional airport Control Zones — NAV CANADA RPAS Auth required.': 'Zones de contrôle d’aéroports majeurs/régionaux — autorisation NAV CANADA requise.',
    'Class E:': 'Classe E :',
    'Controlled airspace (airways/control areas) — Auth required if entering.': 'Espace contrôlé (voies aériennes/régions) — autorisation requise.',
    'Class F (CYR / CYA):': 'Classe F (CYR / CYA) :',
    'CYR = Restricted (prohibited without permission, incl. microdrones); CYA = Advisory.': 'CYR = réglementé (interdit sans permission, incl. microdrones); CYA = consultatif.',
    'Class G:': 'Classe G :',
    'Uncontrolled airspace — Basic & Advanced operations permitted within Part IX limits.': 'Espace non contrôlé — opérations de base et avancées permises selon Partie IX.',
    'VHF Radio Callout Script (ROC-A Required)': 'Script d’appel radio VHF (CRO-A requis)',
    '1. Who you’re calling → 2. Who you are → 3. Position → 4. Altitude AGL → 5. Intentions': '1. Qui vous appelez → 2. Qui vous êtes → 3. Position → 4. Altitude AGL → 5. Intentions',
    '“[Aerodrome] Traffic, RPAS [Reg], 2 miles east of the field, operating surface to 300 feet AGL for the next 15 minutes, monitoring [Freq].”': '« Trafic [Aérodrome], SATP [Imm.], 2 milles à l’est du terrain, en opération de la surface à 300 pi AGL pour 15 minutes, veille sur [Fréq.]. »',
    'Distress / Urgency:': 'Détresse / Urgence :',
    '(immediate danger) •': '(danger immédiat) •',
    '(urgent safety).': '(sécurité urgente).',
    'Key Frequencies:': 'Fréquences clés :',
    'Emergency Guard •': 'Fréquence d’urgence •',
    'Enroute Advisory.': 'Consultative en route.',
    'Circuit:': 'Circuit :',
    'Standard': 'Standard',
    'Left-Hand': 'à gauche',
    'traffic pattern unless CFS specifies right-hand.': 'sauf si le CFS précise main droite.',
    'IMSAFE Crew Fitness (CAR 901.19) & 30-Second VO Brief': 'Aptitude IMSAFE (RAC 901.19) et briefing OV (30 s)',
    'VO Comms & Sector:': 'Comms et secteur OV :',
    'Confirm direct voice/radio link and assign airspace + bystander scan sectors.': 'Confirmer liaison vocale/radio directe et assigner les secteurs espace aérien et spectateurs.',
    'Failsafe & ELZ:': 'Sécurité et ZU :',
    'Brief RTH height (above tallest obstacle) and point out Emergency Landing Zone.': 'Préciser la hauteur RTH (au-dessus des obstacles) et montrer la zone d’atterrissage d’urgence.',
    'Callouts:': 'Annonces :',
    '“Launching”, “Manned aircraft [clock/alt]”, “Bystander entering”, “Lost link / RTH”.': '« Décollage », « Aéronef habité [heure/alt.] », « Personne entrante », « Perte liaison / RTH ».',
    'Mandatory Docs to Carry On Site (CARs Part IX)': 'Documents obligatoires sur le site (RAC Partie IX)',
    'Pilot Certificate:': 'Certificat de pilote :',
    'Basic or Advanced RPAS certificate (digital or printed) + Gov’t Photo ID.': 'Certificat SATP de base ou avancé (numérique ou imprimé) + pièce d’identité officielle.',
    'Registration:': 'Immatriculation :',
    'Certificate of Registration + registration number visibly marked on drone (≥ 250 g).': 'Certificat d’immatriculation + numéro visible sur le drone (≥ 250 g).',
    'Manuals (CAR 901.30):': 'Manuels (RAC 901.30) :',
    'Manufacturer operating manuals immediately available to crew.': 'Manuels d’utilisation du fabricant immédiatement accessibles à l’équipage.',
    'Authorizations:': 'Autorisations :',
    'Active NAV CANADA RPAS Flight Authorization or SFOC-RPAS (if applicable).': 'Autorisation de vol SATP NAV CANADA ou COAS-SATP actif (si applicable).',
    'Hard Numbers & Mandatory Reporting': 'Chiffres clés et signalements obligatoires',
    'Ceiling (CAR 901.25):': 'Plafond (RAC 901.25) :',
    '400 ft (122 m) AGL, or +100 ft above a structure within 200 ft horizontally.': '400 pi (122 m) AGL, ou +100 pi au-dessus d’une structure à moins de 200 pi horizontalement.',
    'Aerodromes (CAR 901.47):': 'Aérodromes (RAC 901.47) :',
    '5.6 km (3 NM) airport • 1.9 km (1 NM) heliport • 5.6 km military (DND).': '5,6 km (3 NM) aéroport • 1,9 km (1 NM) héliport • 5,6 km militaire (MDN).',
    'Recency (CAR 901.65) & Records (CAR 901.48):': 'Mise à jour (RAC 901.65) et dossiers (RAC 901.48) :',
    'Incidents (CAR 901.49):': 'Incidents (RAC 901.49) :',
    'Universal Rules:': 'Règles universelles :',
    'Reporting:': 'Signalement :',
    'Quick Mental Math & Field Rules of Thumb': 'Calculs rapides et règles terrain',
    'Fog / Icing Risk:': 'Risque brouillard / givrage :',
    'Cold LiPo:': 'LiPo froide :',
    'Pre-warm flight packs; expect higher internal resistance & voltage sag under load.': 'Préchauffez les batteries; attendez-vous à une résistance accrue et une chute de tension.',
    'Common METAR Codes': 'Codes METAR courants',
    'ICAO Phonetic Alphabet': 'Alphabet phonétique OACI',
    'Magnetic Variation:': 'Déclinaison magnétique :',
    'Altitude:': 'Altitude :',
    'Wind:': 'Vent :',
    '1.852 km/h': '1,852 km/h',
    '3.6 km/h': '3,6 km/h',
    '1 kt =': '1 kt =',
    '• 1 m/s =': '• 1 m/s =',
    '= Ground Elevation + AGL •': '= Altitude du sol + AGL •',
    '= highest quadrant obstacle (ft ASL + buffer).': '= obstacle le plus élevé du quadrant (pi ASL + marge).',
    'East is Least': 'Est = moins',
    '(subtract East),': '(soustraire Est),',
    'West is Best': 'Ouest = plus',
    '(add West).': '(ajouter Ouest).',
    'Temp–Dewpoint spread': 'Écart temp.–point de rosée',
    '≤ 2–3 °C': '≤ 2–3 °C',
    '= high fog, mist, or rotor icing risk.': '= risque élevé de brouillard, brume ou givrage.',
    'Recency every': 'Mise à jour tous les',
    '24 mos': '24 mois',
    '• Keep flight logs (incl. PIC/VO names)': '• Conserver carnets de vol (incl. CDB/OV)',
    '12 mos': '12 mois',
    '& maintenance (incl. technician name)': 'et entretien (incl. technicien)',
    'After injury, unintended person contact, damage, boundary/altitude breach, collision risk, or flyaway →': 'Après blessure, contact involontaire, dommage, dépassement de limite, risque de collision ou échappée →',
    'STOP ops': 'CESSER les vols',
    ', log cause analysis & corrective action, retain': ', documenter cause et correctif, conserver',
    'CAR 900.06': 'RAC 900.06',
    '(no reckless ops, incl. <250 g) •': '(aucun vol imprudent, incl. <250 g) •',
    'CAR 900.08': 'RAC 900.08',
    '(no emergency perimeters).': '(pas de périmètre d’urgence).',
    'Controlled/CYR flyaway →': 'Échappée en espace contrôlé/CYR →',
    'ATC immediately': 'ATC immédiatement',
    '• Serious injury or manned collision →': '• Blessure grave ou collision habitée →',
    'TSB Canada': 'BST Canada',
    '121.5 MHz': '121,5 MHz',
    '126.7 MHz': '126,7 MHz',
    '(1–2/8) •': '(1–2/8) •',
    '(3–4/8) •': '(3–4/8) •',
    '(5–7/8 ceiling) •': '(plafond 5–7/8) •',
    '(8/8 ceiling) •': '(plafond 8/8) •',
    '(Thunderstorm/Rain) •': '(Orage/Pluie) •',
    '(Freezing Rain) •': '(Pluie verglaçante) •',
    '(Mist) •': '(Brume) •',
    '(Fog) •': '(Brouillard) •',
    '(Variable Wind)': '(Vent variable)',
    // Dynamic mode-specific cert-decl checks
    'Basic (or higher) certificate (14+), Photo ID & manual on site': 'Certificat de base (ou sup.) (14+), pièce d’identité et manuel sur site',
    'Valid TC Basic (or Advanced) Pilot Certificate, government photo ID, registration proof, and manufacturer operating manual accessible (CAR 901.30).': 'Certificat de pilote TC de base (ou avancé) valide, pièce d’identité avec photo, preuve d’immatriculation et manuel du fabricant accessibles (RAC 901.30).',
    'Advanced certificate (16+), Photo ID & manual on site': 'Certificat avancé (16+), pièce d’identité et manuel sur site',
    'Valid TC Advanced Pilot Certificate, government photo ID, registration proof, and manufacturer operating manual accessible (CAR 901.30).': 'Certificat de pilote TC avancé valide, pièce d’identité avec photo, preuve d’immatriculation et manuel du fabricant accessibles (RAC 901.30).',
    'Level 1 Complex cert (18+), RPOC, Photo ID & manual on site': 'Certificat Complexe N1 (18+), CO-SATP, pièce d’identité et manuel sur site',
    'Valid TC Level 1 Complex certificate, active RPOC, government photo ID, registration proof, and manufacturer operating manual accessible (CAR 901.30).': 'Certificat Complexe Niveau 1 TC valide, CO-SATP actif, pièce d’identité avec photo, preuve d’immatriculation et manuel du fabricant accessibles (RAC 901.30).',

    // Audio / shuffle / misc
    'Looping...': 'Boucle…',
    'Oral Q&A deck shuffled.': 'Paquet oral mélangé.',
    'Flight Review Trainer • TP 15395 / Std 921.02': 'Préparation Révision en vol • TP 15395 / Norme 921.02',
    'Hold 10–15s': 'Tenir 10–15 s',
    'Launch Pad (H)': 'Aire de décollage (H)',
    'Constant Alt & Speed': 'Alt. et vitesse constantes',
    'Nose-In Constant Radius': 'Nez dedans • Rayon constant',
    'Fault': 'Panne',
    'ELZ / Pad': 'ZU / Aire',
    'llness •': 'aladie •',
    'edication •': 'édicaments •',
    'tress •': 'tress •',
    'lcohol (': 'lcool (',
    '12 h min': '12 h min.',
    '; no impairing drugs) •': '; sans drogues affaiblissantes) •',
    'atigue •': 'atigue •',
    'ating': 'limentation',

    // Accessibility aria-labels
    'Live cockpit telemetry': 'Télémétrie du cockpit en direct',
    'Primary sections': 'Sections principales',
    '4-Step Mission SOP': 'SOP mission en 4 étapes',
    'Flight Review Prep sections': 'Sections de révision en vol',
    'Aide-Mémoire sections': 'Sections Aide-Mémoire',
    'Fleet and Crew sections': 'Sections Flotte et Équipage',
    'Clearance scenarios': 'Scénarios d’autorisation',
    'Scannable QR code for RPAS.OPS': 'Code QR scannable pour RPAS.OPS',
    'Interactive site and separation map — click to set launch coordinates': 'Carte interactive du site et séparation — cliquez pour placer le point de décollage',
    'Theme: Dark. Switch to Daylight mode': 'Thème : Sombre. Passer en mode Jour',
    'Theme: Daylight. Switch to Red Cockpit mode': 'Thème : Jour. Passer en mode Cockpit rouge',
    'Theme: Red Cockpit. Switch to Dark mode': 'Thème : Cockpit rouge. Passer en mode Sombre',

    // Clearance template & Maintenance
    'Subject: RPAS Flight Authorization / Coordination Request —': 'Objet : Demande d’autorisation / coordination de vol SATP —',
    'RPAS Advanced Flight Review — Competency Sheet (TP 15395 / Std 921.02)': 'Révision en vol SATP Avancé — Grille de compétences (TP 15395 / Norme 921.02)',
    'Candidate, Aircraft & Review Site': 'Candidat, appareil et site d’évaluation',
    'Candidate Name': 'Nom du candidat',
    'TC Exam Ref / Cert #': 'Réf. examen / N° cert. TC',
    'Aircraft & TC Reg #': 'Appareil et n° imm. TC',
    'Review Site & Coords': 'Site et coordonnées',
    '1. Ground, Documents & Emergency Readiness': '1. Sol, documents et préparation d’urgence',
    '2. Practical Flight Maneuvers (Std 921.02)': '2. Manœuvres pratiques en vol (Norme 921.02)',
    '3. Key Oral Briefing Notes & Debrief': '3. Notes du briefing oral et débriefing',
    'Overall Result:': 'Résultat global :',
    'Reviewer Signature / #:': 'Signature / n° évaluateur :',
    'None reported': 'Aucune signalée',
    'Clear / N/A': 'Dégagé / S/O',
    'Calm / N/A': 'Calme / S/O',
    'Calm (0 km/h)': 'Calme (0 km/h)',
    'Undo': 'Annuler',
    'Deleted flight entry.': 'Entrée de vol supprimée.',
    'Loaded saved site:': 'Site chargé :',

    // Wave 5: Saved Sites v2 & Logbook Analytics
    'Training': 'Entraînement',
    'Commercial': 'Commercial',
    'Coastal': 'Côtier',
    'Urban': 'Urbain',
    'Review Site': 'Site de révision',
    'Class C': 'Classe C',
    'Class D': 'Classe D',
    'Class E': 'Classe E',
    'Site category': 'Catégorie du site',
    'Airspace class': 'Classe d’espace aérien',
    'Site notes': 'Notes du site',
    'Filter saved sites by category': 'Filtrer les sites par catégorie',
    'Optional site notes (hazards, parking, ELZ, ATC tip...)': 'Notes optionnelles (dangers, stationnement, ZU, conseil ATC…)',
    'No saved sites in this category.': 'Aucun site enregistré dans cette catégorie.',
    'Update Saved Site': 'Mettre à jour le site',
    'Quick-pick saved site...': 'Choisir un site enregistré…',
    'Pick from saved flying sites': 'Choisir parmi les sites enregistrés',
    'Total Flights': 'Total des vols',
    'Total Hours': 'Heures totales',
    'Last 90 Days': '90 derniers jours',
    'Monthly Flight Hours (Last 6 Months)': 'Heures de vol mensuelles (6 derniers mois)',

    // --- Catalog Optgroups ---
    'Canadian-Built RPAS': 'SATP fabriqués au Canada',
    'DJI — Micro (< 250 g)': 'DJI — Micro (< 250 g)',
    'DJI — Consumer & Cinema (Small)': 'DJI — Grand public & Cinéma (Petit)',
    'DJI — Enterprise & Agriculture': 'DJI — Entreprise & Agriculture',
    'Consumer & Compact Brands': 'Marques grand public & compactes',
    'Mapping, VTOL & Heavy-Lift': 'Cartographie, ADAV & Charges lourdes',
    'Custom FPV & DIY Builds': 'FPV personnalisé & DIY',

    // --- Toasts / Common UI messages ---
    'Reset complete.': 'Réinitialisation terminée.',
    'New RPAS.OPS update installed.': 'Nouvelle mise à jour RPAS.OPS installée.',
    'Link copied to clipboard.': 'Lien copié dans le presse-papiers.',
    'Briefing script copied!': 'Script de briefing copié !',
    'Script ready — select and copy.': 'Script prêt — sélectionnez et copiez.',
    'Flight Review prep reset.': 'Préparation révision en vol réinitialisée.',
    'No weak spots due yet — serving 10 fresh questions to build your queue.': 'Aucun point faible à revoir — 10 nouvelles questions pour démarrer votre suivi.',
    'Icing weather detected in METAR — Icing alert enabled.': 'Givrage détecté dans le METAR — alerte givrage activée.',
    'Flight logged!': 'Vol enregistré !',
    'Flight entry updated.': 'Entrée de vol mise à jour.',
    'Local data cleared.': 'Données locales effacées.',
    'Enter a Site Name first to save this location.': 'Saisissez d’abord un nom de site pour enregistrer cet endroit.',

    // --- Placeholders / Aria / Titles ---
    'e.g., ND16 filter installed & strobe charged': 'ex. : filtre ND16 posé et stroboscope chargé',
    'e.g., Richmond Oval — Riverfront': 'ex. : Parc olympique — Berge',
    'Search by site, aircraft, notes, or date (YYYY-MM-DD)...': 'Rechercher par site, appareil, notes ou date (AAAA-MM-JJ)…',
    'Filter by brand or model (e.g., Mini, Autel, FPV, Agras, Draganfly, eBee...)': 'Filtrer par marque ou modèle (ex. Mini, Autel, FPV, Agras, Draganfly…)',
    'e.g., 604-586-4500 (Vancouver Tower)': 'ex. : 514-633-3311 (Tour Montréal)',
    'e.g., Alex Tremblay': 'ex. : Alex Tremblay',
    'e.g., PC-1234567890': 'ex. : PC-1234567890',
    'Optional': 'Optionnel',
    'e.g., 604-555-0199': 'ex. : 514-555-0199',
    'Policy # / Carrier': 'N° police / Assureur',
    'e.g., Mini 4K Bat #1': 'ex. : Mini 4K Bat n° 1',
    'Name of technician / pilot': 'Nom du technicien / pilote',
    'e.g., OEM props, v01.00.0900': 'ex. : hélices origine, v01.00.0900',
    'e.g., Richmond Oval (Class C)': 'ex. : Parc olympique (Classe C)',
    'e.g., Mini 4K (Exempt)': 'ex. : Mini 4K (Exempté)',
    'e.g., PIC: Alex T., VO: Sam K.': 'ex. : CDB : Alex T., OV : Sam K.',
    'Optional mission notes': 'Notes de mission (optionnel)',
    'N/A for Micro': 'S/O pour Micro',
    'e.g., 922.04': 'ex. : 922.04',
    'Paste raw METAR (e.g., METAR CYVR 201800Z 29012G20KT 15SM FEW035 09/05 A3004)': 'Coller un METAR brut (ex. METAR CYUL 201800Z 29012G20KT 15SM FEW035 09/05 A3004)',
    'Active Aircraft': 'Appareil actif',
    'Open In-Flight Emergency Procedures': 'Ouvrir les procédures d’urgence en vol',
    'Cycle theme (Dark, Daylight, Red Cockpit)': 'Changer de thème (Sombre, Jour, Cockpit rouge)',
    'Cycle Theme: Dark / Daylight / Red Cockpit': 'Changer le thème : Sombre / Jour / Cockpit rouge',
    'Audio speech speed': 'Vitesse de lecture audio',
    'Zoom in': 'Zoom avant',
    'Zoom out': 'Zoom arrière',
    'Center on my GPS': 'Centrer sur mon GPS',
    'Center on GPS': 'Centrer sur GPS',
    'Clear search': 'Effacer la recherche',
    'Search logged flights': 'Rechercher dans les vols',
    '4-letter ICAO airport code': 'Code OACI à 4 lettres',
    'Filter aircraft catalog': 'Filtrer le catalogue d’aéronefs',
    'Select drone from catalog': 'Choisir un drone du catalogue',
    'Cycles': 'Cycles'
  };

  // Ordered dynamic regex patterns for parameterized text nodes
  const PATTERNS = [
    [/^(\d+)\s*\/\s*(\d+)\s*Checks Complete$/, '$1 / $2 vérifications faites'],
    [/^Score:\s*(\d+)\s*\/\s*(\d+)$/, 'Score : $1 / $2'],
    [/^Final Score:\s*(\d+)\s*\/\s*(\d+)$/, 'Score final : $1 / $2'],
    [/^Answered:\s*(\d+)\s*\/\s*(\d+)$/, 'Répondu : $1 / $2'],
    [/^Question\s+(\d+)\s+of\s+(\d+)$/, 'Question $1 sur $2'],
    [/^(\d+)\s*\/\s*(\d+)\s+Correct\s+\((\d+)%\)$/, '$1 / $2 correctes ($3 %)'],
    [/^Review Missed\s*\((\d+)\)$/, 'Revoir les erreurs ($1)'],
    [/^Answer Key & Explanations\s*\((\d+)\s*Questions\)$/, 'Corrigé et explications ($1 questions)'],
    [/^(\d+)\s+question(s?)\s+still unanswered\. Submit exam now\?$/, '$1 question$2 sans réponse. Soumettre maintenant ?'],
    [/^Level 1 Complex \(BVLOS\)\s*•\s*(\d+)\s*Qs?$/, 'Complexe Niveau 1 (BVLOS) • $1 Q'],
    [/^Weak Spots \(Spaced Repetition\)\s*•\s*(\d+)\s*Qs?$/, 'Points faibles (Rép. espacée) • $1 Q'],
    [/^(\d+)\s+due now$/, '$1 à revoir'],
    [/^(\d+)\s+mastered$/, '$1 maîtrisée(s)'],
    [/^Mastered:\s*(\d+)$/, 'Maîtrisées : $1'],
    [/^Learning:\s*(\d+)$/, 'En cours : $1'],
    [/^Due Now:\s*(\d+)$/, 'À revoir : $1'],
    [/^(\d+)\s+total Qs$/, '$1 Q au total'],
    [/^Avg:\s*(\d+)%\s*\((\d+)\s*runs\)$/, 'Moy. : $1 % ($2 essais)'],
    [/^(\d+)%\s*Review Ready\s*\((\d+)\s*\/\s*(\d+)\)$/, '$1 % prêt pour révision ($2 / $3)'],
    [/^(\d+)%\s*Review Ready$/, '$1 % prêt pour révision'],
    [/^LOW\s*•\s*(\d+\/\d+)$/, 'FAIBLE • $1'],
    [/^MOD\s*•\s*(\d+\/\d+)$/, 'MODÉRÉ • $1'],
    [/^HIGH\s*•\s*(\d+\/\d+)$/, 'ÉLEVÉ • $1'],
    [/^LOW\s*\((\d+\/\d+)\)$/, 'FAIBLE ($1)'],
    [/^MOD\s*\((\d+\/\d+)\)$/, 'MODÉRÉ ($1)'],
    [/^HIGH\s*\((\d+\/\d+)\)$/, 'ÉLEVÉ ($1)'],
    [/^From\s+(\d{3})°$/, 'Du $1°'],
    [/^Buffer:\s*30 m \(Advisory\)$/, 'Marge : 30 m (Consultatif)'],
    [/^Buffer:\s*5 m min \(922\.05\)$/, 'Marge : 5 m min. (922.05)'],
    [/^Buffer:\s*5 m \(922\.06\)$/, 'Marge : 5 m (922.06)'],
    [/^Buffer:\s*30 m \(100 ft\)$/, 'Marge : 30 m (100 pi)'],
    [/^Buffer:\s*152\.4 m \(500 ft\)$/, 'Marge : 152,4 m (500 pi)'],
    [/^Buffer:\s*(.+)$/, 'Marge : $1'],
    [/^(-?[\d,]+)\s*ft$/, '$1 pi'],
    [/^1 NM \(Heliport\)$/, '1 NM (Héliport)'],
    [/^Avg\s+(\d+)\s*•\s*(-?\d+)°C$/, 'Moy. $1 • $2 °C'],
    [/^(\d+)%\s+precip$/, '$1 % précip.'],
    [/^Ends\s+(\d{2}:\d{2})\s*\(device time\)$/, 'Fin $1 (heure locale)'],
    [/^Ends\s+(\d{2}:\d{2})$/, 'Fin $1'],
    [/^Continuous Twilight \(24h\)$/, 'Crépuscule continu (24 h)'],
    [/^Polar Night \(Strobes 24h\)$/, 'Nuit polaire (feux 24 h)'],
    [/^24h Twilight$/, 'Crépuscule 24 h'],
    [/^Strobes 24h$/, 'Feux 24 h'],
    [/^Kp\s+([\d.]+)\s*•\s*Storm \(GPS Risk\)$/, 'Kp $1 • Tempête (risque GPS)'],
    [/^Kp\s+([\d.]+)\s*•\s*Active$/, 'Kp $1 • Actif'],
    [/^Kp\s+([\d.]+)\s*•\s*Nominal$/, 'Kp $1 • Nominal'],
    [/^Recency:\s*(\d+)d left$/, 'Mise à jour : $1 j'],
    [/^Recency OK\s*\((\d+)d\)$/, 'Mise à jour OK ($1 j)'],
    [/^Expired\s*\(([\d-]+)\)$/, 'Expirée ($1)'],
    [/^Expires\s+([\d-]+)\s*\((\d+)d\)$/, 'Expire $1 ($2 j)'],
    [/^Valid until\s+([\d-]+)$/, 'Valide jusqu’au $1'],
    [/^(\d+)\s+Flights?\s*•\s*(.+)$/, '$1 vol(s) • $2'],
    [/^(.+?)\s*•\s*Card\s+(\d+)\s*\/\s*(\d+)$/, (_, cat, cur, tot) => `${EXACT[cat.trim()] || cat.trim()} • Carte ${cur} / ${tot}`],
    [/^(.+?)\s*•\s*By:\s*(.+?)\s*•\s*(.+)$/, '$1 • Par : $2 • $3'],
    [/^(.+?)\s*•\s*By:\s*(.+)$/, '$1 • Par : $2'],
    [/^(\d+)\s+Models$/, '$1 modèles'],
    [/^(\d+)\s*\/\s*(\d+)\s+Matches$/, '$1 / $2 résultats'],
    [/^\+ Add from (\d+)-Drone Catalog\.\.\.$/, '+ Ajouter du catalogue ($1 drones)…'],
    [/^Max Wind:\s*(\d+)\s*km\/h$/, 'Vent max : $1 km/h'],
    [/^(.+?)\s*•\s*Max Wind:\s*(\d+)\s*km\/h(.*)$/, (_, wc, w, rest) => `${EXACT[wc] || wc} • Vent max : ${w} km/h${rest}`],
    [/^Due\s+([\d-]+)$/, 'Échéance $1'],
    [/^Overdue\s+([\d-]+)$/, 'En retard $1'],
    [/^Saved flying site:\s*(.+)$/, 'Site enregistré : $1'],
    [/^Updated flying site:\s*(.+)$/, 'Site mis à jour : $1'],
    [/^Loaded site:\s*(.+)$/, 'Site chargé : $1'],
    [/^Editing site:\s*(.+?) — tap Update Saved Site when ready\.$/, 'Modification : $1 — appuyez sur Mettre à jour le site.'],
    [/^(\d+) min peak$/, 'Max $1 min'],
    [/^(.+?)\s*•\s*(\d+)\s*ft\s*•\s*AP\s*([\d.]+)\s*km$/, '$1 • $2 pi • AP $3 km'],
    [/^(.+?):\s*$/, (_, k) => (EXACT[k.trim()] ? `${EXACT[k.trim()]} :` : `${k}:`)],
    [/^901\.48 Flights \(12m\):\s*(\d+)$/, '901.48 Vols (12 mois) : $1'],
    [/^901\.48 Maint \(24m\):\s*(\d+)$/, '901.48 Entretien (24 mois) : $1'],
    [/^Archived \(>limit\):\s*(\d+)$/, 'Archivés (>limite) : $1'],
    [/^(.+?)\s*\(Class ([A-G])\)$/, '$1 (Classe $2)'],
    [/^Launch pin set:\s*(.+)$/, 'Point de décollage défini : $1'],
    [/^Fetching live METAR for\s+([A-Z]{4})\.\.\.$/, 'Chargement METAR en direct pour $1…'],
    [/^Live METAR loaded for\s+([A-Z]{4})\.$/, 'METAR en direct chargé pour $1.'],
    [/^Could not fetch\s+([A-Z]{4})\s+live.*$/, 'Impossible de charger $1 en direct (hors ligne ou bloqué) — collez un METAR brut ci-dessous ou utilisez un exemple.'],
    [/^Gusts \((\d+) km\/h\) exceed aircraft rated limit \((\d+) km\/h\)\.$/, 'Rafales ($1 km/h) dépassent la limite nominale de l’appareil ($2 km/h).'],
    [/^Gusts are at (\d+)% of rated limit — expect reduced battery endurance\.$/, 'Rafales à $1 % de la limite — autonomie batterie réduite.'],
    [/^Planned altitude \((\d+) ft AGL\) is above Transport Canada's 400 ft recommended ceiling for microdrones\.$/, 'Altitude prévue ($1 pi AGL) supérieure au plafond recommandé de 400 pi pour microdrones.'],
    [/^Planned altitude \((\d+) ft AGL\) exceeds the 400 ft \(122 m\) CAR 901\.25 limit without an SFOC\.$/, 'Altitude prévue ($1 pi AGL) dépasse la limite de 400 pi (122 m) RAC 901.25 sans COAS.'],
    [/^CAR 901\.47: (Basic Operations|Lower-Risk BVLOS) prohibited within 5\.6 km \(3 NM\) of a certified airport \(([\d.]+) km\)\.$/, (_, m, km) => `RAC 901.47 : ${m === 'Basic Operations' ? 'Opérations de base' : 'BVLOS faible risque'} interdites à moins de 5,6 km (3 NM) d’un aéroport certifié (${km} km).`],
    [/^CAR 901\.47: (Basic Operations|Lower-Risk BVLOS) prohibited within 1\.9 km \(1 NM\) of a certified heliport \(([\d.]+) km\)\.$/, (_, m, km) => `RAC 901.47 : ${m === 'Basic Operations' ? 'Opérations de base' : 'BVLOS faible risque'} interdites à moins de 1,9 km (1 NM) d’un héliport certifié (${km} km).`],
    [/^Within 5\.6 km \(3 NM\) of a certified airport \(([\d.]+) km\) — requires Advanced cert.*$/, 'À moins de 5,6 km (3 NM) d’un aéroport certifié ($1 km) — certificat avancé + autorisation NAV CANADA / procédure établie requis (RAC 901.71/901.73).'],
    [/^Within 1\.9 km \(1 NM\) of a certified heliport \(([\d.]+) km\) — requires Advanced cert.*$/, 'À moins de 1,9 km (1 NM) d’un héliport certifié ($1 km) — certificat avancé + procédure établie requis (RAC 901.73).'],
    [/^(\d+) cyc$/, '$1 cyc.'],
    [/^Q(\d+)\s*•\s*(.+)$/, (_, n, d) => `Q${n} • ${EXACT[d] || d}`],
    [/^(.+)\s*•\s*(.+)$/, (full, a, b) => {
      if (EXACT[a] && EXACT[b]) return `${EXACT[a]} • ${EXACT[b]}`;
      if (EXACT[a]) return `${EXACT[a]} • ${b}`;
      return full;
    }]
  ];

  // Dynamic FR builder for 60s briefing script (<pre>)
  function translateBriefScript(text) {
    return String(text || '')
      .replace('1. CREW & DOCS (CAR 901.19 / 901.30):', '1. ÉQUIPAGE ET DOCUMENTS (RAC 901.19 / 901.30) :')
      .replace('“I’m ', '« Je suis ')
      .replace('rested, fit for duty, >12h alcohol-free, unimpaired.', 'reposé, apte au vol, >12 h sans alcool, lucide.')
      .replace('My photo ID, registration certificate, operating manual, and checklists are on site.”', 'Ma pièce d’identité, le certificat d’immatriculation, le manuel et les listes sont sur place. »')
      .replace('2. AIRCRAFT & FAILSAFES:', '2. APPAREIL ET SÉCURITÉS INTÉGRÉES :')
      .replace('“Flying ', '« Vol avec ')
      .replace('Airframe, props, zero frost/ice, warm batteries, and SD card inspected.', 'Cellule, hélices, absence de givre, batteries tièdes et carte SD vérifiés.')
      .replace('RTH altitude is set above the tallest nearby obstacle; Low-Batt abort at 25–30%.”', 'Altitude RTH réglée au-dessus du plus haut obstacle; retour batterie faible à 25–30 %. »')
      .replace('3. CAR 901.27 SITE SURVEY & WEATHER:', '3. RELEVÉ DE SITE RAC 901.27 ET MÉTÉO :')
      .replace('“Site: ', '« Site : ')
      .replace('Mode: ', 'Mode : ')
      .replace('Basic (Class G)', 'De base (Classe G)')
      .replace('Controlled Airspace', 'Espace aérien contrôlé')
      .replace('Near People (<30 m)', 'Près des personnes (<30 m)')
      .replace('Over People (<5 m)', 'Au-dessus des pers. (<5 m)')
      .replace('Sheltered Ops', 'Opérations abritées')
      .replace('Level 1 Complex (BVLOS)', 'Complexe Niveau 1 (BVLOS)')
      .replace('Nearest airport: ', 'Aéroport le plus proche : ')
      .replace('Heliport: ', 'Héliport : ')
      .replace('Planned ceiling: ', 'Plafond prévu : ')
      .replace(' ft AGL.', ' pi AGL.')
      .replace('(100 ft)', '(100 pi)')
      .replace('(Advisory)', '(Consultatif)')
      .replace('Wind: ', 'Vent : ')
      .replace('gusting ', 'rafales ')
      .replace('limit. No icing.', 'limite. Aucun givrage.')
      .replace('Civil twilight: ', 'Crépuscule civil : ')
      .replace('Bystander buffer: ', 'Marge spectateurs : ')
      .replace('4. EMERGENCIES & CALLOUTS:', '4. URGENCES ET ANNONCES :')
      .replace('“My Emergency Landing Zone is clear. On manned traffic I yield, descend, and land.', '« Ma zone d’atterrissage d’urgence est dégagée. En cas de trafic habité, je cède, descends et atterris.')
      .replace('On lost link, RTH engages above obstacles. On flyaway toward controlled airspace,', 'En perte de liaison, le RTH s’active au-dessus des obstacles. En cas d’échappée vers un espace contrôlé,')
      .replace('I call ATC immediately (', 'j’appelle immédiatement l’ATC (')
      .replace('Announcing ‘Launching’ before liftoff.”', 'J’annonce « Décollage » avant de quitter le sol. »')
      .replace('Ends ', 'Fin ')
      .replace('(device time)', '(heure locale)');
  }

  function translateString(raw, lang) {
    if (lang !== 'fr') return raw;
    if (raw == null) return '';
    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];
    const core = raw.trim();
    if (!core) return raw;
    if (core.includes('1. CREW & DOCS (CAR 901.19 / 901.30):')) return lead + translateBriefScript(core) + trail;
    if (core.includes('Subject: RPAS Flight Authorization')) return lead + translateClearanceTemplate(core) + trail;
    if (EXACT[core]) return lead + EXACT[core] + trail;
    for (let i = 0; i < PATTERNS.length; i += 1) {
      const [re, rep] = PATTERNS[i];
      if (re.test(core)) {
        const out = core.replace(re, rep);
        if (out !== core) return lead + out + trail;
      }
    }
    return raw;
  }

  function translateClearanceTemplate(text) {
    return String(text || '')
      .replace('Subject: RPAS Flight Authorization / Coordination Request — ', 'Objet : Demande d’autorisation / coordination de vol SATP — ')
      .replace('Authority: ', 'Autorité : ')
      .replace('Aircraft: ', 'Appareil : ')
      .replace('Reg: ', 'Imm. : ')
      .replace('Decl: ', 'Décl. : ')
      .replace('Location: ', 'Lieu : ')
      .replace('Coordinates: ', 'Coordonnées : ')
      .replace('Planned Altitude: Up to ', 'Altitude prévue : jusqu’à ')
      .replace(' ft AGL | Mode: ', ' pi AGL | Mode : ')
      .replace('Basic (Class G)', 'De base (Classe G)')
      .replace('Controlled Airspace', 'Espace aérien contrôlé')
      .replace('Near People (<30 m)', 'Près des personnes (<30 m)')
      .replace('Over People (<5 m)', 'Au-dessus des pers. (<5 m)')
      .replace('Sheltered Ops', 'Opérations abritées')
      .replace('Level 1 Complex (BVLOS)', 'Complexe Niveau 1 (BVLOS)')
      .replace('Pilot Contact: ', 'Contact pilote : ')
      .replace('TC Cert: ', 'Cert. TC : ')
      .replace('ROC-A: ', 'CRO-A : ')
      .replace('[Site Name]', '[Nom du site]')
      .replace('[Your Name]', '[Votre nom]')
      .replace('[Phone]', '[Téléphone]')
      .replace('[TC Certificate #]', '[N° certificat TC]');
  }

  // WeakMaps for 100% lossless EN <-> FR roundtrips
  const origTextMap = new WeakMap();
  const lastFrTextMap = new WeakMap();
  const origAttrMap = new WeakMap();
  const lastFrAttrMap = new WeakMap();
  const ATTRS = ['placeholder', 'title', 'aria-label'];
  let activeLang = 'en';
  let observer = null;
  let scheduled = false;

  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'SVG', 'PATH', 'NOSCRIPT', 'TEXTAREA']);

  function processTextNode(node, lang) {
    const parent = node.parentElement;
    if (!parent || SKIP_TAGS.has(parent.tagName)) return;
    if (parent.closest('svg') && parent.tagName !== 'text' && parent.tagName !== 'TEXT') return;
    const cur = node.nodeValue;
    if (!cur || !cur.trim()) return;

    if (lang === 'fr') {
      const prevFr = lastFrTextMap.get(node);
      // If JS updated this text node to a fresh English string, update origTextMap
      if (prevFr === undefined || cur !== prevFr) {
        origTextMap.set(node, cur);
      }
      const orig = origTextMap.get(node);
      const translated = translateString(orig, 'fr');
      if (translated !== orig) {
        lastFrTextMap.set(node, translated);
        if (cur !== translated) node.nodeValue = translated;
      }
    } else {
      const orig = origTextMap.get(node);
      const prevFr = lastFrTextMap.get(node);
      // Only restore if node still holds our French translation
      if (orig !== undefined && prevFr !== undefined && cur === prevFr) {
        node.nodeValue = orig;
      }
      lastFrTextMap.delete(node);
    }
  }

  function processElementAttrs(el, lang) {
    const tag = el.tagName;
    if (tag === 'OPTGROUP' && el.hasAttribute('label')) {
      const cur = el.getAttribute('label');
      let oMap = origAttrMap.get(el);
      let lMap = lastFrAttrMap.get(el);
      if (!oMap) { oMap = {}; origAttrMap.set(el, oMap); }
      if (!lMap) { lMap = {}; lastFrAttrMap.set(el, lMap); }
      if (lang === 'fr') {
        if (lMap.label === undefined || cur !== lMap.label) oMap.label = cur;
        const tr = translateString(oMap.label, 'fr');
        if (tr !== oMap.label) { lMap.label = tr; if (cur !== tr) el.setAttribute('label', tr); }
      } else if (oMap.label !== undefined && lMap.label !== undefined && cur === lMap.label) {
        el.setAttribute('label', oMap.label);
        delete lMap.label;
      }
    }

    for (let i = 0; i < ATTRS.length; i += 1) {
      const attr = ATTRS[i];
      if (!el.hasAttribute(attr)) continue;
      const cur = el.getAttribute(attr);
      if (!cur || !cur.trim()) continue;
      let oMap = origAttrMap.get(el);
      let lMap = lastFrAttrMap.get(el);
      if (!oMap) { oMap = {}; origAttrMap.set(el, oMap); }
      if (!lMap) { lMap = {}; lastFrAttrMap.set(el, lMap); }
      if (lang === 'fr') {
        if (lMap[attr] === undefined || cur !== lMap[attr]) oMap[attr] = cur;
        const tr = translateString(oMap[attr], 'fr');
        if (tr !== oMap[attr]) {
          lMap[attr] = tr;
          if (cur !== tr) el.setAttribute(attr, tr);
        }
      } else if (oMap[attr] !== undefined && lMap[attr] !== undefined && cur === lMap[attr]) {
        el.setAttribute(attr, oMap[attr]);
        delete lMap[attr];
      }
    }
  }

  function walkAndApply(rootEl, lang) {
    if (!rootEl) return;
    if (document.title) {
      if (lang === 'fr') document.title = EXACT['RPAS Ops — Canadian CARs Part IX EFB'];
      else document.title = 'RPAS Ops — Canadian CARs Part IX EFB';
    }
    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null);
    let node = walker.currentNode;
    while (node) {
      if (node.nodeType === Node.TEXT_NODE) {
        processTextNode(node, lang);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        processElementAttrs(node, lang);
      }
      node = walker.nextNode();
    }
  }

  function apply(lang, rootEl) {
    activeLang = lang === 'fr' ? 'fr' : 'en';
    if (typeof document === 'undefined') return;
    document.documentElement.setAttribute('lang', activeLang);
    if (observer) observer.disconnect();
    try {
      walkAndApply(rootEl || document.body, activeLang);
    } finally {
      if (observer && document.body) {
        observer.observe(document.body, { childList: true, subtree: true, characterData: true });
      }
    }
  }

  function initObserver() {
    if (typeof MutationObserver === 'undefined' || typeof document === 'undefined' || !document.body) return;
    if (observer) return;
    observer = new MutationObserver(() => {
      if (activeLang !== 'fr' || scheduled) return;
      scheduled = true;
      const run = () => {
        scheduled = false;
        if (activeLang === 'fr') apply('fr', document.body);
      };
      if (typeof requestAnimationFrame === 'function') requestAnimationFrame(run);
      else setTimeout(run, 16);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initObserver);
    else initObserver();
  }

  const api = {
    apply,
    translateString,
    translateBriefScript,
    translateClearanceTemplate,
    exactCount: Object.keys(EXACT).length,
    patternCount: PATTERNS.length
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.RPASI18N = api;
})(typeof window !== 'undefined' ? window : globalThis);
