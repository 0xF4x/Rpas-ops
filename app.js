// 1. DATA
const WEIGHT_CLASSES = {
  micro: { id: 'micro', label: 'Micro (< 250 g)', sub: 'Mini 4K • No cert/reg', note: '< 250 g (Exempt)' },
  small: { id: 'small', label: 'Small (250 g–25 kg)', sub: 'Standard Part IX RPAS', note: '250 g–25 kg (Part IX)' },
  medium: { id: 'medium', label: 'Medium (> 25–150 kg)', sub: 'Advanced / Complex only', note: '> 25–150 kg (152.4 m sep)' }
};

const DRONE_PRESETS = [
  // Canadian-Built RPAS
  { group: 'Canadian-Built RPAS', name: 'Draganfly Commander 3 XL (CA)', weightClass: 'small', reg: 'C-DFC3XL', maxWind: 45, decl: '922.04' },
  { group: 'Canadian-Built RPAS', name: 'Draganfly Apex (CA)', weightClass: 'small', reg: 'C-DFAPEX', maxWind: 43, decl: '922.04' },
  { group: 'Canadian-Built RPAS', name: 'Draganfly Heavy Lift (CA)', weightClass: 'medium', reg: 'C-DFHL', maxWind: 45, decl: 'Medium RPAS' },
  { group: 'Canadian-Built RPAS', name: 'Teledyne FLIR SkyRanger R70 (CA)', weightClass: 'small', reg: 'C-R70', maxWind: 65, decl: '922.04' },
  { group: 'Canadian-Built RPAS', name: 'Teledyne FLIR SkyRanger R80D (CA)', weightClass: 'small', reg: 'C-R80D', maxWind: 65, decl: '922.04' },
  { group: 'Canadian-Built RPAS', name: 'Volatus Canary (CA)', weightClass: 'small', reg: 'C-CANARY', maxWind: 43, decl: '922.04' },
  { group: 'Canadian-Built RPAS', name: 'Avidrone 210TL Tandem (CA)', weightClass: 'medium', reg: 'C-AV210', maxWind: 55, decl: 'Medium RPAS' },

  // DJI Micro (< 250 g)
  { group: 'DJI — Micro (< 250 g)', name: 'DJI Neo (135 g)', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 29, decl: 'Microdrone' },
  { group: 'DJI — Micro (< 250 g)', name: 'DJI Flip (249 g)', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 38, decl: 'Microdrone' },
  { group: 'DJI — Micro (< 250 g)', name: 'DJI Mini 4 Pro', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 38, decl: 'Microdrone' },
  { group: 'DJI — Micro (< 250 g)', name: 'DJI Mini 4K', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 38, decl: 'Microdrone' },
  { group: 'DJI — Micro (< 250 g)', name: 'DJI Mini 3 Pro', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 38, decl: 'Microdrone' },
  { group: 'DJI — Micro (< 250 g)', name: 'DJI Mini 3', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 38, decl: 'Microdrone' },
  { group: 'DJI — Micro (< 250 g)', name: 'DJI Mini 2 SE', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 38, decl: 'Microdrone' },
  { group: 'DJI — Micro (< 250 g)', name: 'DJI Mini 2', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 38, decl: 'Microdrone' },
  { group: 'DJI — Micro (< 250 g)', name: 'DJI Mini SE / Mavic Mini', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 30, decl: 'Microdrone' },

  // DJI Consumer & Cinema (Small)
  { group: 'DJI — Consumer & Cinema (Small)', name: 'DJI Air 3S', weightClass: 'small', reg: 'C-AIR3S', maxWind: 43, decl: '922.04' },
  { group: 'DJI — Consumer & Cinema (Small)', name: 'DJI Air 3', weightClass: 'small', reg: 'C-AIR3', maxWind: 43, decl: '922.04' },
  { group: 'DJI — Consumer & Cinema (Small)', name: 'DJI Air 2S', weightClass: 'small', reg: 'C-AIR2S', maxWind: 38, decl: '922.04' },
  { group: 'DJI — Consumer & Cinema (Small)', name: 'DJI Mavic Air 2', weightClass: 'small', reg: 'C-MA2', maxWind: 38, decl: '922.04' },
  { group: 'DJI — Consumer & Cinema (Small)', name: 'DJI Mavic 3 Pro / Cine', weightClass: 'small', reg: 'C-M3PRO', maxWind: 43, decl: '922.04' },
  { group: 'DJI — Consumer & Cinema (Small)', name: 'DJI Mavic 3 Classic', weightClass: 'small', reg: 'C-M3C', maxWind: 43, decl: '922.04' },
  { group: 'DJI — Consumer & Cinema (Small)', name: 'DJI Mavic 3 / Cine', weightClass: 'small', reg: 'C-M3', maxWind: 43, decl: '922.04' },
  { group: 'DJI — Consumer & Cinema (Small)', name: 'DJI Mavic 2 Pro / Zoom', weightClass: 'small', reg: 'C-M2P', maxWind: 38, decl: '922.04' },
  { group: 'DJI — Consumer & Cinema (Small)', name: 'DJI Mavic Pro / Platinum', weightClass: 'small', reg: 'C-MPRO', maxWind: 36, decl: 'Basic / Adv' },
  { group: 'DJI — Consumer & Cinema (Small)', name: 'DJI Phantom 4 Pro V2.0', weightClass: 'small', reg: 'C-P4PV2', maxWind: 36, decl: '922.04' },
  { group: 'DJI — Consumer & Cinema (Small)', name: 'DJI Phantom 4 RTK', weightClass: 'small', reg: 'C-P4RTK', maxWind: 36, decl: '922.04' },
  { group: 'DJI — Consumer & Cinema (Small)', name: 'DJI Inspire 2', weightClass: 'small', reg: 'C-INS2', maxWind: 36, decl: '922.04' },
  { group: 'DJI — Consumer & Cinema (Small)', name: 'DJI Inspire 3', weightClass: 'small', reg: 'C-INS3', maxWind: 50, decl: '922.04' },
  { group: 'DJI — Consumer & Cinema (Small)', name: 'DJI Avata 2 (FPV)', weightClass: 'small', reg: 'C-AVATA2', maxWind: 38, decl: 'Basic / Adv' },
  { group: 'DJI — Consumer & Cinema (Small)', name: 'DJI Avata (FPV)', weightClass: 'small', reg: 'C-AVATA', maxWind: 38, decl: 'Basic / Adv' },
  { group: 'DJI — Consumer & Cinema (Small)', name: 'DJI FPV', weightClass: 'small', reg: 'C-DJIFPV', maxWind: 49, decl: 'Basic / Adv' },

  // DJI Enterprise & Agriculture
  { group: 'DJI — Enterprise & Agriculture', name: 'DJI Matrice 4E', weightClass: 'small', reg: 'C-M4E', maxWind: 43, decl: '922.04, 922.05' },
  { group: 'DJI — Enterprise & Agriculture', name: 'DJI Matrice 4T', weightClass: 'small', reg: 'C-M4T', maxWind: 43, decl: '922.04, 922.05' },
  { group: 'DJI — Enterprise & Agriculture', name: 'DJI Matrice 4D / 4TD (Dock)', weightClass: 'small', reg: 'C-M4D', maxWind: 43, decl: '922.04' },
  { group: 'DJI — Enterprise & Agriculture', name: 'DJI Mavic 3 Enterprise (M3E)', weightClass: 'small', reg: 'C-M3E', maxWind: 43, decl: '922.04, 922.05' },
  { group: 'DJI — Enterprise & Agriculture', name: 'DJI Mavic 3 Thermal (M3T)', weightClass: 'small', reg: 'C-M3T', maxWind: 43, decl: '922.04, 922.05' },
  { group: 'DJI — Enterprise & Agriculture', name: 'DJI Mavic 3 Multispectral (M3M)', weightClass: 'small', reg: 'C-M3M', maxWind: 43, decl: '922.04, 922.05' },
  { group: 'DJI — Enterprise & Agriculture', name: 'DJI Mavic 2 Enterprise Advanced', weightClass: 'small', reg: 'C-M2EA', maxWind: 38, decl: '922.04' },
  { group: 'DJI — Enterprise & Agriculture', name: 'DJI Matrice 30 / 30T', weightClass: 'small', reg: 'C-M30T', maxWind: 43, decl: '922.04, 922.05' },
  { group: 'DJI — Enterprise & Agriculture', name: 'DJI Matrice 300 RTK', weightClass: 'small', reg: 'C-M300', maxWind: 54, decl: '922.04, 922.05' },
  { group: 'DJI — Enterprise & Agriculture', name: 'DJI Matrice 350 RTK', weightClass: 'small', reg: 'C-M350', maxWind: 43, decl: '922.04, 922.05' },
  { group: 'DJI — Enterprise & Agriculture', name: 'DJI Matrice 400', weightClass: 'small', reg: 'C-M400', maxWind: 43, decl: '922.04' },
  { group: 'DJI — Enterprise & Agriculture', name: 'DJI Matrice 600 Pro', weightClass: 'small', reg: 'C-M600', maxWind: 29, decl: '922.04' },
  { group: 'DJI — Enterprise & Agriculture', name: 'DJI FlyCart 30 (Delivery)', weightClass: 'medium', reg: 'C-FC30', maxWind: 43, decl: 'Medium RPAS' },
  { group: 'DJI — Enterprise & Agriculture', name: 'DJI Agras T25', weightClass: 'medium', reg: 'C-AGT25', maxWind: 29, decl: 'Medium RPAS / Ag' },
  { group: 'DJI — Enterprise & Agriculture', name: 'DJI Agras T40', weightClass: 'medium', reg: 'C-AGT40', maxWind: 29, decl: 'Medium RPAS / Ag' },
  { group: 'DJI — Enterprise & Agriculture', name: 'DJI Agras T50', weightClass: 'medium', reg: 'C-AGT50', maxWind: 29, decl: 'Medium RPAS / Ag' },

  // Autel Robotics
  { group: 'Autel Robotics', name: 'Autel EVO Nano / Nano+ (249 g)', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 38, decl: 'Microdrone' },
  { group: 'Autel Robotics', name: 'Autel EVO Lite / Lite+', weightClass: 'small', reg: 'C-EVOL', maxWind: 38, decl: 'Basic / Adv' },
  { group: 'Autel Robotics', name: 'Autel EVO Lite Enterprise (640T/6K)', weightClass: 'small', reg: 'C-EVOLE', maxWind: 38, decl: '922.04' },
  { group: 'Autel Robotics', name: 'Autel EVO II Pro V3', weightClass: 'small', reg: 'C-EVO2', maxWind: 43, decl: '922.04' },
  { group: 'Autel Robotics', name: 'Autel EVO II Dual 640T V3', weightClass: 'small', reg: 'C-EVO2T', maxWind: 43, decl: '922.04' },
  { group: 'Autel Robotics', name: 'Autel EVO Max 4T / 4N', weightClass: 'small', reg: 'C-MAX4T', maxWind: 43, decl: '922.04' },
  { group: 'Autel Robotics', name: 'Autel Alpha', weightClass: 'small', reg: 'C-ALPHA', maxWind: 43, decl: '922.04' },
  { group: 'Autel Robotics', name: 'Autel Dragonfish Standard (VTOL)', weightClass: 'small', reg: 'C-DFISH', maxWind: 43, decl: '922.04' },

  // Skydio & Parrot
  { group: 'Skydio & Parrot', name: 'Skydio 2 / 2+', weightClass: 'small', reg: 'C-SKY2', maxWind: 40, decl: 'Basic / Adv' },
  { group: 'Skydio & Parrot', name: 'Skydio X2D / X2E', weightClass: 'small', reg: 'C-SKYX2', maxWind: 37, decl: '922.04' },
  { group: 'Skydio & Parrot', name: 'Skydio X10 / X10D', weightClass: 'small', reg: 'C-SKYX10', maxWind: 45, decl: '922.04' },
  { group: 'Skydio & Parrot', name: 'Parrot ANAFI', weightClass: 'small', reg: 'C-ANAFI', maxWind: 50, decl: 'Basic / Adv' },
  { group: 'Skydio & Parrot', name: 'Parrot ANAFI USA', weightClass: 'small', reg: 'C-ANUSA', maxWind: 53, decl: '922.04, 922.05' },
  { group: 'Skydio & Parrot', name: 'Parrot ANAFI Ai', weightClass: 'small', reg: 'C-ANAI', maxWind: 50, decl: '922.04, 922.05' },

  // Consumer & Compact Brands
  { group: 'Consumer & Compact Brands', name: 'Potensic ATOM / ATOM SE (249 g)', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 38, decl: 'Microdrone' },
  { group: 'Consumer & Compact Brands', name: 'Potensic ATOM 2 (249 g)', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 38, decl: 'Microdrone' },
  { group: 'Consumer & Compact Brands', name: 'HoverAir X1 (125 g)', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 28, decl: 'Microdrone' },
  { group: 'Consumer & Compact Brands', name: 'HoverAir X1 Pro / ProMax (192 g)', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 38, decl: 'Microdrone' },
  { group: 'Consumer & Compact Brands', name: 'FIMI X8 Mini V2 / Mini 3 (249 g)', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 38, decl: 'Microdrone' },
  { group: 'Consumer & Compact Brands', name: 'FIMI X8 Pro / X8 SE', weightClass: 'small', reg: 'C-FIMIX8', maxWind: 43, decl: 'Basic / Adv' },
  { group: 'Consumer & Compact Brands', name: 'Specta Mini (249 g)', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 38, decl: 'Microdrone' },
  { group: 'Consumer & Compact Brands', name: 'Specta Air', weightClass: 'small', reg: 'C-SPECTA', maxWind: 43, decl: 'Basic / Adv' },
  { group: 'Consumer & Compact Brands', name: 'Holy Stone HS360S / HS440 (249 g)', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 28, decl: 'Microdrone' },
  { group: 'Consumer & Compact Brands', name: 'Holy Stone HS720G / HS720E', weightClass: 'small', reg: 'C-HS720', maxWind: 30, decl: 'Basic' },
  { group: 'Consumer & Compact Brands', name: 'Ruko F11GIM2 / F11 Pro', weightClass: 'small', reg: 'C-RUKOF11', maxWind: 32, decl: 'Basic' },
  { group: 'Consumer & Compact Brands', name: 'EXO Blackhawk 2 / Cinemaster 2', weightClass: 'small', reg: 'C-EXO2', maxWind: 38, decl: 'Basic' },

  // Mapping, VTOL, Heavy-Lift & Industrial
  { group: 'Mapping, VTOL & Heavy-Lift', name: 'AgEagle (senseFly) eBee X', weightClass: 'small', reg: 'C-EBEEX', maxWind: 46, decl: '922.04, 922.05, 922.06' },
  { group: 'Mapping, VTOL & Heavy-Lift', name: 'AgEagle eBee TAC / VISION', weightClass: 'small', reg: 'C-EBEET', maxWind: 46, decl: '922.04, 922.05' },
  { group: 'Mapping, VTOL & Heavy-Lift', name: 'WingtraOne GEN II (VTOL)', weightClass: 'small', reg: 'C-WING2', maxWind: 43, decl: '922.04' },
  { group: 'Mapping, VTOL & Heavy-Lift', name: 'WingtraRAY (VTOL)', weightClass: 'small', reg: 'C-WRAY', maxWind: 43, decl: '922.04' },
  { group: 'Mapping, VTOL & Heavy-Lift', name: 'Quantum-Systems Trinity Pro (VTOL)', weightClass: 'small', reg: 'C-TRINP', maxWind: 40, decl: '922.04' },
  { group: 'Mapping, VTOL & Heavy-Lift', name: 'Inspired Flight IF800 Tomcat', weightClass: 'small', reg: 'C-IF800', maxWind: 43, decl: '922.04' },
  { group: 'Mapping, VTOL & Heavy-Lift', name: 'Inspired Flight IF1200A', weightClass: 'small', reg: 'C-IF1200', maxWind: 43, decl: '922.04' },
  { group: 'Mapping, VTOL & Heavy-Lift', name: 'Freefly Astro', weightClass: 'small', reg: 'C-ASTRO', maxWind: 43, decl: '922.04' },
  { group: 'Mapping, VTOL & Heavy-Lift', name: 'Freefly Alta X', weightClass: 'medium', reg: 'C-ALTAX', maxWind: 45, decl: 'Medium RPAS' },
  { group: 'Mapping, VTOL & Heavy-Lift', name: 'Microdrones md4-1000 / EasyOne', weightClass: 'small', reg: 'C-MD1000', maxWind: 43, decl: '922.04' },
  { group: 'Mapping, VTOL & Heavy-Lift', name: 'Sony Airpeak S1', weightClass: 'small', reg: 'C-AIRPK1', maxWind: 72, decl: '922.04' },
  { group: 'Mapping, VTOL & Heavy-Lift', name: 'Yuneec H520E / H850 RTK', weightClass: 'small', reg: 'C-H850', maxWind: 45, decl: '922.04' },
  { group: 'Mapping, VTOL & Heavy-Lift', name: 'WISPR Ranger Pro 1100', weightClass: 'small', reg: 'C-WISPR', maxWind: 43, decl: '922.04' },
  { group: 'Mapping, VTOL & Heavy-Lift', name: 'Flyability Elios 3 (Confined Space)', weightClass: 'small', reg: 'C-ELIOS3', maxWind: 25, decl: 'Indoor / Special' },
  { group: 'Mapping, VTOL & Heavy-Lift', name: 'XAG P100 Pro / P150 (Ag)', weightClass: 'medium', reg: 'C-XAGP100', maxWind: 29, decl: 'Medium RPAS / Ag' },

  // Custom FPV & DIY Builds
  { group: 'Custom FPV & DIY Builds', name: 'Sub-250g TinyWhoop / 2" Cinewhoop', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 25, decl: 'Microdrone FPV' },
  { group: 'Custom FPV & DIY Builds', name: 'Sub-250g 3–3.5" Toothpick / LR FPV', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 32, decl: 'Microdrone FPV' },
  { group: 'Custom FPV & DIY Builds', name: '3.5" Cinewhoop (250–600 g)', weightClass: 'small', reg: 'C-CINE35', maxWind: 35, decl: 'Basic / Adv' },
  { group: 'Custom FPV & DIY Builds', name: '5" Freestyle / Racing FPV Quad', weightClass: 'small', reg: 'C-FPV5', maxWind: 45, decl: 'Basic / Adv' },
  { group: 'Custom FPV & DIY Builds', name: '7" Long-Range FPV Quad', weightClass: 'small', reg: 'C-FPV7', maxWind: 45, decl: 'Basic / Adv' },
  { group: 'Custom FPV & DIY Builds', name: 'Cinelifter X8 Heavy FPV', weightClass: 'small', reg: 'C-CINE8', maxWind: 45, decl: 'Basic / Adv' },
  { group: 'Custom FPV & DIY Builds', name: 'Fixed-Wing FPV / ArduPilot / iNav', weightClass: 'small', reg: 'C-FWFPV', maxWind: 40, decl: 'Basic / Adv' }
];

const MICRO_GROUPS = [
  {
    title: 'Microdrone Safety & Airspace Go/No-Go (< 250 g)',
    items: [
      { id: 'micro-fitness', label: 'Pilot fit to fly — rested, 12h alcohol & unimpaired', detail: 'Rested, alert, ≥ 12 hours since alcohol, and not impaired by any drug or medication (operating impaired violates CAR 900.06).' },
      { id: 'micro-airspace', label: 'Restricted airspace, National Parks & emergency scenes clear', detail: 'Not taking off/landing in a National Park, inside Class F Restricted (CYR) airspace, or within a police/fire emergency perimeter (CAR 900.08).' },
      { id: 'micro-events', label: 'Not an advertised public event (unless holding SFOC)', detail: 'Confirmed site is not an advertised concert, festival, or sporting event (CAR 903.01 requires an SFOC-RPAS even for < 250 g microdrones).' },
      { id: 'micro-900-06', label: 'CAR 900.06 safe separation, VLOS & manned-aircraft scan', detail: 'Staying well clear of aerodromes, aircraft, and crowds; keeping drone in direct unaided sight below 400 ft AGL.' },
      { id: 'micro-hardware', label: 'Props, warm battery, RTH height & SD card checked', detail: 'Batteries charged & warm, props clean (zero frost/cracks), gimbal guard off, and RTH height set above nearby trees/buildings.' }
    ]
  }
];

const OPERATION_MODES = {
  basic: {
    id: 'basic', name: 'Basic (Class G)', standard: 'CARs Part IX • Basic Ops',
    airspace: 'Uncontrolled (Class G) only', bystanders: '≥ 30 m (100 ft) horizontal', sight: 'Unaided VLOS • > 5.6 km airport',
    extraCheck: { id: 'mode-basic', label: 'Class G uncontrolled airspace & aerodrome buffers verified', detail: 'Confirmed outside controlled airspace, > 5.6 km (3 NM) from certified airports, > 1.9 km (1 NM) from heliports (CAR 901.47), and ≥ 30 m from uninvolved people.' }
  },
  controlled: {
    id: 'controlled', name: 'Controlled Airspace', standard: 'RPAS Std 922.04',
    airspace: 'Controlled (NAV Auth)', bystanders: '≥ 30 m (100 ft) horizontal', sight: 'Unaided VLOS at all times',
    extraCheck: { id: 'mode-auth', label: 'NAV CANADA RPAS Flight Authorization active (CAR 901.71)', detail: 'Authorization approved for exact airspace class, altitude ceiling, and UTC time window; local ATC phone saved in Emergency.' }
  },
  near: {
    id: 'near', name: 'Near People (<30 m)', standard: 'RPAS Std 922.05',
    airspace: 'Uncontrolled (or Auth if Controlled)', bystanders: '5 m to 30 m (16.4–100 ft)', sight: 'Unaided VLOS at all times',
    extraCheck: { id: 'mode-near', label: '922.05 Near-People declaration & 5 m buffer verified', detail: 'Aircraft holds an active TC 922.05 declaration (or Medium PVD) and flight path keeps ≥ 5 m (16.4 ft) horizontal clearance.' }
  },
  over: {
    id: 'over', name: 'Over People (<5 m)', standard: 'RPAS Std 922.06',
    airspace: 'Uncontrolled (or Auth if Controlled)', bystanders: '< 5 m (16.4 ft) or directly over', sight: 'Unaided VLOS at all times',
    extraCheck: { id: 'mode-over', label: '922.06 Over-People declaration & emergency zone ready', detail: 'Aircraft holds an active TC 922.06 declaration (or Medium PVD); emergency landing zone clear of crowds.' }
  },
  sheltered: {
    id: 'sheltered', name: 'Sheltered Ops', standard: 'CARs Part IX (Small Adv)',
    smallOnly: true,
    airspace: 'Uncontrolled (or Auth if Controlled)', bystanders: '≥ 30 m (100 ft) at any altitude', sight: '≤ 30 m above / ≤ 61 m from structure',
    extraCheck: { id: 'mode-sheltered', label: 'Small RPAS sheltered geometry & 3.7 km limit verified', detail: 'Small RPAS (250 g–25 kg) stays ≤ 30 m (100 ft) above and ≤ 61 m (200 ft) horizontally from structure, ≥ 30 m from public, within 3.7 km (2 NM).' }
  },
  evlos: {
    id: 'evlos', name: 'EVLOS', standard: 'CARs Part IX (Small Adv)',
    smallOnly: true,
    airspace: 'Uncontrolled (Class G) only', bystanders: '≥ 30 m (100 ft) horizontal', sight: 'Certified VO • ≤ 3.7 km (2 NM)',
    extraCheck: { id: 'mode-evlos', label: 'Visual Observer (VO) briefed, sober & certified', detail: 'Small RPAS in Class G; VO holds ≥ Basic RPAS certificate, meets CAR 901.19 fitness rules, has direct comms, and stays ≤ 3.7 km (2 NM) from RPA.' }
  },
  complex: {
    id: 'complex', name: 'Level 1 Complex (BVLOS)', standard: 'CARs Part IX • RPOC + Std 922.07/08',
    airspace: 'Uncontrolled (Class G) • > 5.6 km airport', bystanders: 'Sparsely populated (≥ 1 km populated area)', sight: 'Lower-Risk BVLOS • ≤ 400 ft AGL • DAA',
    extraCheck: { id: 'mode-complex', label: 'RPOC, L1 Complex cert (18+) & PVD (922.07/922.08) active', detail: 'Operating under an active RPAS Operator Certificate (RPOC), Level 1 Complex certificate, Pre-Validated Declaration (922.07 reliability & 922.08 containment), and DAA / lost-link plan.' }
  }
};

const BASE_GROUPS = [
  {
    title: '1. Crew Fitness, Docs & Airworthiness',
    items: [
      { id: 'crew-fit', label: 'CAR 901.19 fit for duty — rested, 12h alcohol & unimpaired', detail: 'Pilot & any VO are rested and fit: ≥ 12 hours since any alcohol, and not under the influence of alcohol or any impairing drug (CAR 901.19).' },
      { id: 'reg-mark', label: 'Drone registered & TC registration # marked on hull', detail: 'RPAS (≥ 250 g) registered with Transport Canada and registration number clearly visible on the exterior (CAR 901.02–901.03).' },
      { id: 'cert-decl', label: 'Pilot certificate, Photo ID & drone manual on site', detail: 'Valid Transport Canada RPAS Pilot Certificate, government photo ID, registration proof, and manufacturer operating manual immediately accessible (CAR 901.30).' },
      { id: 'hardware', label: 'Airframe, props, zero frost/ice & RTH height set', detail: 'No cracks/prop wear; zero frost, ice, or snow adhering (CAR 901.29); batteries warm & charged; RTH failsafe altitude set above tallest obstacle (CAR 901.23).' }
    ]
  },
  {
    title: '2. CAR 901.27 Site Survey, Airspace & Weather',
    items: [
      { id: 'weather', label: 'CAR 901.27 site survey, NOTAMs & VLOS weather verified', detail: 'Surveyed airspace, obstacles/wires, aerodromes, active NOTAMs, wind/gusts, and confirmed visibility supports continuous VLOS with no expected icing (CAR 901.28).' },
      { id: 'site-sep', label: 'Launch pad, bystander buffer & emergency zone clear', detail: 'Take-off/landing area level and clear of uninvolved bystanders, pets, and overhead hazards; backup emergency landing spot picked.' }
    ]
  }
];

const FLIGHT_REVIEW_GROUPS = [
  {
    title: '1. Documents & Checklists Pack',
    items: [
      { id: 'fr-exam', label: 'Small Advanced Exam pass confirmation (≥ 80%)', detail: 'Printed or digital reference from Transport Canada Drone Management Portal.' },
      { id: 'fr-id', label: 'Government-issued photo ID', detail: 'Matches your name on the Drone Management Portal exactly.' },
      { id: 'fr-reg', label: 'Certificate of Registration + marked airframe', detail: 'Registration number visibly marked on exterior of RPAS (≥ 250 g).' },
      { id: 'fr-manual', label: 'Operating manual & written checklists', detail: 'Site survey, Normal pre-flight, and Emergency checklists ready on site (CAR 901.30).' }
    ]
  },
  {
    title: '2. CAR 901.27 Site Survey & Oral Brief',
    items: [
      { id: 'fr-survey', label: 'Walk through full CAR 901.27 site survey', detail: 'Cover operational boundaries, airspace class, altitudes/routes, obstacles, aerodromes, bystanders, and weather.' },
      { id: 'fr-auth', label: 'Airspace check, NOTAMs & NAV Drone workflow', detail: 'Show how you check active NOTAMs, request controlled airspace auth, and locate ATC contact numbers.' },
      { id: 'fr-failsafe', label: 'Battery limits, RTH height & lost-link config', detail: 'Set RTH above tallest nearby obstacle; state your low/critical battery abort thresholds.' },
      { id: 'fr-fit', label: 'Crew fitness (IMSAFE) & VO briefing', detail: 'Confirm CAR 901.19 fitness, bystander buffer, and emergency landing zone before powering on.' }
    ]
  },
  {
    title: '3. Practical Flight Maneuvers (Std 921.02)',
    items: [
      { id: 'fr-takeoff', label: 'Controlled takeoff & stable eye-level hover', detail: 'Announce "Launching", climb smoothly to eye level, verify drift/controls/battery before departing.' },
      { id: 'fr-box', label: 'Box / rectangular circuit in VLOS', detail: 'Hold steady altitude and heading legs nose-out, side-on, and nose-in without staring at the screen.' },
      { id: 'fr-fig8', label: 'Smooth figure-8 coordination', detail: 'Demonstrate coordinated pitch, roll, and yaw turns at constant altitude and safe distance.' },
      { id: 'fr-orbit', label: 'Orbit / POI circle + distance judgment', detail: 'Maintain consistent radius around a fixed point and accurately estimate distance to obstacles/people.' }
    ]
  },
  {
    title: '4. Emergency Drills & Post-Flight',
    items: [
      { id: 'fr-lostlink', label: 'Lost C2 Link & Flyaway verbal drill', detail: 'State failsafe behavior, antenna/LOS steps, and immediate ATC notification if entering controlled airspace.' },
      { id: 'fr-manned', label: 'Simulated manned aircraft incursion', detail: 'Immediately yield right-of-way, descend safely, and land until the sky is clear.' },
      { id: 'fr-sim-emg', label: 'Reviewer-called emergency & precision landing', detail: 'Handle GPS/sensor/power fault calmly and land cleanly inside the designated landing zone.' },
      { id: 'fr-post', label: 'Post-flight shutdown, inspection & logbook', detail: 'Power down props-safe, inspect frame/batteries, and record flight duration + PIC name (CAR 901.48).' }
    ]
  }
];

const FR_ORAL_CARDS = [
  { id: 'ora-1', cat: 'Regs & Docs', q: 'What documents must be immediately accessible during an Advanced RPAS flight?', a: '1) Pilot Certificate — Advanced Operations + gov’t photo ID; 2) Certificate of Registration (and registration # marked on the drone); 3) Manufacturer operating manual (CAR 901.30); 4) Written site survey, normal & emergency checklists; 5) Any active NAV CANADA authorization or SFOC.' },
  { id: 'ora-2', cat: 'Regs & Docs', q: 'How often do you need a recency activity to keep flying legally?', a: 'Every 24 months under CAR 901.65 (flight review, written exam, or approved recurrent training).' },
  { id: 'ora-3', cat: 'Regs & Docs', q: 'How long must you retain flight records and maintenance records?', a: 'Under CAR 901.48: retain flight records (including PIC/VO names and flight time) for at least 12 months, and maintenance/modification/repair records (including who did the work) for at least 24 months.' },
  { id: 'ora-4', cat: 'Regs & Docs', q: 'When are you required to STOP flying and complete an incident analysis?', a: 'Under CAR 901.49: after any injury requiring medical attention, unintended contact with a person, unanticipated airframe/C2 damage, breach of horizontal/altitude boundaries, collision risk with another aircraft, flyaway, or police/CADORS report. Document cause analysis & corrective action and keep for 12 months.' },
  { id: 'ora-5', cat: 'Regs & Docs', q: 'When must you notify the Transportation Safety Board (TSB)?', a: 'Immediately for any serious injury, fatality, or collision involving a manned aircraft (1-800-387-3557).' },
  { id: 'ora-6', cat: 'Airspace & Wx', q: 'Walk me through every item in a CAR 901.27 site survey.', a: 'Boundaries of the operation, airspace class & regulatory rules, planned altitudes & routes, proximity to obstacles/wires/terrain, proximity to aerodromes & manned traffic, proximity to uninvolved people, and current/forecast weather conditions.' },
  { id: 'ora-7', cat: 'Airspace & Wx', q: 'What is your maximum legal altitude without an SFOC?', a: '400 ft (122 m) AGL — or up to 100 ft (30 m) above a building/structure when operating within 200 ft (61 m) horizontally of it (CAR 901.25).' },
  { id: 'ora-8', cat: 'Airspace & Wx', q: 'How do you check if you are in controlled airspace and request authorization?', a: 'Check the NRC Drone Site Selection Tool or NAV Drone viewer for airspace class and restrictions. For Class C/D/E controlled airspace with a 922.04-declared RPAS, submit a Flight Authorization request in NAV Drone and save the local ATC phone number.' },
  { id: 'ora-9', cat: 'Airspace & Wx', q: 'How do you check NOTAMs before a flight?', a: 'Via NAV CANADA’s CFPS / NAV Drone app — look for temporary airspace closures, wildfire TFRs, cranes, UAS activity, or aerodrome changes in UTC (Zulu) time.' },
  { id: 'ora-10', cat: 'Airspace & Wx', q: 'What are the weather limitations for flying under CARs Part IX?', a: 'Weather must allow continuous unaided VLOS (no fog/low cloud obscuring the drone), stay within the manufacturer’s wind/gust/temperature limits, and have NO icing or expected icing conditions (CAR 901.28–901.29).' },
  { id: 'ora-11', cat: 'Airspace & Wx', q: 'How close can you fly to a certified airport, heliport, or military aerodrome?', a: 'Basic ops must stay > 5.6 km (3 NM) from airports and > 1.9 km (1 NM) from heliports. Advanced ops may enter with established procedures / NAV CANADA authorization. Within 5.6 km of a military aerodrome requires written DND permission + SFOC.' },
  { id: 'ora-12', cat: 'Emergencies', q: 'What happens if you lose your C2 (controller) link mid-flight?', a: 'Maintain unaided visual contact, reposition antennas/yourself for better LOS, and verify the pre-set failsafe (RTH above tallest obstacle, Hover, or Land) triggers. Clear the landing zone before automatic touchdown.' },
  { id: 'ora-13', cat: 'Emergencies', q: 'Your drone suddenly stops responding and heads toward Class C airspace. What do you do?', a: 'Try triggering RTH or switching flight mode (e.g., Sport/ATTI) to regain control. Note heading, altitude, speed, and remaining battery. Immediately call the appropriate ATC unit / Tower because a flyaway entering controlled or Class F restricted airspace requires instant notification.' },
  { id: 'ora-14', cat: 'Emergencies', q: 'A helicopter or floatplane appears nearby during your flight. What is your response?', a: 'Manned aircraft ALWAYS have right-of-way. Immediately announce traffic, steer clear of its flight path, descend rapidly to a safe low altitude, and land until the airspace is completely clear.' },
  { id: 'ora-15', cat: 'Emergencies', q: 'What are your low-battery and critical-battery thresholds, and what if a LiPo starts smoking?', a: 'Typical plan: Low Battery warning (25–30%) = abort mission and head back to pad; Critical (10–15%) = immediate controlled landing at nearest safe ELZ. If a pack swells, sparks, or smokes: land immediately away from people/combustibles, disconnect safely, do NOT touch bare-handed, use sand/Class D or CO₂ if available (keep water/coolant away from active hazards).' },
  { id: 'ora-16', cat: 'Systems & Ops', q: 'Why does taking off from a steel deck or reinforced concrete cause flyaways?', a: 'Ferrous rebar/steel distorts the drone’s magnetometer (compass), causing conflicting heading data vs. GPS — leading to erratic yaw or "toilet-bowling." Move a few metres away or use a raised non-metallic pad.' },
  { id: 'ora-17', cat: 'Systems & Ops', q: 'What rules apply to a Visual Observer (VO)?', a: 'Must hold direct, timely comms with the pilot, monitor only ONE drone at a time, NOT operate a moving vehicle/vessel/aircraft while observing (CAR 901.20), and meet CAR 901.19 fitness rules (12h alcohol, unimpaired).' },
  { id: 'ora-18', cat: 'Systems & Ops', q: 'How do you calculate the horizontal distance from uninvolved bystanders during your flight?', a: 'Standard VLOS = ≥ 30 m (100 ft). Near People (922.05) = ≥ 5 m (16.4 ft). Over People (922.06) = < 5 m or directly over. Medium (> 25 kg) without PVD = > 152.4 m (500 ft). Use visual landmarks on the ground before launch (e.g., 30 m ≈ 6 car lengths / 100 ft).' }
];

const FR_MANEUVERS = [
  {
    id: 'man-hover',
    title: '1. Takeoff & Eye-Level Hover',
    goal: 'Confirm aircraft stability, compass, wind drift, and control response before leaving the launch area.',
    callout: '“Area clear — launching.”',
    criteria: 'Smooth vertical climb to 1.5–2 m; hold steady 10–15 s; check yaw/pitch/roll & battery voltage; announce clear departure.',
    svg: '<svg viewBox="0 0 220 96" width="220" height="96" aria-hidden="true"><line x1="18" y1="80" x2="202" y2="80" stroke="var(--border-strong)" stroke-width="2"/><rect x="92" y="76" width="36" height="8" rx="2" fill="var(--accent)" fill-opacity="0.35" stroke="var(--accent)" stroke-width="1.5"/><path d="M110 74 L110 28" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 4"/><circle cx="110" cy="26" r="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/><circle cx="110" cy="26" r="3" fill="var(--accent)"/><text x="128" y="30" fill="var(--text-muted)" font-size="10" font-weight="600">Hold 10–15s</text><text x="110" y="92" fill="var(--text-faint)" font-size="9" text-anchor="middle">Launch Pad (H)</text></svg>'
  },
  {
    id: 'man-box',
    title: '2. Rectangular / Box Circuit',
    goal: 'Show confident orientation control moving away, across, toward (nose-in), and landing without screen fixation.',
    callout: '“Starting box pattern — eyes on aircraft.”',
    criteria: 'Crisp 90° corners, consistent altitude & speed, smooth nose-in corrections (watch reversed roll!), stay inside operational boundary.',
    svg: '<svg viewBox="0 0 220 96" width="220" height="96" aria-hidden="true"><rect x="44" y="18" width="132" height="58" rx="6" fill="var(--accent-soft)" fill-opacity="0.4" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/><circle cx="44" cy="76" r="4.5" fill="var(--ok)"/><polygon points="116,18 106,13 106,23" fill="var(--accent)"/><polygon points="176,52 171,42 181,42" fill="var(--accent)"/><polygon points="104,76 114,71 114,81" fill="var(--accent)"/><text x="110" y="51" fill="var(--text-muted)" font-size="10" text-anchor="middle" font-weight="600">Constant Alt &amp; Speed</text></svg>'
  },
  {
    id: 'man-fig8',
    title: '3. Coordinated Figure-8',
    goal: 'Prove smooth multi-axis stick coordination (pitch + roll + yaw together) at constant altitude.',
    callout: '“Entering figure-8 — clear left and right.”',
    criteria: 'Two balanced loops crossing over centre pad, no jerky stops or altitude swings, keep UNAIDED VLOS throughout.',
    svg: '<svg viewBox="0 0 220 96" width="220" height="96" aria-hidden="true"><path d="M110 48 C82 14, 28 14, 28 48 C28 82, 82 82, 110 48 C138 14, 192 14, 192 48 C192 82, 138 82, 110 48 Z" fill="none" stroke="var(--accent)" stroke-width="2.2"/><circle cx="110" cy="48" r="4.5" fill="var(--danger)"/><polygon points="62,21 54,17 56,26" fill="var(--accent)"/><polygon points="158,75 166,79 164,70" fill="var(--accent)"/></svg>'
  },
  {
    id: 'man-orbit',
    title: '4. Orbit / POI Circle',
    goal: 'Circle a fixed reference point while keeping constant radius, altitude, and nose aimed inward.',
    callout: '“Orbiting target at [X] m radius.”',
    criteria: 'Smooth lateral + yaw coordination, accurate distance estimation to the point of interest, continuous obstacle scan.',
    svg: '<svg viewBox="0 0 220 96" width="220" height="96" aria-hidden="true"><circle cx="110" cy="48" r="34" fill="var(--accent-soft)" fill-opacity="0.35" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 3"/><circle cx="110" cy="48" r="6" fill="var(--warn)"/><line x1="110" y1="48" x2="144" y2="48" stroke="var(--warn)" stroke-width="1.5"/><circle cx="144" cy="48" r="4" fill="var(--accent)"/><polygon points="110,14 119,10 119,18" fill="var(--accent)"/><text x="110" y="92" fill="var(--text-faint)" font-size="9" text-anchor="middle">Nose-In Constant Radius</text></svg>'
  },
  {
    id: 'man-land',
    title: '5. Emergency & Precision Landing',
    goal: 'Respond calmly to a reviewer-called fault and bring the aircraft safely down on the landing pad.',
    callout: '“Returning to pad — clear for landing.”',
    criteria: 'Immediate hazard/ELZ decision, verbalized actions (e.g., ATTI/GPS loss or manned traffic), gentle touchdown inside pad, safe prop shutdown.',
    svg: '<svg viewBox="0 0 220 96" width="220" height="96" aria-hidden="true"><line x1="18" y1="78" x2="202" y2="78" stroke="var(--border-strong)" stroke-width="2"/><path d="M40 24 Q96 24 110 72" fill="none" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="5 4"/><rect x="92" y="74" width="36" height="8" rx="2" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.5"/><circle cx="40" cy="24" r="5" fill="var(--warn)"/><text x="40" y="15" fill="var(--warn)" font-size="9" text-anchor="middle" font-weight="700">Fault</text><text x="110" y="92" fill="var(--ok)" font-size="9" text-anchor="middle" font-weight="700">ELZ / Pad</text></svg>'
  }
];

// 50 Transport Canada Small Advanced Exam (TP 15263E) Questions
const QUIZ_QUESTIONS = [
  // AIR LAW (16)
  { domain: 'Air Law', tag: 'Air Law • Controlled Airspace (922.04)', question: 'You plan to fly a 1.8 kg drone in VLOS inside Class C controlled airspace. What is required before takeoff?', options: ['A Basic certificate and Flight Reviewer sign-off', 'An Advanced certificate, a 922.04-declared drone, and NAV CANADA RPAS Flight Authorization', 'An SFOC for all flights under 25 kg', 'No authorization if below 100 ft AGL'], correctIndex: 1, explanation: 'Controlled airspace VLOS requires an Advanced certificate, a 922.04-declared drone, and NAV CANADA RPAS Flight Authorization (CAR 901.71).' },
  { domain: 'Air Law', tag: 'Air Law • Separation (922.05)', question: 'Your small RPAS has a 922.05 declaration (near people) but NOT 922.06 (over people). What is your minimum horizontal distance from uninvolved people?', options: ['30 m (100 ft)', '15 m (50 ft)', 'More than 5 m (16.4 ft)', '0 m — directly overhead'], correctIndex: 2, explanation: 'Under RPAS Standard 922.05 / CAR 901.69(b), you may fly < 30 m from uninvolved people, provided you stay > 5 m (16.4 ft) horizontally.' },
  { domain: 'Air Law', tag: 'Air Law • Sheltered Ops', question: 'When flying a sheltered operation around a building without direct VLOS or a visual observer, what are the maximum structure limits?', options: ['≤ 30 m (100 ft) above and ≤ 61 m (200 ft) horizontally from the structure', '≤ 61 m (200 ft) above and ≤ 30 m (100 ft) horizontally', '≤ 122 m (400 ft) above with no horizontal limit', '≤ 15 m above and ≤ 30 m horizontally'], correctIndex: 0, explanation: 'Sheltered operations allow flight ≤ 30 m (100 ft) above a structure and ≤ 61 m (200 ft) horizontally, within 3.7 km of the pilot and ≥ 30 m from uninvolved people.' },
  { domain: 'Air Law', tag: 'Air Law • EVLOS Ops', question: 'During an Extended Visual Line-of-Sight (EVLOS) operation with a small drone, which condition is mandatory?', options: ['May be conducted in controlled airspace with ATC permission', 'The Visual Observer (VO) must hold at least a Basic drone pilot certificate', 'Range extends up to 9.3 km (5 NM)', 'Bystander separation drops to 5 m automatically'], correctIndex: 1, explanation: 'EVLOS is restricted to uncontrolled airspace, ≥ 30 m from uninvolved people, within 3.7 km (2 NM) of pilot/station/VO, and requires a VO with at least a Basic certificate.' },
  { domain: 'Air Law', tag: 'Air Law • Visual Observers (CAR 901.20)', question: 'Under CAR 901.20, which statement about Visual Observers (VOs) is correct?', options: ['A VO may monitor two drones simultaneously', 'A VO may perform duties while driving a slow support vehicle', 'A VO may not perform observer duties while operating a moving vehicle, vessel, or aircraft', 'A VO is exempt from timely communication in Class G'], correctIndex: 2, explanation: 'CAR 901.20 prohibits a VO from monitoring more than one RPA at a time or performing VO duties while operating a moving vehicle, vessel, or aircraft.' },
  { domain: 'Air Law', tag: 'Air Law • Max Altitude (CAR 901.25)', question: 'Without an SFOC-RPAS and away from any buildings or structures, what is the maximum altitude a small drone may be flown under CAR 901.25?', options: ['300 ft (91 m) AGL', '400 ft (122 m) AGL', '500 ft (152 m) AGL', '1,000 ft (305 m) AGL'], correctIndex: 1, explanation: 'Under CAR 901.25(1), maximum altitude is 400 ft (122 m) AGL, or 100 ft (30 m) above a structure when within 200 ft (61 m) horizontally of it.' },
  { domain: 'Air Law', tag: 'Air Law • Aerodromes (CAR 901.47)', question: 'Under CAR 901.47, how far must Basic operations stay from a certified airport centre, and what is required within 5.6 km (3 NM) of a military aerodrome?', options: ['1.9 km from airport; no extra permission for military', '5.6 km (3 NM) from airport; DND permission required for military aerodrome', '9.3 km from airport; NAV CANADA phone call only', '3.7 km from airport; Basic certificate is sufficient'], correctIndex: 1, explanation: 'Basic ops must remain > 5.6 km (3 NM) from a certified airport and > 1.9 km (1 NM) from a heliport. Within 5.6 km of a military aerodrome requires DND permission.' },
  { domain: 'Air Law', tag: 'Air Law • Medium RPAS', question: 'You are flying a 32 kg medium drone in VLOS with no near-people or over-people declaration. How far must you stay horizontally from uninvolved people?', options: ['More than 30 m (100 ft)', 'More than 61 m (200 ft)', 'More than 152.4 m (500 ft)', 'More than 300 m (1,000 ft)'], correctIndex: 2, explanation: 'Medium drones (>25 kg to 150 kg) in VLOS without near/over-people declarations must stay > 152.4 m (500 ft) horizontally from uninvolved people.' },
  { domain: 'Air Law', tag: 'Air Law • Recency (CAR 901.65)', question: 'How often must an Advanced Operations pilot complete a recency activity (flight review, exam, or recurrent training) to keep flying legally?', options: ['Every 12 months', 'Every 24 months', 'Every 36 months', 'Never — valid for life without recency'], correctIndex: 1, explanation: 'Under CAR 901.65, RPAS pilots must complete a qualifying recency activity within the 24 months preceding any flight.' },
  { domain: 'Air Law', tag: 'Air Law • Microdrones (<250 g)', question: 'When operating a 249 g microdrone in Canada, which operation still legally requires a Special Flight Operations Certificate (SFOC-RPAS)?', options: ['Flying in uncontrolled airspace over an empty field', 'Flying at an advertised public event', 'Flying without a Basic or Advanced pilot certificate', 'Flying at 150 ft AGL in clear weather'], correctIndex: 1, explanation: 'While microdrones (< 250 g) do not require registration or a certificate, flying any drone—including a microdrone—at an advertised event requires an SFOC-RPAS.' },
  { domain: 'Air Law', tag: 'Air Law • Minimum Age', question: 'What is the minimum age to hold a Transport Canada Pilot Certificate — Advanced Operations?', options: ['14 years old', '16 years old', '18 years old', '21 years old'], correctIndex: 1, explanation: 'Basic Operations requires age 14+, Advanced Operations requires age 16+, and Level 1 Complex requires age 18+.' },
  { domain: 'Air Law', tag: 'Air Law • Alcohol & Fitness (CAR 901.19)', question: 'Under CAR 901.19, what is the minimum waiting period between consuming alcohol and acting as an RPAS pilot or visual observer?', options: ['4 hours', '8 hours', '12 hours', '24 hours'], correctIndex: 2, explanation: 'CAR 901.19(2) prohibits acting as an RPAS pilot or VO within 12 hours of consuming alcohol, while under the influence of alcohol, or while using any drug that impairs faculties to the extent that safety is endangered.' },
  { domain: 'Air Law', tag: 'Air Law • Class F Airspace', question: 'What does "CYR" indicate on a Canadian VFR Navigation Chart?', options: ['Class C Control Zone', 'Class F Special Use Restricted Airspace (entry prohibited without permission)', 'Class F Advisory Airspace for flight training', 'Civilian Youth Recreational Zone'], correctIndex: 1, explanation: 'CYR stands for Restricted airspace (Class F) — no aircraft, including microdrones, may enter without permission from the user agency.' },
  { domain: 'Air Law', tag: 'Air Law • Class F Advisory', question: 'What does "CYA" indicate on a Canadian VNC chart?', options: ['Class F Advisory Airspace (e.g., soaring, parachuting, or flight training)', 'Controlled Yield Airspace', 'Canadian Yachting Area', 'Class A High-Level Airspace'], correctIndex: 0, explanation: 'CYA denotes Class F Advisory airspace where special non-hazardous or high-density aviation activity (like aerobatics or flight training) occurs.' },
  { domain: 'Air Law', tag: 'Air Law • Operating Weight', question: 'How do the CARs define the "operating weight" of a remotely piloted aircraft?', options: ['Dry airframe weight excluding batteries', 'Weight of the aircraft at any point during flight, including batteries, payload, and attached equipment', 'Combined weight of the drone and the handheld controller', 'Weight listed on the retail box only'], correctIndex: 1, explanation: 'Operating weight includes the drone, batteries, SD card, props, guards, strobes, and any payload—not the ground controller.' },
  { domain: 'Air Law', tag: 'Air Law • National Parks', question: 'Can an Advanced Operations pilot take off or land a recreational or commercial drone inside a Parks Canada National Park without a Restricted Activity Permit?', options: ['Yes, if flying a microdrone under 250 g', 'Yes, with NAV CANADA authorization alone', 'No — taking off or landing inside a National Park is prohibited without a permit from the Park Superintendent', 'Yes, if staying below 200 ft AGL'], correctIndex: 2, explanation: 'Under National Parks of Canada Aircraft Access Regulations, taking off or landing any drone (including microdrones) inside a National Park requires Superintendent authorization.' },

  // METEOROLOGY (10)
  { domain: 'Meteorology', tag: 'Meteorology • Density Altitude', question: 'Which three atmospheric variables determine Density Altitude and directly affect rotor thrust and battery performance?', options: ['Wind speed, cloud coverage, and dew point', 'Temperature, barometric pressure, and humidity', 'Visibility, precipitation, and magnetic variation', 'Wind shear, ceiling height, and latitude'], correctIndex: 1, explanation: 'Hot, high-elevation, and humid conditions create high density altitude (thin air), reducing rotor lift and climb performance.' },
  { domain: 'Meteorology', tag: 'Meteorology • METAR Decoding', question: 'A METAR for your departure airport includes the weather code "TSRA". What does this indicate?', options: ['Light drizzle and mist', 'Thunderstorm with rain', 'Towering cumulus with freezing fog', 'Blowing snow and reduced visibility'], correctIndex: 1, explanation: 'In METAR/TAF notation, TS = Thunderstorm and RA = Rain.' },
  { domain: 'Meteorology', tag: 'Meteorology • TAF Coverage', question: 'A Terminal Aerodrome Forecast (TAF) provides forecast wind, visibility, and weather within what radius of the aerodrome?', options: ['1 nautical mile', '3 nautical miles', '5 nautical miles', '25 nautical miles'], correctIndex: 2, explanation: 'A TAF forecasts weather expected within 5 nautical miles (NM) of the centre of the aerodrome.' },
  { domain: 'Meteorology', tag: 'Meteorology • Airframe Icing', question: 'Which type of icing forms when large supercooled water droplets strike propellers and spread before freezing into a hard, transparent sheet?', options: ['Rime ice', 'Hoar frost', 'Clear (glaze) ice', 'Sublimation frost'], correctIndex: 2, explanation: 'Large supercooled droplets spread and form heavy clear ice; small droplets freeze instantly into opaque, brittle rime ice.' },
  { domain: 'Meteorology', tag: 'Meteorology • Wind Shear', question: 'How is wind shear defined in aviation meteorology?', options: ['A gradual decrease in temperature with altitude', 'A rapid change in wind speed and/or direction over a short vertical or horizontal distance', 'Steady laminar airflow over flat water', 'Jet stream turbulence above 25,000 ft ASL only'], correctIndex: 1, explanation: 'Wind shear is a sudden change in wind speed and/or direction over a short distance, often around buildings, terrain, or inversions.' },
  { domain: 'Meteorology', tag: 'Meteorology • Pressure Systems', question: 'In the Northern Hemisphere, a low-pressure system is generally associated with:', options: ['Descending air, clear skies, and calm winds', 'Rising air, cloud formation, precipitation, and unstable weather', 'Clockwise surface wind flow and zero visibility', 'Uniformly stable air with no convective clouds'], correctIndex: 1, explanation: 'Low-pressure systems draw air inward and upward (counter-clockwise in the Northern Hemisphere), producing clouds, precipitation, and turbulence.' },
  { domain: 'Meteorology', tag: 'Meteorology • Cloud Ceiling', question: 'In a METAR, which cloud layer defines an official "ceiling"?', options: ['The lowest FEW layer', 'The lowest SCT (scattered) layer', 'The lowest BKN (broken), OVC (overcast), or VV (vertical visibility) layer', 'Any cirrus cloud above 20,000 ft'], correctIndex: 2, explanation: 'An official ceiling is the height AGL of the lowest Broken (BKN), Overcast (OVC), or obscured Vertical Visibility (VV) layer.' },
  { domain: 'Meteorology', tag: 'Meteorology • Dewpoint Spread', question: 'A METAR reports temperature/dewpoint as "08/07". What weather hazard is most likely to form?', options: ['Severe dry microbursts', 'Fog, mist, or low stratus clouds reducing visibility', 'Extreme high density altitude', 'Clear air turbulence'], correctIndex: 1, explanation: 'When temperature and dewpoint are within 2–3 °C of each other, the air is nearly saturated—creating high risk of fog, mist, or rapid low cloud formation.' },
  { domain: 'Meteorology', tag: 'Meteorology • METAR Wind Units', question: 'A Canadian METAR reports wind as "27015G25KT". Roughly what is the gust speed in km/h?', options: ['25 km/h', '35 km/h', '46 km/h', '65 km/h'], correctIndex: 2, explanation: '1 knot = 1.852 km/h. 25 kt × 1.852 ≈ 46.3 km/h—exceeding the rated limit of most consumer drones.' },
  { domain: 'Meteorology', tag: 'Meteorology • Mechanical Turbulence', question: 'Flying on the downwind (lee) side of tall downtown buildings in strong winds exposes your RPAS primarily to:', options: ['Smooth laminar updrafts', 'Mechanical turbulence and unpredictable eddies/rotors', 'Reduced air pressure only', 'Radiation fog'], correctIndex: 1, explanation: 'Wind flowing around and over buildings creates swirling mechanical turbulence and sudden downdrafts on the lee side.' },

  // NAVIGATION (8)
  { domain: 'Navigation', tag: 'Navigation • VNC MEF', question: 'What does the Maximum Elevation Figure (MEF) printed inside a quadrant on a VFR Navigation Chart (VNC) represent?', options: ['Highest floor of Class B airspace', 'Maximum legal RPAS altitude in feet AGL', 'Highest known terrain or obstruction in that quadrant in feet ASL (with a safety buffer)', 'Minimum cloud ceiling for VFR flight'], correctIndex: 2, explanation: 'MEF shows the highest terrain or obstacle in that quadrant in feet Above Sea Level (ASL) plus a safety margin.' },
  { domain: 'Navigation', tag: 'Navigation • Aviation Time', question: 'Which time standard is used on Canadian METARs, TAFs, NOTAMs, and NAV CANADA authorizations?', options: ['Local Standard Time (LST)', 'Pacific Daylight Time (PDT)', 'Coordinated Universal Time (UTC / Zulu)', 'Eastern Standard Time (EST)'], correctIndex: 2, explanation: 'Aviation weather, NOTAMs, and NAV CANADA authorizations all use UTC (Zulu / "Z").' },
  { domain: 'Navigation', tag: 'Navigation • Runway Numbering', question: 'An airport runway is numbered "09". What is its approximate magnetic heading?', options: ['009°', '090°', '180°', '270°'], correctIndex: 1, explanation: 'Runway numbers represent magnetic heading rounded to the nearest 10 degrees with the trailing zero removed (09 = 090° magnetic).' },
  { domain: 'Navigation', tag: 'Navigation • Publications (CFS)', question: 'Where do you look up runway layouts, operating hours, frequencies, and operator phone numbers for Canadian aerodromes?', options: ['Drone Management Portal', 'Canada Flight Supplement (CFS)', 'Aircraft Flight Manual (AFM)', 'CADORS database'], correctIndex: 1, explanation: 'The Canada Flight Supplement (CFS) lists official aerodrome sketches, frequencies, hours, and contact numbers.' },
  { domain: 'Navigation', tag: 'Navigation • VTA vs VNC', question: 'Which chart provides larger-scale (1:250,000), more detailed airspace depictions around major Canadian cities like Vancouver or Toronto?', options: ['VFR Navigation Chart (VNC)', 'VFR Terminal Area Chart (VTA)', 'Low Altitude Enroute Chart (LO)', 'World Aeronautical Chart (WAC)'], correctIndex: 1, explanation: 'VTA charts are 1:250,000 scale (twice the detail of 1:500,000 VNCs) for complex terminal airspace around major cities.' },
  { domain: 'Navigation', tag: 'Navigation • Magnetic Variation', question: 'If True North is 000° and local magnetic variation is 16° East (like Vancouver, BC), what is the Magnetic heading? ("East is least, West is best")', options: ['016° Magnetic', '344° Magnetic', '180° Magnetic', '000° Magnetic'], correctIndex: 1, explanation: 'East is least: subtract East variation from True (360° − 16° = 344° Magnetic).' },
  { domain: 'Navigation', tag: 'Navigation • AGL vs ASL', question: 'Your launch site sits at 1,200 ft ASL and you hover your drone at 300 ft AGL. What is your drone’s altitude in ASL?', options: ['300 ft ASL', '900 ft ASL', '1,200 ft ASL', '1,500 ft ASL'], correctIndex: 3, explanation: 'ASL = Ground Elevation (1,200 ft) + Height Above Ground (300 ft) = 1,500 ft ASL.' },
  { domain: 'Navigation', tag: 'Navigation • NOTAMs', question: 'Why must an RPAS pilot check active NOTAMs before every flight?', options: ['To check battery charging rates', 'To identify temporary airspace closures, forest fire TFRs, crane obstacles, or aerodrome changes', 'To register a new drone', 'To calculate magnetic variation'], correctIndex: 1, explanation: 'NOTAMs (Notices to Airmen/Air Missions) publish time-critical temporary hazards, airspace restrictions, and facility changes not yet on charts.' },

  // FLIGHT OPS & RADIOTELEPHONY (8)
  { domain: 'Flight Ops', tag: 'Flight Ops • Non-Towered Circuit', question: 'Unless otherwise published in the CFS, what is the standard traffic pattern flown by manned aircraft at a non-towered Canadian aerodrome?', options: ['Right-hand circuit', 'Left-hand circuit', 'Straight-in approach from 10 NM only', 'Figure-eight holding pattern'], correctIndex: 1, explanation: 'Manned aircraft fly a standard left-hand circuit unless right-hand circuits are specified in the CFS.' },
  { domain: 'Flight Ops', tag: 'Flight Ops • Flyaway Notification', question: 'Your RPAS experiences a flyaway and is heading toward Class C controlled airspace. What is your immediate regulatory obligation?', options: ['Wait until the battery dies before reporting', 'Notify the appropriate Air Traffic Control (ATC) unit immediately', 'Turn off the remote controller to force a crash', 'Only report if the drone exceeds 400 ft AGL'], correctIndex: 1, explanation: 'CARs Part IX requires immediate notification to ATC whenever a flyaway enters or is likely to enter controlled or Class F restricted airspace.' },
  { domain: 'Flight Ops', tag: 'Flight Ops • Emergency Perimeters', question: 'Under CAR 900.08, when may you fly an RPAS inside the security perimeter of a police or fire emergency operation?', options: ['Whenever you hold an Advanced certificate', 'Only if you are flying a microdrone under 250 g', 'Never, unless you are operating on behalf of the emergency response authority with authorization', 'Whenever you stay above 200 ft AGL'], correctIndex: 2, explanation: 'CAR 900.08 prohibits flying over or within an emergency security perimeter unless authorized as part of the response.' },
  { domain: 'Flight Ops', tag: 'Flight Ops • TSB Reporting', question: 'When must an RPAS pilot report an occurrence to the Transportation Safety Board (TSB) of Canada?', options: ['Only if the drone weighs over 25 kg', 'Whenever an incident causes a serious injury/fatality or a collision with a manned aircraft', 'For every hard landing that breaks a propeller', 'Only during commercial operations'], correctIndex: 1, explanation: 'Serious injuries, fatalities, or collisions involving manned aircraft are mandatory TSB reportable occurrences.' },
  { domain: 'Flight Ops', tag: 'Radiotelephony • ROC-A', question: 'Before transmitting on an aviation VHF radio frequency (such as an ATF or MF) in Canada, what qualification is required?', options: ['A Basic RPAS certificate alone', 'A Restricted Operator Certificate with Aeronautical Qualification (ROC-A)', 'A HAM radio licence only', 'No certificate is needed for drones'], correctIndex: 1, explanation: 'Transmitting on aeronautical VHF frequencies in Canada requires an ISED Restricted Operator Certificate with Aeronautical Qualification (ROC-A).' },
  { domain: 'Flight Ops', tag: 'Radiotelephony • Phonetic Alphabet', question: 'In the ICAO phonetic alphabet, how is the Canadian registration prefix "C-FGH" pronounced over aviation radio?', options: ['Charlie – Foxtrot – Golf – Hotel', 'Canada – Frank – George – Henry', 'Charlie – Fox – Gulf – Hotel', 'Cobra – Foxtrot – Golf – House'], correctIndex: 0, explanation: 'Standard ICAO phonetics: C = Charlie, F = Foxtrot, G = Golf, H = Hotel.' },
  { domain: 'Flight Ops', tag: 'Radiotelephony • Urgency Calls', question: 'What is the international aviation radiotelephony call for an URGENCY condition (serious safety concern, not immediate distress)?', options: ['MAYDAY, MAYDAY, MAYDAY', 'PAN-PAN, PAN-PAN, PAN-PAN', 'SECURITE, SECURITE, SECURITE', 'ROGER, WILCO'], correctIndex: 1, explanation: 'MAYDAY is for immediate life-threatening distress; PAN-PAN is for urgent safety situations.' },
  { domain: 'Flight Ops', tag: 'Flight Ops • Night Operations', question: 'To operate a small RPAS at night under CARs Part IX, what equipment is mandatory on the aircraft?', options: ['A thermal camera', 'Position/anti-collision lights visible from a distance sufficient to maintain VLOS and allow other aircraft to see it', 'A Mode C transponder', 'An audible siren'], correctIndex: 1, explanation: 'CAR 901.39 requires night-capable lights that allow the pilot to maintain VLOS and detect aircraft orientation.' },

  // SYSTEMS, HUMAN FACTORS & THEORY (8)
  { domain: 'Systems & Theory', tag: 'RPAS Systems • Cold LiPo Batteries', question: 'How do freezing ambient temperatures affect Lithium-Polymer (LiPo) RPAS flight batteries?', options: ['Internal resistance decreases, extending flight time', 'Chemical reaction slows, increasing internal resistance and causing rapid voltage sag under load', 'Cold air doubles safe discharge current', 'Capacity is unaffected with carbon-fibre props'], correctIndex: 1, explanation: 'Cold slows LiPo chemistry, raising internal resistance and risking sudden voltage drop under throttle—always pre-warm batteries.' },
  { domain: 'Systems & Theory', tag: 'Human Factors • IMSAFE', question: 'In the aviation IMSAFE pre-flight self-assessment checklist, what does the "E" stand for?', options: ['Equipment', 'Emotion / Eating', 'Elevation', 'Endurance'], correctIndex: 1, explanation: 'IMSAFE stands for Illness, Medication, Stress, Alcohol, Fatigue, and Emotion / Eating.' },
  { domain: 'Systems & Theory', tag: 'Theory of Flight • Load Factor', question: 'During a steep, level banked turn at 60° bank angle, what happens to load factor (G-load) and stall speed?', options: ['Load factor stays 1.0 G and stall speed drops', 'Load factor doubles to 2.0 G, increasing power demand and stall speed', 'Load factor drops to 0.5 G', 'Load factor only changes during vertical climbs'], correctIndex: 1, explanation: 'At a 60° level bank, load factor is 2.0 G—requiring twice the lift and increasing stall speed and motor draw.' },
  { domain: 'Systems & Theory', tag: 'RPAS Systems • Compass Interference', question: 'Taking off from a reinforced concrete rooftop or steel bridge deck primarily threatens which RPAS sensor?', options: ['Barometric altimeter', 'Magnetometer (compass), risking erratic yaw or toilet-bowling', 'Optical flow camera', 'Battery thermistor'], correctIndex: 1, explanation: 'Ferrous rebar and steel distort local magnetic fields, causing compass errors and unstable flight.' },
  { domain: 'Systems & Theory', tag: 'RPAS Systems • GNSS Dilution', question: 'What does a high HDOP (Horizontal Dilution of Precision) or low satellite count indicate during pre-flight?', options: ['Stronger GPS accuracy', 'Poor satellite geometry and degraded horizontal position accuracy', 'Higher wind resistance', 'A fully charged flight battery'], correctIndex: 1, explanation: 'Lower HDOP means better satellite geometry; high HDOP means degraded GPS positioning accuracy.' },
  { domain: 'Systems & Theory', tag: 'RPAS Systems • C2 Link Frequency', question: 'Compared to 5.8 GHz, how does a 2.4 GHz command-and-control (C2) radio link generally behave?', options: ['Shorter range and worse obstacle penetration', 'Longer range and better obstacle penetration, though more prone to Wi-Fi congestion in urban areas', 'Works only underground', 'Requires no line-of-sight at all'], correctIndex: 1, explanation: 'Lower frequencies (2.4 GHz) travel farther and penetrate light foliage better than 5.8 GHz, but share spectrum with urban Wi-Fi.' },
  { domain: 'Systems & Theory', tag: 'Human Factors • Tunnel Vision', question: 'Fixating on the controller camera feed while losing awareness of approaching manned aircraft or bystanders is an example of:', options: ['Positive transfer', 'Loss of situational awareness / cognitive tunnelling', 'Effective crew resource management', 'Spatial orientation'], correctIndex: 1, explanation: 'Screen fixation degrades situational awareness—pilots must keep primary focus on the aircraft and surrounding airspace in VLOS.' },
  { domain: 'Systems & Theory', tag: 'Theory of Flight • Multi-Rotor Yaw', question: 'How does a standard quadcopter generate yaw (rotation around its vertical axis)?', options: ['By tilting the camera gimbal left or right', 'By varying the speed (torque) between clockwise and counter-clockwise spinning motor pairs', 'By reversing all four propellers simultaneously', 'By shifting the battery pack'], correctIndex: 1, explanation: 'Quadcopters yaw by increasing torque on one diagonal pair (e.g., CW motors) while decreasing torque on the opposite (CCW) pair.' },

  // LEVEL 1 COMPLEX / LOWER-RISK BVLOS (10)
  { domain: 'Level 1 Complex', tag: 'Level 1 Complex • Minimum Age & Cert', question: 'What is the minimum age to hold a Transport Canada Pilot Certificate — Level 1 Complex Operations?', options: ['14 years old', '16 years old', '18 years old', '21 years old'], correctIndex: 2, explanation: 'Level 1 Complex Operations requires a minimum age of 18 (compared to 14 for Basic and 16 for Advanced).' },
  { domain: 'Level 1 Complex', tag: 'Level 1 Complex • RPOC Requirement', question: 'In addition to a Level 1 Complex Pilot Certificate, what organizational certificate is required to conduct Lower-Risk BVLOS operations without an SFOC?', options: ['A Basic Flight Reviewer Rating', 'An RPAS Operator Certificate (RPOC)', 'A Commercial Pilot Licence (CPL)', 'No operator certificate is needed for drones under 25 kg'], correctIndex: 1, explanation: 'Under CARs Part IX Level 1 Complex rules, the organization/operator must hold a valid RPAS Operator Certificate (RPOC) with documented SOPs and safety management processes.' },
  { domain: 'Level 1 Complex', tag: 'Level 1 Complex • Airspace & Ceiling', question: 'Where may Lower-Risk BVLOS operations under Level 1 Complex privileges be conducted without an SFOC?', options: ['Inside Class C controlled airspace up to 1,000 ft AGL', 'In uncontrolled (Class G) airspace, at or below 400 ft (122 m) AGL, away from aerodromes and populated areas', 'Anywhere in Canada if the drone has a 922.04 declaration', 'Directly over downtown cores if flying below 200 ft AGL'], correctIndex: 1, explanation: 'Lower-Risk BVLOS under Level 1 Complex is limited to uncontrolled (Class G) airspace, ≤ 400 ft AGL, in sparsely populated areas away from aerodromes.' },
  { domain: 'Level 1 Complex', tag: 'Level 1 Complex • Ground Risk Separation', question: 'Under Transport Canada Lower-Risk BVLOS (Level 1 Complex) rules, how far must operations generally remain from populated areas?', options: ['At least 30 m (100 ft)', 'At least 152.4 m (500 ft)', 'At least 1 km from populated areas (or within sparsely populated areas as defined in CARs Part IX)', 'No distance limit if flying under 25 kg'], correctIndex: 2, explanation: 'Lower-Risk BVLOS keeps ground risk low by operating in sparsely populated areas at least 1 km away from populated areas (with specific rules for sparsely populated / remote sites).' },
  { domain: 'Level 1 Complex', tag: 'Level 1 Complex • Pre-Validated Declaration', question: 'What type of Transport Canada RPAS safety assurance declaration is required for an aircraft conducting Level 1 Complex BVLOS operations?', options: ['No declaration is required', 'A manufacturer Pre-Validated Declaration (PVD) accepted by Transport Canada (e.g., Standard 922.07 reliability & 922.08 containment)', 'Only a 922.04 controlled-airspace self-declaration', 'A visual inspection note in the pilot logbook'], correctIndex: 1, explanation: 'Higher-risk operations such as Lower-Risk BVLOS and medium RPAS near/over people require a Pre-Validated Declaration (PVD) reviewed by Transport Canada against Standard 922 (including 922.07 Safety & Reliability and 922.08 Containment).' },
  { domain: 'Level 1 Complex', tag: 'Level 1 Complex • Detect and Avoid (DAA)', question: 'During a BVLOS flight where the pilot cannot visually see the aircraft or surrounding airspace, how is collision risk with manned aircraft mitigated?', options: ['By flying at maximum throttle to minimize flight time', 'Through an approved Detect-and-Avoid (DAA) system or strategic/tactical airspace deconfliction procedures defined in the RPOC', 'By turning off navigation lights to save battery', 'By relying solely on the forward FPV camera'], correctIndex: 1, explanation: 'BVLOS operations require verified Detect-and-Avoid (DAA) capabilities and/or defined airspace deconfliction procedures under the operator’s RPOC.' },
  { domain: 'Level 1 Complex', tag: 'Level 1 Complex • Weight Limit', question: 'What is the maximum operating weight of an RPAS covered under the CARs Part IX Medium / Level 1 Complex framework without requiring an SFOC?', options: ['25 kg', '55 kg', '150 kg', '250 kg'], correctIndex: 2, explanation: 'CARs Part IX covers Small (250 g–25 kg) and Medium (> 25 kg up to 150 kg) RPAS; aircraft over 150 kg require an SFOC-RPAS.' },
  { domain: 'Level 1 Complex', tag: 'Level 1 Complex • Ground School', question: 'Before taking the Transport Canada Level 1 Complex written exam, what training prerequisite applies?', options: ['None — self-study only', 'Completion of at least 20 hours of RPAS ground school from a recognized training provider', '100 hours of manned Cessna 172 flight time', 'Holding an Airline Transport Pilot Licence'], correctIndex: 1, explanation: 'Level 1 Complex candidates must complete a minimum of 20 hours of RPAS ground school before writing the Level 1 Complex exam and completing a flight review.' },
  { domain: 'Level 1 Complex', tag: 'Level 1 Complex • Aerodrome Separation', question: 'During a Lower-Risk BVLOS flight under Level 1 Complex rules (without an SFOC), what minimum distance must be maintained from certified airports and heliports?', options: ['1.9 km from airports and 0.5 km from heliports', 'At least 5.6 km (3 NM) from certified airports and 1.9 km (1 NM) from certified heliports', '30 m from any runway threshold', 'No separation is required if below 400 ft AGL'], correctIndex: 1, explanation: 'Lower-Risk BVLOS must remain outside 5.6 km (3 NM) of certified airports and 1.9 km (1 NM) of certified heliports to stay clear of manned traffic patterns.' },
  { domain: 'Level 1 Complex', tag: 'Level 1 Complex • C2 Link & Lost-Link Planning', question: 'Why is pre-flight C2 (Command and Control) link budget and lost-link contingency planning critical in BVLOS operations?', options: ['Because BVLOS drones cannot use GPS', 'Because terrain, range, and RF interference can sever the C2 link out of sight, requiring predictable autonomous failsafe behaviour and pre-planned contingency landing zones', 'Because Transport Canada bans Return-to-Home in BVLOS', 'Only to improve video recording quality'], correctIndex: 1, explanation: 'Out of visual line-of-sight, reliable C2 coverage analysis and deterministic lost-link/flight-termination contingencies are essential to prevent flyaways and airspace incursions.' },

  // --- EXPANDED BANK (+40 QUESTIONS -> 100 TOTAL) ---
  // AIR LAW (+10)
  { domain: 'Air Law', tag: 'Air Law • Registration Marking (CAR 901.03)', question: 'Before operating a registered small RPAS (250 g–25 kg), where must the Transport Canada registration number be placed?', options: ['Inside the battery compartment only', 'Visibly marked on the exterior of the aircraft', 'Printed only on the controller case', 'Only kept inside the logbook'], correctIndex: 1, explanation: 'CAR 901.03 requires the TC registration number to be clearly visible on the outside of the remotely piloted aircraft before flight.' },
  { domain: 'Air Law', tag: 'Air Law • Forest Fires (CAR 901.21)', question: 'Under CAR 901.21, when may you fly an RPAS over or within a forest fire area without authorization?', options: ['Whenever staying below 200 ft AGL', 'With a microdrone under 250 g', 'Never — airspace around forest fires is restricted to protect aerial firefighting aircraft', 'Only at night with strobe lights'], correctIndex: 2, explanation: 'Flying near active forest fires endangers low-level water bombers and helicopters; CAR 901.21 strictly prohibits unauthorized entry.' },
  { domain: 'Air Law', tag: 'Air Law • Manuals On Site (CAR 901.30)', question: 'Under CAR 901.30, what must be immediately available to crew members at the flight site?', options: ['The drone purchase receipt', 'The manufacturer’s operating manual and applicable instructions', 'Previous owners’ tax records', 'A printed copy of the entire Criminal Code'], correctIndex: 1, explanation: 'CAR 901.30 mandates that manufacturer operating manuals and limitations remain immediately accessible to crew during operations.' },
  { domain: 'Air Law', tag: 'Air Law • Dropping Payloads (CAR 901.31)', question: 'Under CAR 901.31, you may not create a hazard by dropping anything from an RPAS during flight unless:', options: ['You are over a public park', 'The item weighs less than 500 g', 'It does not create a hazard to persons or property on the surface', 'It is dropped from above 300 ft AGL'], correctIndex: 2, explanation: 'CAR 901.31 prohibits creating a hazard to people or property by dropping objects from an RPAS.' },
  { domain: 'Air Law', tag: 'Air Law • Moving Vehicles (CAR 901.36)', question: 'Can a Basic or Advanced pilot operate an RPAS from a moving vehicle, boat, or aircraft without an SFOC?', options: ['Yes, up to 50 km/h', 'No — operating from a moving vehicle is prohibited under standard Part IX rules unless holding an SFOC or operating over water/sparsely populated areas within exception criteria', 'Yes, whenever using Follow-Me mode', 'Yes, inside Class C airspace'], correctIndex: 1, explanation: 'CAR 901.36 restricts operating an RPAS from a moving vehicle/vessel/aircraft to protect safety and VLOS control.' },
  { domain: 'Air Law', tag: 'Air Law • Multiple Drones (CAR 901.40)', question: 'How many RPAS may one pilot operate simultaneously without an SFOC-RPAS?', options: ['Up to 3 drones', 'Only 1 RPAS at a time', 'Up to 5 microdrones', 'Unlimited if automated by waypoints'], correctIndex: 1, explanation: 'CAR 901.40 limits a pilot to operating one RPAS at a time unless explicitly authorized by an SFOC-RPAS.' },
  { domain: 'Air Law', tag: 'Air Law • Records Retention (CAR 901.48)', question: 'Under CAR 901.48, how long must an RPAS owner keep flight records and maintenance records respectively?', options: ['6 months flight / 12 months maintenance', '12 months flight / 24 months maintenance', '24 months flight / 5 years maintenance', '30 days flight / 6 months maintenance'], correctIndex: 1, explanation: 'CAR 901.48 mandates 12-month retention for flight logs (including PIC/VO names and flight time) and 24 months for maintenance/modification records.' },
  { domain: 'Air Law', tag: 'Air Law • Incident Stop-Work (CAR 901.49)', question: 'Your drone unexpectedly strikes a tree branch, breaks a propeller, and drops to the ground inside a park near people. Under CAR 901.49, what must happen before resuming operations?', options: ['Swap props and launch immediately', 'Cease operations until a cause analysis and corrective action record are completed (kept ≥ 12 months)', 'Post a note on social media', 'Nothing, since nobody was injured'], correctIndex: 1, explanation: 'Unanticipated damage affecting performance or boundary breaches trigger mandatory CAR 901.49 stop-work, cause analysis, and corrective action records.' },
  { domain: 'Air Law', tag: 'Air Law • Established Procedure (CAR 901.73)', question: 'When an Advanced pilot flies within 5.6 km of a certified airport or 1.9 km of a heliport outside controlled airspace, what must they follow?', options: ['Only their own personal preference', 'NAV CANADA / aerodrome operator established procedures published in the CFS or NRC Drone Tool', 'Highway traffic laws', 'Standard 922.06 automatically'], correctIndex: 1, explanation: 'CAR 901.73 requires Advanced pilots operating near aerodromes to follow published established procedures.' },
  { domain: 'Air Law', tag: 'Air Law • Foreign Pilots (CAR 903.01)', question: 'When does a foreign citizen (non-Canadian resident) flying a 500 g drone in Canada require an SFOC-RPAS?', options: ['Never — foreign licences automatically transfer', 'Always — foreign pilots operating ≥ 250 g RPAS in Canada require an SFOC-RPAS', 'Only when flying at night', 'Only inside Class C airspace'], correctIndex: 1, explanation: 'Under CAR 903.01(e), non-Canadians without Canadian certification operating a small/medium RPAS require an SFOC-RPAS.' },

  // METEOROLOGY (+8)
  { domain: 'Meteorology', tag: 'Meteorology • Rime Ice', question: 'What atmospheric condition typically creates milky, rough, brittle rime ice on propellers?', options: ['Warm dry thermals', 'Small supercooled cloud/fog droplets freezing instantaneously on impact', 'Heavy summer rainfall', 'Strong tailwinds above 400 ft'], correctIndex: 1, explanation: 'Small supercooled droplets freeze instantly upon striking leading edges, trapping air to form opaque rime ice.' },
  { domain: 'Meteorology', tag: 'Meteorology • Radiation Fog', question: 'When is radiation fog most likely to form over a flat Canadian flying field?', options: ['Clear, calm nights when the ground cools rapidly below the dewpoint', 'Windy, overcast afternoons', 'During severe thunderstorm squall lines', 'Mid-day over hot asphalt'], correctIndex: 0, explanation: 'Clear skies and light winds overnight let the surface radiate heat rapidly, cooling adjacent air to saturation.' },
  { domain: 'Meteorology', tag: 'Meteorology • Advection Fog', question: 'How does advection fog form along coastlines like Vancouver or Halifax?', options: ['Dry cold air sinking from space', 'Warm, moist air moving horizontally over a cooler water or land surface', 'Sudden drop in wind speed during afternoon sun', 'High-altitude jet stream shear'], correctIndex: 1, explanation: 'Warm humid air cooled from below as it moves over a cold surface produces persistent advection fog.' },
  { domain: 'Meteorology', tag: 'Meteorology • Mountain Winds', question: 'During late afternoon/evening as mountain slopes cool rapidly, cooler denser air flows DOWN the valley. What is this wind called?', options: ['Anabatic wind', 'Katabatic (drainage) wind', 'Sea breeze', 'Geostrophic wind'], correctIndex: 1, explanation: 'Anabatic winds climb heated slopes by day; katabatic winds drain downhill at night.' },
  { domain: 'Meteorology', tag: 'Meteorology • Altimeter High-to-Low', question: 'If barometric pressure drops from 30.20 inHg to 29.70 inHg without updating your altimeter reference, what happens to your indicated altitude?', options: ['It reads lower than true altitude', 'It reads higher than true altitude ("High to Low, look out below")', 'It stays unchanged automatically', 'GPS altitude reverses sign'], correctIndex: 1, explanation: 'Lower pressure mimics higher altitude: without recalibrating, the altimeter over-reads your true height above terrain.' },
  { domain: 'Meteorology', tag: 'Meteorology • METAR VV Code', question: 'What does "VV003" mean on a Canadian METAR?', options: ['Vertical visibility of 300 ft AGL (obscured ceiling)', 'Wind variable at 3 knots', 'Visibility 3 statute miles', 'Volcanic ash at 3,000 ft'], correctIndex: 0, explanation: 'VV003 indicates an indefinite ceiling obscured by fog/snow with vertical visibility of only 300 ft AGL.' },
  { domain: 'Meteorology', tag: 'Meteorology • Microbursts', question: 'Why are microbursts near thunderstorms extremely dangerous to drones?', options: ['They only affect fixed-wing jets above 30,000 ft', 'They produce sudden, violent downward gusts and rapid 180° horizontal wind shear near the surface', 'They cause excessive battery charging', 'They eliminate GPS signal permanently'], correctIndex: 1, explanation: 'A microburst hits the ground and spreads violently outward, easily overwhelming RPAS climb power and attitude authority.' },
  { domain: 'Meteorology', tag: 'Meteorology • Wind Units (m/s)', question: 'A weather app reports surface wind of 10 m/s. Approximately what is that in km/h?', options: ['10 km/h', '18.5 km/h', '36 km/h', '55 km/h'], correctIndex: 2, explanation: '1 m/s = 3.6 km/h. 10 m/s = 36 km/h — approaching the max rated wind of most consumer drones.' },

  // NAVIGATION (+6)
  { domain: 'Navigation', tag: 'Navigation • Class E Transition', question: 'Unless charted otherwise, what is the standard base of a Class E Transition Area in Canada?', options: ['Surface (SFC)', '700 ft AGL', '2,200 ft AGL', '12,500 ft ASL'], correctIndex: 1, explanation: 'Class E Transition Areas normally begin at 700 ft AGL (shown with magenta shading on VNCs) to protect IFR approaches.' },
  { domain: 'Navigation', tag: 'Navigation • NOTAM Time', question: 'A NOTAM lists effective period "2606151400 – 2606151800". What date and time format is this?', options: ['MM-DD-YYYY Local Time', 'YYMMDDHHMM in UTC (Zulu)', 'DDMMYYHHMM in EST', 'Julian Day in PDT'], correctIndex: 1, explanation: 'Canadian NOTAMs use 10-digit YYMMDDHHMM format strictly in UTC (Zulu).' },
  { domain: 'Navigation', tag: 'Navigation • Latitude & Longitude', question: 'One minute of latitude (1′) on the Earth’s surface equals approximately what aviation distance?', options: ['1 statute mile (1.6 km)', '1 nautical mile (1.852 km)', '5 nautical miles (9.3 km)', '1 kilometre'], correctIndex: 1, explanation: 'By definition, 1 nautical mile equals 1 minute of latitude (1.852 km).' },
  { domain: 'Navigation', tag: 'Navigation • Chart Scale', question: 'What is the scale of a standard Canadian VFR Navigation Chart (VNC)?', options: ['1:100,000', '1:250,000', '1:500,000', '1:1,000,000'], correctIndex: 2, explanation: 'VNCs are 1:500,000 scale; VTAs around major cities are larger-scale 1:250,000.' },
  { domain: 'Navigation', tag: 'Navigation • Control Zone Label', question: 'On a VNC, a dashed magenta ring labelled "CZ 3000" around an airport indicates:', options: ['A Class G free-fly zone up to 3,000 ft', 'A Control Zone extending from the surface up to 3,000 ft ASL', 'Minimum drone cruise altitude of 3,000 ft AGL', 'Parachute jumping zone'], correctIndex: 1, explanation: 'Control Zones (typically Class C, D, or E) start at the surface (SFC) up to the published ASL top.' },
  { domain: 'Navigation', tag: 'Navigation • True vs Magnetic', question: 'If True heading is 180° and magnetic variation is 10° West (like Eastern Canada), what is Magnetic heading?', options: ['170° Magnetic', '180° Magnetic', '190° Magnetic', '200° Magnetic'], correctIndex: 2, explanation: '“West is best” — add West variation: 180° + 10° = 190° Magnetic.' },

  // FLIGHT OPS & RADIOTELEPHONY (+6)
  { domain: 'Flight Ops', tag: 'Radiotelephony • MF vs ATF', question: 'What is the key difference between a Mandatory Frequency (MF) and an Aerodrome Traffic Frequency (ATF)?', options: ['ATF is only for helicopters', 'MF requires radio contact/position reports with FSS or Ground Station; ATF is used for self-announced traffic advisories', 'MF is strictly above 18,000 ft', 'There is no difference'], correctIndex: 1, explanation: 'At MF aerodromes, equipped aircraft must establish contact and report; at ATF aerodromes, pilots broadcast blind traffic advisories.' },
  { domain: 'Flight Ops', tag: 'Radiotelephony • Emergency Guard', question: 'Which aviation VHF frequency is universally monitored as the Emergency Guard frequency?', options: ['118.0 MHz', '121.5 MHz', '126.7 MHz', '132.4 MHz'], correctIndex: 1, explanation: '121.5 MHz is the international aeronautical emergency guard frequency; 126.7 MHz is Canadian enroute advisory.' },
  { domain: 'Flight Ops', tag: 'Flight Ops • Right-of-Way', question: 'Under CAR 901.17, which statement describes right-of-way for RPAS pilots?', options: ['Drones have right-of-way over helicopters below 400 ft', 'RPAS must always give way to manned aircraft at all times', 'Whoever arrives in the zone first has priority', 'Commercial drones outrank gliders'], correctIndex: 1, explanation: 'RPAS must give way to every power-driven aircraft, glider, airship, and balloon — manned aircraft always have right-of-way.' },
  { domain: 'Flight Ops', tag: 'Flight Ops • Transponders', question: 'May you attach an unapproved Mode C/S transponder or ADS-B transmitter to a small RPAS without authorization?', options: ['Yes, any Amazon beacon is legal', 'No — transmitting unauthorized ADS-B/SSR squawks requires ISED/TC approval and can confuse ATC radar', 'Yes, whenever flying near airports', 'Yes, below 100 ft AGL'], correctIndex: 1, explanation: 'Unauthorized airborne ADS-B/transponder transmissions interfere with ATC traffic systems and violate aviation/radio regulations.' },
  { domain: 'Flight Ops', tag: 'Flight Ops • Crew Resource Management', question: 'Before launching a two-person mission (PIC + Visual Observer), what is the primary goal of a 30-second crew briefing?', options: ['Check social media followers', 'Clarify roles, scan sectors, callouts, RTH altitude, and Emergency Landing Zone', 'Assign video colour-grading presets', 'Practice hand-catching the drone'], correctIndex: 1, explanation: 'Clear role division and standard callouts prevent confusion and speed up reactions during manned traffic or faults.' },
  { domain: 'Flight Ops', tag: 'Flight Ops • CAR 900.06 Reckless Ops', question: 'Which universal regulation prohibits operating ANY drone (including a 150 g microdrone) in a reckless or negligent manner?', options: ['CAR 900.06', 'CAR 901.71', 'CAR 903.02', 'Standard 922.05'], correctIndex: 0, explanation: 'CAR 900.06 applies to every drone in Canada regardless of weight — reckless or negligent ops carry stiff fines.' },

  // SYSTEMS, HUMAN FACTORS & THEORY (+5)
  { domain: 'Systems & Theory', tag: 'Theory of Flight • Ground Effect', question: 'Why does a multi-rotor hover using less power within ~1 rotor diameter of the ground?', options: ['Air is colder there', 'Ground effect compresses the downwash cushion, reducing induced drag and increasing lift efficiency', 'GPS accuracy doubles', 'Gravity drops by 10%'], correctIndex: 1, explanation: 'Near the surface, disrupted tip vortices and compressed downwash boost thrust efficiency (watch for gentle floating on landing!).' },
  { domain: 'Systems & Theory', tag: 'Theory of Flight • Vortex Ring State', question: 'Descending rapidly straight down through your own rotor downwash risks what unstable aerodynamic condition?', options: ['Ground effect', 'Vortex Ring State (settling with power), causing wobble and sudden loss of lift', 'Clear air turbulence', 'Magnetic dip'], correctIndex: 1, explanation: 'Avoid rapid pure vertical descents — mix slight forward/lateral motion when descending quickly.' },
  { domain: 'Systems & Theory', tag: 'RPAS Systems • LiPo Storage', question: 'What is the ideal per-cell resting voltage / charge percentage for storing LiPo drone batteries between flights (> 7 days)?', options: ['100% (4.2 V/cell)', '50–60% (~3.8 V/cell)', '0% completely drained', '20% (~3.3 V/cell)'], correctIndex: 1, explanation: 'Storing LiPo packs around 3.8 V/cell (50–60%) minimizes swelling, oxidation, and long-term capacity loss.' },
  { domain: 'Systems & Theory', tag: 'Human Factors • Hydration & Fatigue', question: 'How does mild dehydration or fatigue degrade a remote pilot’s flight review performance?', options: ['Improves reaction speed', 'Slows decision-making, narrows visual scan, and increases screen fixation / judgement errors', 'No measurable effect under 400 ft', 'Only affects manned jet pilots'], correctIndex: 1, explanation: 'Fatigue and dehydration strongly impair vigilance and spatial judgment — key reasons CAR 901.19 covers pilot fitness.' },
  { domain: 'Systems & Theory', tag: 'RPAS Systems • Barometric Altitude', question: 'Consumer RPAS measure height above takeoff primarily using which sensor (and what can drift it)?', options: ['Barometric pressure sensor — sensitive to changing pressure, wind gusts, and temperature shifts', 'Camera lens focus motor', 'Wi-Fi signal strength', 'SD card write speed'], correctIndex: 0, explanation: 'Barometric altimeters measure local air pressure relative to takeoff; passing fronts or prop wash can drift readings slightly.' },

  // LEVEL 1 COMPLEX / LOWER-RISK BVLOS (+5)
  { domain: 'Level 1 Complex', tag: 'Level 1 Complex • Std 922.07', question: 'What is the core focus of RPAS Standard 922.07 (Safety and Reliability) for Medium and BVLOS aircraft?', options: ['Video resolution standards', 'System reliability so a single-point failure does not cause a catastrophic hazard to people or aviation', 'Battery charger colour coding', 'Controller screen brightness'], correctIndex: 1, explanation: 'Standard 922.07 addresses system-wide design reliability and fault tolerance for higher-risk operations.' },
  { domain: 'Level 1 Complex', tag: 'Level 1 Complex • Std 922.08', question: 'What does RPAS Standard 922.08 (Containment) require of an aircraft system?', options: ['Waterproof cargo bays', 'Features ensuring the aircraft stays strictly within its defined Operational Volume even on a single failure', 'Folding propeller guards', 'Dual SD card slots'], correctIndex: 1, explanation: 'Standard 922.08 requires reliable containment (geofencing / termination / RTH) so single failures cannot escape the operational volume.' },
  { domain: 'Level 1 Complex', tag: 'Level 1 Complex • Ground Risk Buffer', question: 'In BVLOS risk planning (SORA / Part IX), what sits between the Contingency Volume and uninvolved people on the ground?', options: ['A controlled airport zone', 'A Ground Risk Buffer sized for worst-case descent/crash energy', 'The flight review parking lot', 'Class A airspace'], correctIndex: 1, explanation: 'The Ground Risk Buffer accounts for ballistic/glide distance in a termination event to protect people outside the operational volume.' },
  { domain: 'Level 1 Complex', tag: 'Level 1 Complex • RPOC Governance', question: 'Inside an RPAS Operator Certificate (RPOC) organization, who bears overall accountability for regulatory compliance and safety processes?', options: ['The youngest Visual Observer', 'The Accountable Executive named on the RPOC', 'The drone retail store', 'The local municipality'], correctIndex: 1, explanation: 'The Accountable Executive ensures the RPOC maintains compliant SOPs, maintenance controls, training, and incident reporting.' },
  { domain: 'Level 1 Complex', tag: 'Level 1 Complex • Flight Review', question: 'After completing the 20-hour ground school and passing the Level 1 Complex written exam, what practical step is required before the certificate is issued?', options: ['No practical test required', 'An in-person Level 1 Complex Flight Review with a certified Flight Reviewer', 'Flying 100 km solo over a city', 'Submitting a YouTube video'], correctIndex: 1, explanation: 'Candidates must pass an in-person Level 1 Complex Flight Review demonstrating safe planning, BVLOS contingencies, and flight proficiency.' }
];

const EMERGENCY_PROCEDURES = [
  { title: 'Flyaway / Controlled Airspace Entry', steps: ['Trigger Return-to-Home (RTH) or switch to manual ATTI/Sport mode to regain directional control.', 'Note last known heading, altitude, speed, and remaining battery endurance.', 'Notify Air Traffic Control immediately if the flyaway is likely to enter controlled airspace.'] },
  { title: 'Lost C2 (Command & Control) Link', steps: ['Check controller antennas and move to an unobstructed line-of-sight position.', 'Maintain unaided visual contact and verify the configured failsafe (RTH, Hover, or Land) engages.', 'Clear the landing zone of bystanders before automatic touchdown.'] },
  { title: 'Manned Aircraft Encounter', steps: ['Give way immediately — manned aircraft always have right-of-way under CARs Part IX.', 'Descend rapidly to a safe altitude or steer clear of the aircraft flight path.', 'Land and hold on the ground until airspace is completely clear.'] },
  { title: 'Critical Battery / Propulsion Fault', steps: ['Abort the mission immediately and descend toward the nearest clear emergency landing zone.', 'Call out loudly to warn nearby people to clear the landing area.', 'Power down and inspect airframe/batteries before any further flight.'] },
  { title: 'Post-Incident Stop-Work (CAR 901.49)', steps: ['STOP all RPAS operations immediately after any injury, unintended contact with a person, unanticipated airframe/C2 damage, boundary/altitude breach, manned-aircraft conflict, or flyaway.', 'Document a written cause analysis and corrective action record before resuming operations (retain record ≥ 12 months).', 'Notify TSB Canada (1-800-387-3557) for serious injury/fatality or collision with manned aircraft.'] }
];

const DEFAULT_PROFILES = [
  { id: 'default-micro', name: 'DJI Mini 4K', weightClass: 'micro', reg: 'Exempt (<250g)', maxWind: 38, decl: 'Microdrone', cycles: 0 },
  { id: 'default-small', name: 'DJI Mavic 3 Enterprise', weightClass: 'small', reg: 'C-SAMPLE', maxWind: 43, decl: '922.04, 922.05', cycles: 0 }
];

// 2. STATE + LOCALSTORAGE
const STORAGE_KEY = 'rpas_advanced_companion_v14';

function defaultSiteState() {
  return {
    siteName: '',
    siteCoords: '',
    steadyWind: 14,
    gustWind: 22,
    windDir: 290,
    icing: false,
    altitude: 250,
    airportKm: 6.5,
    heliportKm: 2.5,
    nearStructure: false,
    nearMilitary: false
  };
}

function defaultPilotProfile() {
  return { name: '', cert: '', roca: '', phone: '', insurance: '' };
}

function defaultRiskScores() {
  return { airspace: 1, weather: 1, obstacles: 1, bystanders: 1, imsafe: 1 };
}

function defaultPerfState() {
  return { elev: 15, temp: 10, altim: 29.92 };
}

function defaultState() {
  return {
    theme: 'dark',
    lang: 'en',
    weightClass: 'small',
    mode: 'basic',
    checked: [],
    customChecks: [],
    reviewChecked: [],
    frOralMastered: [],
    frManeuversDone: [],
    savedSites: [],
    batteries: [],
    maintenanceLogs: [],
    examHistory: [],
    examStats: {},
    logs: [],
    atcPhone: '',
    recencyDate: '',
    pilotProfile: defaultPilotProfile(),
    riskScores: defaultRiskScores(),
    perfState: defaultPerfState(),
    siteState: defaultSiteState(),
    flightTimer: { accumulatedMs: 0, startedAt: null },
    profiles: DEFAULT_PROFILES.map((p) => ({ ...p })),
    activeProfileId: DEFAULT_PROFILES[1].id
  };
}

function loadState() {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ||
      localStorage.getItem('rpas_advanced_companion_v13') ||
      localStorage.getItem('rpas_advanced_companion_v12') ||
      localStorage.getItem('rpas_advanced_companion_v10');
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const profiles =
      Array.isArray(parsed.profiles) && parsed.profiles.length > 0
        ? parsed.profiles.map((p) => ({ ...p, weightClass: p.weightClass || 'small', cycles: Number(p.cycles) || 0 }))
        : DEFAULT_PROFILES.map((p) => ({ ...p }));
    const activeId = profiles.some((p) => p.id === parsed.activeProfileId) ? parsed.activeProfileId : profiles[0].id;
    const savedSite = parsed.siteState && typeof parsed.siteState === 'object' ? { ...defaultSiteState(), ...parsed.siteState } : defaultSiteState();
    const savedPilot = parsed.pilotProfile && typeof parsed.pilotProfile === 'object' ? { ...defaultPilotProfile(), ...parsed.pilotProfile } : defaultPilotProfile();
    const savedRisk = parsed.riskScores && typeof parsed.riskScores === 'object' ? { ...defaultRiskScores(), ...parsed.riskScores } : defaultRiskScores();
    const savedPerf = parsed.perfState && typeof parsed.perfState === 'object' ? { ...defaultPerfState(), ...parsed.perfState } : defaultPerfState();
    const savedTimer = parsed.flightTimer && typeof parsed.flightTimer === 'object'
      ? { accumulatedMs: Math.max(0, Number(parsed.flightTimer.accumulatedMs) || 0), startedAt: typeof parsed.flightTimer.startedAt === 'number' ? parsed.flightTimer.startedAt : null }
      : { accumulatedMs: 0, startedAt: null };
    return {
      theme: ['dark', 'light', 'nvg'].includes(parsed.theme) ? parsed.theme : 'dark',
      lang: parsed.lang === 'fr' ? 'fr' : 'en',
      weightClass: WEIGHT_CLASSES[parsed.weightClass] ? parsed.weightClass : 'small',
      mode: OPERATION_MODES[parsed.mode] ? parsed.mode : 'basic',
      checked: Array.isArray(parsed.checked) ? parsed.checked : [],
      customChecks: Array.isArray(parsed.customChecks) ? parsed.customChecks : [],
      reviewChecked: Array.isArray(parsed.reviewChecked) ? parsed.reviewChecked : [],
      frOralMastered: Array.isArray(parsed.frOralMastered) ? parsed.frOralMastered : [],
      frManeuversDone: Array.isArray(parsed.frManeuversDone) ? parsed.frManeuversDone : [],
      savedSites: Array.isArray(parsed.savedSites) ? parsed.savedSites : [],
      batteries: Array.isArray(parsed.batteries) ? parsed.batteries : [],
      maintenanceLogs: Array.isArray(parsed.maintenanceLogs) ? parsed.maintenanceLogs : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      examStats: parsed.examStats && typeof parsed.examStats === 'object' ? parsed.examStats : {},
      logs: Array.isArray(parsed.logs) ? parsed.logs : [],
      atcPhone: typeof parsed.atcPhone === 'string' ? parsed.atcPhone : '',
      recencyDate: typeof parsed.recencyDate === 'string' ? parsed.recencyDate : '',
      pilotProfile: savedPilot,
      riskScores: savedRisk,
      perfState: savedPerf,
      siteState: savedSite,
      flightTimer: savedTimer,
      profiles,
      activeProfileId: activeId
    };
  } catch {
    return defaultState();
  }
}

let storageWarned = false;

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        theme: currentTheme,
        lang: currentLang,
        weightClass: selectedWeightClass,
        mode: selectedMode,
        checked: Array.from(checkedIds),
        customChecks,
        reviewChecked: Array.from(reviewCheckedIds),
        frOralMastered: Array.from(frOralMasteredIds),
        frManeuversDone: Array.from(frManeuversDoneIds),
        savedSites,
        batteries,
        maintenanceLogs,
        examHistory,
        examStats,
        logs: flightLogs,
        atcPhone,
        recencyDate,
        pilotProfile,
        riskScores,
        perfState,
        siteState,
        flightTimer: { accumulatedMs: flightAccumulatedMs, startedAt: flightStartedAt },
        profiles: aircraftProfiles,
        activeProfileId
      })
    );
  } catch {
    if (!storageWarned && typeof showToast === 'function') {
      storageWarned = true;
      showToast('Warning: Browser storage unavailable or full — export a JSON backup.');
    }
  }
}

const initial = loadState();
let currentTheme = initial.theme;
let currentLang = initial.lang;
let activeTab = 'checklist';
let selectedWeightClass = initial.weightClass;
let selectedMode = initial.mode;
let checkedIds = new Set(initial.checked);
let customChecks = initial.customChecks;
let reviewCheckedIds = new Set(initial.reviewChecked);
let frOralMasteredIds = new Set(initial.frOralMastered);
let frManeuversDoneIds = new Set(initial.frManeuversDone);
let savedSites = initial.savedSites;
let batteries = initial.batteries;
let maintenanceLogs = initial.maintenanceLogs;
let examHistory = initial.examHistory;
let examStats = initial.examStats;
let flightLogs = initial.logs;
let atcPhone = initial.atcPhone;
let recencyDate = initial.recencyDate;
let pilotProfile = initial.pilotProfile;
let riskScores = initial.riskScores;
let perfState = initial.perfState;
let siteState = initial.siteState;
let aircraftProfiles = initial.profiles;
let activeProfileId = initial.activeProfileId;

// Unified Go/No-Go tracking
let checklistAllComplete = false;
let siteHasHardBlocker = false;
let recencyIsExpired = false;

// Filters, Search, Edit & Drift-free Flight Timer
let logFilterAircraft = 'all';
let logFilterMode = 'all';
let logSearchQuery = '';
let editingLogId = null;
let lastDeletedLog = null;
let toastTimerId = null;
let flightAccumulatedMs = initial.flightTimer.accumulatedMs;
let flightStartedAt = initial.flightTimer.startedAt;
let flightTimerId = null;
let examSubmitConfirmOpen = false;
let quickAnswers = {};

function getFlightElapsedSeconds() {
  const runningMs = flightStartedAt !== null ? Math.max(0, Date.now() - flightStartedAt) : 0;
  return Math.floor((flightAccumulatedMs + runningMs) / 1000);
}

function renderFlightTimerDisplay() {
  const el = document.getElementById('flight-timer-display');
  const btn = document.getElementById('timer-toggle-btn');
  if (el) el.textContent = formatTimer(getFlightElapsedSeconds());
  if (btn) {
    if (flightStartedAt !== null) btn.textContent = 'Pause Flight';
    else btn.textContent = flightAccumulatedMs > 0 ? 'Resume Flight' : 'Start Flight';
  }
}

function startFlightTimerLoop() {
  if (flightTimerId !== null) clearInterval(flightTimerId);
  flightTimerId = setInterval(renderFlightTimerDisplay, 500);
}

function hydrateSiteInputsFromState() {
  document.getElementById('site-name-input').value = siteState.siteName || '';
  document.getElementById('site-coords-input').value = siteState.siteCoords || '';
  document.getElementById('calc-steady-wind').value = siteState.steadyWind;
  document.getElementById('calc-gust-wind').value = siteState.gustWind;
  const dirEl = document.getElementById('calc-wind-dir');
  if (dirEl) dirEl.value = siteState.windDir ?? 290;
  document.getElementById('calc-icing').checked = Boolean(siteState.icing);
  document.getElementById('calc-altitude').value = siteState.altitude;
  document.getElementById('calc-airport-km').value = siteState.airportKm;
  document.getElementById('calc-heliport-km').value = siteState.heliportKm;
  document.getElementById('calc-structure').checked = Boolean(siteState.nearStructure);
  document.getElementById('calc-military').checked = Boolean(siteState.nearMilitary);
}

function captureSiteInputsToState() {
  const dirEl = document.getElementById('calc-wind-dir');
  siteState = {
    siteName: document.getElementById('site-name-input').value,
    siteCoords: document.getElementById('site-coords-input').value,
    steadyWind: Math.max(0, Number(document.getElementById('calc-steady-wind').value) || 0),
    gustWind: Math.max(0, Number(document.getElementById('calc-gust-wind').value) || 0),
    windDir: dirEl ? Math.max(0, Math.min(360, Number(dirEl.value) || 0)) : 290,
    icing: document.getElementById('calc-icing').checked,
    altitude: Math.max(0, Number(document.getElementById('calc-altitude').value) || 0),
    airportKm: Math.max(0, Number(document.getElementById('calc-airport-km').value) || 0),
    heliportKm: Math.max(0, Number(document.getElementById('calc-heliport-km').value) || 0),
    nearStructure: document.getElementById('calc-structure').checked,
    nearMilitary: document.getElementById('calc-military').checked
  };
  saveState();
}

function showToast(message, actionLabel, actionFn) {
  const region = document.getElementById('toast-region');
  const msgEl = document.getElementById('toast-message');
  const actBtn = document.getElementById('toast-action-btn');
  if (!region || !msgEl || !actBtn) return;
  if (toastTimerId !== null) {
    clearTimeout(toastTimerId);
    toastTimerId = null;
  }
  if (typeof window.RPASI18N?.translateString === 'function' && currentLang === 'fr') {
    message = window.RPASI18N.translateString(message, 'fr');
    if (actionLabel) actionLabel = window.RPASI18N.translateString(actionLabel, 'fr');
  }
  msgEl.textContent = message;
  if (actionLabel && typeof actionFn === 'function') {
    actBtn.textContent = actionLabel;
    actBtn.classList.remove('hidden');
    actBtn.onclick = () => {
      actionFn();
      region.classList.add('hidden');
    };
  } else {
    actBtn.classList.add('hidden');
    actBtn.onclick = null;
  }
  region.classList.remove('hidden');
  toastTimerId = setTimeout(() => {
    region.classList.add('hidden');
    toastTimerId = null;
  }, actionLabel ? 6000 : 3000);
}

// Accessible Modal Manager (focus trap + restore + scroll lock)
let activeModalEl = null;
let lastModalTrigger = null;
const FOCUSABLE_SEL = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function openModal(modalEl) {
  if (!modalEl) return;
  if (activeModalEl && activeModalEl !== modalEl) activeModalEl.classList.add('hidden');
  lastModalTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  activeModalEl = modalEl;
  modalEl.classList.remove('hidden');
  document.body.classList.add('modal-open');
  if (typeof window.RPASI18N?.apply === 'function' && currentLang === 'fr') {
    window.RPASI18N.apply('fr', modalEl);
  }
  const focusables = modalEl.querySelectorAll(FOCUSABLE_SEL);
  if (focusables.length > 0) focusables[0].focus();
}

function closeModal(modalEl) {
  const target = modalEl || activeModalEl;
  if (!target) return;
  target.classList.add('hidden');
  if (activeModalEl === target) activeModalEl = null;
  document.body.classList.remove('modal-open');
  if (lastModalTrigger && document.contains(lastModalTrigger)) {
    lastModalTrigger.focus();
  }
  lastModalTrigger = null;
}

document.addEventListener('keydown', (e) => {
  if (!activeModalEl) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    closeModal(activeModalEl);
    return;
  }
  if (e.key === 'Tab') {
    const focusables = Array.from(activeModalEl.querySelectorAll(FOCUSABLE_SEL)).filter((el) => el.offsetParent !== null);
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

// Quiz State
let quizFormat = 'quick'; // 'quick' | 'exam' | 'review'
let activeQuestionList = [];
let missedIndices = [];
let examAnswers = {};
let flaggedIndices = new Set();
let isReviewMode = false;
let quizIndex = 0;
let quizScore = 0;
let selectedOption = null;
let quizSubmitted = false;
let examSecondsLeft = 60 * 60;
let examEndAt = null;
let examTimerId = null;

function shuffleIndices(count) {
  const arr = QUIZ_QUESTIONS.map((_, i) => i);
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr.slice(0, count);
}

function stopExamTimer() {
  if (examTimerId !== null) {
    clearInterval(examTimerId);
    examTimerId = null;
  }
}

function formatTimer(secs) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getDueWeakQuestionIndices() {
  const now = Date.now();
  const due = [];
  const struggling = [];
  QUIZ_QUESTIONS.forEach((_, idx) => {
    const st = examStats[String(idx)];
    if (!st) return;
    if (st.dueAt <= now) due.push({ idx, wrong: st.wrong || 0, dueAt: st.dueAt });
    else if ((st.wrong || 0) > 0 && (st.streak || 0) < 2) struggling.push({ idx, wrong: st.wrong, dueAt: st.dueAt });
  });
  due.sort((a, b) => b.wrong - a.wrong || a.dueAt - b.dueAt);
  struggling.sort((a, b) => b.wrong - a.wrong);
  return [...due, ...struggling].slice(0, 15).map((x) => x.idx);
}

function recordQuestionStat(realIdx, isCorrect) {
  const key = String(realIdx);
  examStats[key] = Core.computeSpacedRepetitionNext(examStats[key], isCorrect, Date.now());
  saveState();
}

function renderSpacedRepStats() {
  const sub = document.getElementById('weak-spots-sub');
  const bar = document.getElementById('sr-stats-bar');
  const now = Date.now();
  let mastered = 0;
  let learning = 0;
  let dueNow = 0;
  Object.values(examStats).forEach((st) => {
    if (!st) return;
    if ((st.streak || 0) >= 2 && st.dueAt > now) mastered += 1;
    else if (st.dueAt <= now || ((st.wrong || 0) > 0 && (st.streak || 0) === 0)) dueNow += 1;
    else learning += 1;
  });
  const totalTracked = mastered + learning + dueNow;
  if (sub) {
    sub.textContent = dueNow > 0 ? `${dueNow} due now` : totalTracked > 0 ? `${mastered} mastered` : 'Track as you quiz';
  }
  if (bar) {
    bar.innerHTML = [
      `<span class="pill pill-ok" style="padding:2px 8px;">Mastered: ${mastered}</span>`,
      `<span class="pill" style="padding:2px 8px; background:var(--accent-soft); color:var(--accent); border-color:var(--border-strong);">Learning: ${learning}</span>`,
      `<span class="pill ${dueNow > 0 ? 'pill-warn' : ''}" style="padding:2px 8px; ${dueNow > 0 ? '' : 'background:var(--surface-2); color:var(--text-muted); border-color:var(--border);'}">Due Now: ${dueNow}</span>`,
      `<span style="margin-left:auto; color:var(--text-faint); align-self:center;">${QUIZ_QUESTIONS.length} total Qs</span>`
    ].join('');
  }
}

function startQuizSession(format) {
  stopExamTimer();
  quizFormat = format;
  if (format === 'review') {
    renderQuiz();
    return;
  }
  isReviewMode = false;
  missedIndices = [];
  examAnswers = {};
  quickAnswers = {};
  flaggedIndices = new Set();
  examSubmitConfirmOpen = false;
  quizIndex = 0;
  quizScore = 0;
  selectedOption = null;
  quizSubmitted = false;
  if (format === 'complex') {
    activeQuestionList = QUIZ_QUESTIONS
      .map((q, i) => (q.domain === 'Level 1 Complex' ? i : -1))
      .filter((i) => i !== -1);
  } else if (format === 'weak') {
    const due = getDueWeakQuestionIndices();
    activeQuestionList = due.length > 0 ? due : shuffleIndices(10);
    if (due.length === 0) {
      showToast('No weak spots due yet — serving 10 fresh questions to build your queue.');
    }
  } else {
    activeQuestionList = shuffleIndices(format === 'exam' ? 50 : 10);
  }

  if (format === 'exam') {
    examSecondsLeft = 60 * 60;
    examEndAt = Date.now() + examSecondsLeft * 1000;
    examTimerId = setInterval(() => {
      examSecondsLeft = Math.max(0, Math.ceil((examEndAt - Date.now()) / 1000));
      const timerEl = document.getElementById('quiz-timer');
      if (timerEl) timerEl.textContent = formatTimer(examSecondsLeft);
      if (examSecondsLeft <= 0) gradePracticeExam();
    }, 500);
  }
  renderQuiz();
}

function gradePracticeExam() {
  stopExamTimer();
  quizScore = 0;
  missedIndices = [];
  activeQuestionList.forEach((realIdx, i) => {
    const ok = examAnswers[i] === QUIZ_QUESTIONS[realIdx].correctIndex;
    recordQuestionStat(realIdx, ok);
    if (ok) quizScore += 1;
    else missedIndices.push(realIdx);
  });
  quizSubmitted = true;
  quizIndex = activeQuestionList.length;
  recordExamAttempt('Full 50', quizScore, activeQuestionList.length);
  renderQuiz();
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', currentTheme);
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) {
    const labelMap = { dark: 'Day', light: 'Red', nvg: 'Dark' };
    const ariaMap = {
      dark: 'Theme: Dark. Switch to Daylight mode',
      light: 'Theme: Daylight. Switch to Red Cockpit mode',
      nvg: 'Theme: Red Cockpit. Switch to Dark mode'
    };
    btn.textContent = labelMap[currentTheme] || 'Day';
    btn.setAttribute('aria-label', ariaMap[currentTheme] || 'Cycle theme');
    btn.classList.toggle('btn-theme-day', currentTheme === 'dark');
    btn.classList.toggle('btn-theme-night', currentTheme === 'light');
    btn.classList.toggle('btn-theme-nvg', currentTheme === 'nvg');
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const colorMap = { dark: '#05070e', light: '#f4f6f9', nvg: '#070202' };
  if (metaTheme) metaTheme.setAttribute('content', colorMap[currentTheme] || '#05070e');
}

function getActiveProfile() {
  return aircraftProfiles.find((p) => p.id === activeProfileId) || aircraftProfiles[0];
}

function syncActiveProfileToForms() {
  const prof = getActiveProfile();
  if (!prof) return;
  selectedWeightClass = prof.weightClass || 'small';
  document.getElementById('calc-max-wind').value = prof.maxWind;
  const logAircraft = document.getElementById('log-aircraft');
  if (logAircraft) logAircraft.value = `${prof.name} (${prof.reg || 'Micro'})`;
}

const Core = window.RPASCore;
const escapeHtml = Core.escapeHtml;
const sanitizeId = Core.sanitizeId;
const decodeMetar = Core.decodeMetar;
const calcSunTimes = Core.calcSunTimes;

function showBackupStatus(msg, isError) {
  const el = document.getElementById('backup-status');
  el.textContent = msg;
  el.style.color = isError ? 'var(--danger)' : 'var(--ok)';
  el.classList.remove('hidden');
}

function updateGoNoGoBadge() {
  const badge = document.getElementById('status-badge');
  if (!badge) return;
  if (siteHasHardBlocker) {
    badge.textContent = 'NO-GO • Weather / Limit';
    badge.className = 'pill pill-danger status-badge-btn';
    badge.dataset.blockerTarget = 'site';
    badge.title = 'Hard weather or altitude limit exceeded — click to view Site & Wind';
  } else if (recencyIsExpired && selectedWeightClass !== 'micro') {
    badge.textContent = 'NO-GO • Recency Expired';
    badge.className = 'pill pill-danger status-badge-btn';
    badge.dataset.blockerTarget = 'recency';
    badge.title = 'CAR 901.65 24-month recency expired — click to update in Fleet';
  } else if (!checklistAllComplete) {
    badge.textContent = 'NO-GO • Checks Incomplete';
    badge.className = 'pill pill-warn status-badge-btn';
    badge.dataset.blockerTarget = 'checklist';
    badge.title = 'Complete remaining pre-flight checks';
  } else {
    badge.textContent = 'CLEARED FOR FLIGHT';
    badge.className = 'pill pill-ok status-badge-btn';
    badge.dataset.blockerTarget = 'checklist';
    badge.title = 'All checks, site limits, and recency verified';
  }
}

// 3. RENDER
function renderRecency() {
  const pill = document.getElementById('recency-pill');
  const modalStatus = document.getElementById('recency-modal-status');
  document.getElementById('recency-date-input').value = recencyDate;

  if (!recencyDate) {
    recencyIsExpired = false;
    pill.textContent = 'Recency: Set Date';
    pill.className = 'pill pill-warn';
    modalStatus.textContent = 'Not set';
    updateGoNoGoBadge();
    return;
  }

  const base = new Date(recencyDate + 'T00:00:00');
  if (Number.isNaN(base.getTime())) {
    recencyIsExpired = false;
    pill.textContent = 'Recency: Invalid Date';
    pill.className = 'pill pill-warn';
    modalStatus.textContent = 'Invalid date — please re-enter';
    updateGoNoGoBadge();
    return;
  }
  const expiry = new Date(base);
  expiry.setMonth(expiry.getMonth() + 24);
  const daysLeft = Math.ceil((expiry - new Date()) / (1000 * 60 * 60 * 24));
  const expStr = expiry.toISOString().slice(0, 10);

  recencyIsExpired = daysLeft < 0;
  if (daysLeft < 0) {
    pill.textContent = 'Recency Expired';
    pill.className = 'pill pill-danger';
    modalStatus.textContent = `Expired (${expStr})`;
  } else if (daysLeft <= 60) {
    pill.textContent = `Recency: ${daysLeft}d left`;
    pill.className = 'pill pill-warn';
    modalStatus.textContent = `Expires ${expStr} (${daysLeft}d)`;
  } else {
    pill.textContent = `Recency OK (${daysLeft}d)`;
    pill.className = 'pill pill-ok';
    modalStatus.textContent = `Valid until ${expStr}`;
  }
  updateGoNoGoBadge();
}

function renderAircraftBar() {
  const select = document.getElementById('active-aircraft-select');
  select.innerHTML = [
    ...aircraftProfiles.map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} • ${p.maxWind} km/h (${escapeHtml(p.reg || 'Micro')})</option>`),
    `<option value="__browse_catalog__">+ Add from ${DRONE_PRESETS.length}-Drone Catalog...</option>`
  ].join('');
  select.value = activeProfileId;
}

let presetSearchQuery = '';

function updatePresetSpecPreview() {
  const sel = document.getElementById('preset-select');
  const preview = document.getElementById('preset-spec-preview');
  const addBtn = document.getElementById('preset-add-btn');
  if (!sel || !preview) return;
  const idx = Number(sel.value);
  const pr = !Number.isNaN(idx) ? DRONE_PRESETS[idx] : null;
  if (!pr) {
    preview.textContent = 'No matching drone in catalog — use "Add Custom Aircraft" below.';
    if (addBtn) addBtn.disabled = true;
    return;
  }
  if (addBtn) addBtn.disabled = false;
  const wcLabel = WEIGHT_CLASSES[pr.weightClass] ? WEIGHT_CLASSES[pr.weightClass].label : 'Small';
  preview.textContent = `${wcLabel} • Max Wind: ${pr.maxWind} km/h • ${pr.decl}`;
}

function renderPresetCatalog() {
  const sel = document.getElementById('preset-select');
  const countPill = document.getElementById('preset-count-pill');
  if (!sel) return;
  const q = presetSearchQuery.trim().toLowerCase();
  const prevVal = sel.value;
  const groups = new Map();
  let matchCount = 0;

  DRONE_PRESETS.forEach((pr, idx) => {
    const hay = `${pr.name} ${pr.group || ''} ${pr.weightClass} ${pr.decl}`.toLowerCase();
    if (q && !hay.includes(q)) return;
    matchCount += 1;
    const gName = pr.group || 'Other RPAS';
    if (!groups.has(gName)) groups.set(gName, []);
    groups.get(gName).push({ pr, idx });
  });

  if (countPill) {
    countPill.textContent = q ? `${matchCount} / ${DRONE_PRESETS.length} Matches` : `${DRONE_PRESETS.length} Models`;
  }

  if (matchCount === 0) {
    sel.innerHTML = '<option value="">No matching models — add custom below</option>';
    updatePresetSpecPreview();
    return;
  }

  sel.innerHTML = Array.from(groups.entries())
    .map(
      ([gName, items]) =>
        `<optgroup label="${escapeHtml(gName)}">${items
          .map(({ pr, idx }) => `<option value="${idx}">${escapeHtml(pr.name)} (${pr.maxWind} km/h)</option>`)
          .join('')}</optgroup>`
    )
    .join('');

  if (prevVal && Array.from(sel.options).some((o) => o.value === prevVal)) {
    sel.value = prevVal;
  }
  updatePresetSpecPreview();
}

function renderProfilesModal() {
  renderPresetCatalog();

  document.getElementById('profiles-list').innerHTML = aircraftProfiles
    .map((p) => {
      const isActive = p.id === activeProfileId;
      const wcLabel = WEIGHT_CLASSES[p.weightClass] ? WEIGHT_CLASSES[p.weightClass].label : 'Small';
      return `
        <div class="subcard row">
          <div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <strong style="font-size:13px;">${escapeHtml(p.name)}</strong>
              <span class="mono">${escapeHtml(p.reg || 'Micro')}</span>
            </div>
            <div style="font-size:11.5px; color:var(--text-muted); margin-top:2px;">
              ${wcLabel} • Max Wind: ${p.maxWind} km/h${p.decl ? ` • ${escapeHtml(p.decl)}` : ''}
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            
            ${isActive ? '<span class="pill pill-ok" style="padding:3px 8px;">Active</span>' : `<button type="button" data-select-prof="${escapeHtml(p.id)}" class="select-prof-btn btn" style="padding:5px 9px;">Select</button>`}
            ${aircraftProfiles.length > 1 ? `<button type="button" data-del-prof="${escapeHtml(p.id)}" class="del-prof-btn btn btn-danger" style="padding:5px 9px;">Delete</button>` : ''}
          </div>
        </div>
      `;
    })
    .join('');
}

function getAvailableModesForWeight(wc) {
  return Object.values(OPERATION_MODES).filter((m) => !(wc === 'medium' && m.smallOnly));
}

function getActiveGroups() {
  if (selectedWeightClass === 'micro') return MICRO_GROUPS;
  if (selectedWeightClass === 'medium' && OPERATION_MODES[selectedMode]?.smallOnly) {
    selectedMode = 'basic';
  }
  const mode = OPERATION_MODES[selectedMode] || OPERATION_MODES.basic;
  const certLabel =
    selectedMode === 'complex'
      ? 'Level 1 Complex cert (18+), RPOC, Photo ID & manual on site'
      : selectedMode === 'basic' && selectedWeightClass === 'small'
        ? 'Basic (or higher) certificate (14+), Photo ID & manual on site'
        : 'Advanced certificate (16+), Photo ID & manual on site';
  const certDetail =
    selectedMode === 'complex'
      ? 'Valid TC Level 1 Complex certificate, active RPOC, government photo ID, registration proof, and manufacturer operating manual accessible (CAR 901.30).'
      : selectedMode === 'basic' && selectedWeightClass === 'small'
        ? 'Valid TC Basic (or Advanced) Pilot Certificate, government photo ID, registration proof, and manufacturer operating manual accessible (CAR 901.30).'
        : 'Valid TC Advanced Pilot Certificate, government photo ID, registration proof, and manufacturer operating manual accessible (CAR 901.30).';

  const group1Items = BASE_GROUPS[0].items.map((it) =>
    it.id === 'cert-decl' ? { ...it, label: certLabel, detail: certDetail } : it
  );
  return [{ title: BASE_GROUPS[0].title, items: group1Items }, { title: BASE_GROUPS[1].title, items: [mode.extraCheck, ...BASE_GROUPS[1].items] }];
}

function renderChecklist() {
  if (selectedWeightClass === 'medium' && OPERATION_MODES[selectedMode]?.smallOnly) {
    selectedMode = 'basic';
  }
  const wc = WEIGHT_CLASSES[selectedWeightClass];
  document.getElementById('weight-class-note').textContent = wc.note;
  document.getElementById('weight-buttons').innerHTML = Object.values(WEIGHT_CLASSES)
    .map((w) => `<button type="button" data-weight-id="${w.id}" aria-pressed="${w.id === selectedWeightClass}" class="weight-btn seg-btn ${w.id === selectedWeightClass ? 'active' : ''}"><span style="display:block; font-size:12.5px; font-weight:600;">${w.label}</span><span style="display:block; font-size:11px; color:var(--text-muted); margin-top:2px;">${w.sub}</span></button>`)
    .join('');

  const opModeSection = document.getElementById('operation-mode-section');
  if (selectedWeightClass === 'micro') {
    opModeSection.classList.add('hidden');
  } else {
    opModeSection.classList.remove('hidden');
    const mode = OPERATION_MODES[selectedMode] || OPERATION_MODES.basic;
    const isMedBasic = selectedWeightClass === 'medium' && mode.id === 'basic';
    document.getElementById('mode-standard').textContent = isMedBasic ? 'CARs Part IX • Medium Class G (Adv)' : mode.standard;
    document.getElementById('mode-buttons').innerHTML = getAvailableModesForWeight(selectedWeightClass)
      .map((m) => {
        const displayName = selectedWeightClass === 'medium' && m.id === 'basic' ? 'Class G VLOS (Medium)' : m.name;
        return `<button type="button" data-mode-id="${m.id}" aria-pressed="${m.id === selectedMode}" class="mode-btn mode-pill ${m.id === selectedMode ? 'active' : ''}">${displayName}</button>`;
      })
      .join('');
    const bystanderText =
      selectedWeightClass === 'medium' && (mode.id === 'basic' || mode.id === 'controlled')
        ? '> 152.4 m (500 ft) without PVD'
        : mode.bystanders;
    document.getElementById('mode-limits').innerHTML = `
      <div class="subcard"><span class="label-caps" style="display:block;">Airspace</span><strong style="font-size:12px;">${mode.airspace}</strong></div>
      <div class="subcard"><span class="label-caps" style="display:block;">Bystander Limit</span><strong style="font-size:12px;">${bystanderText}</strong></div>
      <div class="subcard"><span class="label-caps" style="display:block;">Sight / Range</span><strong style="font-size:12px;">${mode.sight}</strong></div>
    `;
  }

  const groups = getActiveGroups();
  const allItems = [...groups.flatMap((g) => g.items), ...customChecks];
  const totalItems = allItems.length;
  const completedCount = allItems.filter((item) => checkedIds.has(item.id)).length;
  const percent = totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0;
  const allComplete = totalItems > 0 && completedCount === totalItems;
  checklistAllComplete = allComplete;

  document.getElementById('progress-text').textContent = `${completedCount} / ${totalItems} Checks Complete`;
  const bar = document.getElementById('progress-bar');
  bar.style.width = `${percent}%`;
  bar.className = `progress-fill ${allComplete ? 'ok' : ''}`;

  updateGoNoGoBadge();

  const checklistTab = document.getElementById('tab-checklist');
  if (checklistTab) checklistTab.classList.toggle('tab-complete', allComplete);

  document.getElementById('checklist-container').innerHTML = groups
    .map(
      (group) => `
        <section class="card">
          <h2 style="margin-bottom:12px;">${group.title}</h2>
          <div class="stack-sm">
            ${group.items
              .map((item) => {
                const isChecked = checkedIds.has(item.id);
                return `
                  <button type="button" role="checkbox" aria-checked="${isChecked}" data-item-id="${item.id}" class="checklist-item check-item ${isChecked ? 'checked' : ''}">
                    <span class="check-box" aria-hidden="true">${isChecked ? '✓' : ''}</span>
                    <span>
                      <span class="check-title">${item.label}</span>
                      <span class="check-detail">${item.detail}</span>
                    </span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </section>
      `
    )
    .join('');

  const customList = document.getElementById('custom-checks-list');
  if (customChecks.length === 0) {
    customList.innerHTML = '<div style="font-size:12px; color:var(--text-faint);">No custom checks yet. Add gear items like ND filters, strobe light, or landing pad.</div>';
  } else {
    customList.innerHTML = customChecks
      .map((item) => {
        const isChecked = checkedIds.has(item.id);
        return `
          <div class="row" style="gap:8px; flex-wrap:nowrap;">
            <button type="button" role="checkbox" aria-checked="${isChecked}" data-item-id="${escapeHtml(item.id)}" class="checklist-item check-item ${isChecked ? 'checked' : ''}" style="flex:1;">
              <span class="check-box" aria-hidden="true">${isChecked ? '✓' : ''}</span>
              <span class="check-title">${escapeHtml(item.label)}</span>
            </button>
            <button type="button" data-del-custom="${escapeHtml(item.id)}" aria-label="Remove custom check ${escapeHtml(item.label)}" class="del-custom-btn btn btn-danger" style="padding:8px 10px;">✕</button>
          </div>
        `;
      })
      .join('');
  }
}

function renderSiteCalculator() {
  const prof = getActiveProfile();
  document.getElementById('site-aircraft-tag').textContent = prof ? `${prof.name} (${prof.reg || 'Micro'})` : '';

  const maxWind = Math.max(1, Number(document.getElementById('calc-max-wind').value) || 1);
  const steadyWind = Math.max(0, Number(document.getElementById('calc-steady-wind').value) || 0);
  const gustWind = Math.max(steadyWind, Number(document.getElementById('calc-gust-wind').value) || 0);
  const icing = document.getElementById('calc-icing').checked;
  const altitude = Math.max(0, Number(document.getElementById('calc-altitude').value) || 0);
  const airportKm = Math.max(0, Number(document.getElementById('calc-airport-km').value) || 0);
  const heliportKm = Math.max(0, Number(document.getElementById('calc-heliport-km').value) || 0);
  const nearStructure = document.getElementById('calc-structure').checked;
  const nearMilitary = document.getElementById('calc-military').checked;

  const windPct = Math.round((gustWind / maxWind) * 100);
  document.getElementById('wind-load-text').textContent = `${windPct}% (${gustWind} / ${maxWind} km/h)`;
  const windBar = document.getElementById('wind-load-bar');
  windBar.style.width = `${Math.min(100, windPct)}%`;
  const windStatusCls = windPct > 100 ? 'danger' : windPct >= 75 ? 'warn' : 'ok';
  windBar.className = `progress-fill ${windStatusCls}`;

  // Update SVG Wind Arc Gauge & Compass Rose
  const gaugeArc = document.getElementById('wind-gauge-arc');
  const gaugePct = document.getElementById('wind-gauge-pct');
  const gaugeSub = document.getElementById('wind-gauge-sub');
  if (gaugeArc && gaugePct && gaugeSub) {
    const clamped = Math.min(100, Math.max(0, windPct));
    gaugeArc.setAttribute('stroke-dashoffset', String(Math.round(176 - (clamped / 100) * 176)));
    gaugeArc.setAttribute('class', `gauge-fill ${windStatusCls === 'ok' ? '' : windStatusCls}`);
    gaugePct.textContent = `${windPct}%`;
    gaugeSub.textContent = `${gustWind} / ${maxWind} km/h`;
  }
  const dirEl = document.getElementById('calc-wind-dir');
  const windDir = dirEl ? Math.max(0, Math.min(360, Number(dirEl.value) || 0)) : 290;
  const arrow = document.getElementById('wind-compass-arrow');
  const degLabel = document.getElementById('wind-compass-deg');
  if (arrow) arrow.setAttribute('transform', `rotate(${windDir} 48 48)`);
  if (degLabel) degLabel.textContent = `From ${String(windDir).padStart(3, '0')}°`;

  // Update Cockpit Telemetry Wind cell
  const telemWind = document.getElementById('telem-wind');
  if (telemWind) {
    telemWind.textContent = `${windPct}% • ${gustWind} km/h`;
    telemWind.className = `telem-v ${windStatusCls}`;
  }

  const { blockers, cautions } = Core.evaluateSiteLimits({
    maxWind,
    steadyWind,
    gustWind,
    icing,
    altitude,
    airportKm,
    heliportKm,
    nearStructure,
    nearMilitary,
    weightClass: selectedWeightClass,
    mode: selectedMode
  });

  siteHasHardBlocker = blockers.length > 0;
  const badge = document.getElementById('site-verdict-badge');
  const summary = document.getElementById('site-verdict-summary');
  if (blockers.length > 0) {
    badge.textContent = 'NO-GO • Limit Exceeded';
    badge.className = 'pill pill-danger';
    summary.textContent = 'One or more hard weather or regulatory limits are exceeded.';
  } else if (cautions.length > 0) {
    badge.textContent = 'CAUTION • Verify Auth';
    badge.className = 'pill pill-warn';
    summary.textContent = 'Within hard limits, but additional authorization or margin monitoring is required.';
  } else {
    badge.textContent = 'GO • Within Limits';
    badge.className = 'pill pill-ok';
    summary.textContent = 'Wind load is within aircraft limits and planned flight meets applicable Transport Canada rules.';
  }

  document.getElementById('site-warnings').innerHTML = [
    ...blockers.map((b) => `<li style="color:var(--danger);">${b}</li>`),
    ...cautions.map((c) => `<li style="color:var(--warn);">${c}</li>`)
  ].join('');
  updateGoNoGoBadge();
}

function renderLogbook() {
  const modeSelect = document.getElementById('log-mode');
  if (modeSelect.options.length === 0) {
    modeSelect.innerHTML = [
      '<option value="micro">Microdrone (&lt; 250 g)</option>',
      ...Object.values(OPERATION_MODES).map((m) => `<option value="${m.id}">${m.name}</option>`)
    ].join('');
  }
  if (!editingLogId) {
    modeSelect.value = selectedWeightClass === 'micro' ? 'micro' : selectedMode;
  }

  const dateInput = document.getElementById('log-date');
  if (!dateInput.value) dateInput.value = new Date().toISOString().slice(0, 10);

  const logAircraft = document.getElementById('log-aircraft');
  const prof = getActiveProfile();
  if (prof && !logAircraft.value) logAircraft.value = `${prof.name} (${prof.reg || 'Micro'})`;

  const logCrew = document.getElementById('log-crew');
  if (logCrew && !editingLogId && !logCrew.value && pilotProfile.name) {
    logCrew.value = `PIC: ${pilotProfile.name}`;
  }

  // Populate battery selector
  const batSelect = document.getElementById('log-battery');
  if (batSelect) {
    const prevVal = batSelect.value;
    batSelect.innerHTML = [
      '<option value="">None / Not tracked</option>',
      ...batteries.map((b) => `<option value="${escapeHtml(b.id)}">${escapeHtml(b.label)} (${b.cycles} cyc)</option>`)
    ].join('');
    if (batteries.some((b) => b.id === prevVal)) batSelect.value = prevVal;
  }

  // Saved Site quick-picker in Logbook
  const sitePicker = document.getElementById('log-site-picker');
  if (sitePicker) {
    const prevPick = sitePicker.value;
    sitePicker.innerHTML = [
      '<option value="">Quick-pick saved site...</option>',
      ...savedSites.map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)} (Class ${escapeHtml(s.airspaceClass || 'G')})</option>`)
    ].join('');
    if (savedSites.some((s) => s.id === prevPick)) sitePicker.value = prevPick;
  }

  // Populate filter dropdowns
  const uniqueAircraft = [...new Set(flightLogs.map((l) => l.aircraft))];
  const acFilter = document.getElementById('log-filter-aircraft');
  acFilter.innerHTML = ['<option value="all">All Aircraft</option>', ...uniqueAircraft.map((a) => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`)].join('');
  acFilter.value = uniqueAircraft.includes(logFilterAircraft) ? logFilterAircraft : 'all';
  logFilterAircraft = acFilter.value;

  const modeFilter = document.getElementById('log-filter-mode');
  if (modeFilter.options.length <= 1) {
    modeFilter.innerHTML = [
      '<option value="all">All Modes</option>',
      '<option value="micro">Microdrone (&lt; 250 g)</option>',
      ...Object.values(OPERATION_MODES).map((m) => `<option value="${m.id}">${m.name}</option>`)
    ].join('');
  }
  modeFilter.value = logFilterMode;

  // Hours by aircraft breakdown
  const byAircraft = {};
  flightLogs.forEach((e) => {
    byAircraft[e.aircraft] = (byAircraft[e.aircraft] || 0) + (Number(e.duration) || 0);
  });
  const statsEl = document.getElementById('log-aircraft-stats');
  const acEntries = Object.entries(byAircraft);
  if (acEntries.length > 0) {
    statsEl.classList.remove('hidden');
    statsEl.innerHTML = acEntries
      .map(([ac, mins]) => {
        const h = Math.floor(mins / 60);
        const m = mins % 60;
        return `<span class="pill" style="background:var(--surface-2); border-color:var(--border); color:var(--text-muted);">${escapeHtml(ac)}: <strong style="color:var(--text);">${h > 0 ? `${h}h ${m}m` : `${m}m`}</strong></span>`;
      })
      .join('');
  } else {
    statsEl.classList.add('hidden');
  }

  const q = logSearchQuery.trim().toLowerCase();
  const filtered = flightLogs.filter((e) => {
    if (logFilterAircraft !== 'all' && e.aircraft !== logFilterAircraft) return false;
    if (logFilterMode !== 'all' && e.mode !== logFilterMode) return false;
    if (q) {
      const modeLabel = e.mode === 'micro' ? 'microdrone' : OPERATION_MODES[e.mode] ? OPERATION_MODES[e.mode].name : e.mode;
      const haystack = `${e.date} ${e.site} ${e.aircraft} ${e.crew || ''} ${e.notes || ''} ${modeLabel}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  const totalMinutes = filtered.reduce((sum, entry) => sum + (Number(entry.duration) || 0), 0);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const timeLabel = hours > 0 ? `${hours}h ${mins}m` : `${mins} min`;
  document.getElementById('log-summary').textContent = `${filtered.length} ${filtered.length === 1 ? 'Flight' : 'Flights'} • ${timeLabel}`;
  document.getElementById('export-csv-btn').disabled = flightLogs.length === 0;

  const listEl = document.getElementById('log-list');
  renderLogAnalytics();
  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="subcard" style="text-align:center; font-size:12.5px; color:var(--text-faint); padding:22px;">${q || logFilterAircraft !== 'all' || logFilterMode !== 'all' ? 'No flights match your current search or filters.' : 'No flights logged yet.'}</div>`;
    return;
  }

  listEl.innerHTML = filtered
    .map((entry) => {
      const modeLabel = entry.mode === 'micro' ? 'Microdrone (< 250 g)' : OPERATION_MODES[entry.mode] ? OPERATION_MODES[entry.mode].name : entry.mode;
      const isEditing = editingLogId === entry.id;
      return `
        <article class="card row-start ${isEditing ? 'editing-highlight' : ''}" style="padding:14px 16px;">
          <div>
            <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:4px;">
              <span class="mono">${escapeHtml(entry.date)}</span>
              <span class="pill" style="padding:2px 8px; background:var(--surface-2); border-color:var(--border); color:var(--text-muted);">${escapeHtml(modeLabel)}</span>
              <span style="font-size:12px; color:var(--text-muted);">${escapeHtml(entry.duration)} min</span>
            </div>
            <strong style="font-size:14px;">${escapeHtml(entry.site)}</strong>
            <div style="font-size:12px; color:var(--text-muted); margin-top:2px;">
              ${escapeHtml(entry.aircraft)}${entry.crew ? ` • ${escapeHtml(entry.crew)}` : ''}${entry.batteryLabel ? ` • 🔋 ${escapeHtml(entry.batteryLabel)}` : ''}${entry.notes ? ` • ${escapeHtml(entry.notes)}` : ''}
            </div>
          </div>
          <div style="display:flex; gap:6px; flex-shrink:0;">
            <button type="button" data-edit-log-id="${escapeHtml(entry.id)}" class="edit-log-btn btn" style="padding:5px 10px;">Edit</button>
            <button type="button" data-log-id="${escapeHtml(entry.id)}" class="delete-log-btn btn btn-danger" style="padding:5px 10px;">Delete</button>
          </div>
        </article>
      `;
    })
    .join('');
}

function resetLogEditState() {
  editingLogId = null;
  const formCard = document.getElementById('log-form-card');
  const heading = document.getElementById('log-form-heading');
  const badge = document.getElementById('log-edit-badge');
  const cancelBtn = document.getElementById('log-cancel-edit-btn');
  const submitBtn = document.getElementById('log-submit-btn');
  if (formCard) formCard.classList.remove('editing-highlight');
  if (heading) heading.textContent = 'Log Completed Flight';
  if (badge) badge.classList.add('hidden');
  if (cancelBtn) cancelBtn.classList.add('hidden');
  if (submitBtn) submitBtn.textContent = 'Add Flight to Logbook';
}

function buildDomainBreakdownHtml() {
  const stats = {};
  activeQuestionList.forEach((realIdx) => {
    const d = QUIZ_QUESTIONS[realIdx].domain;
    if (!stats[d]) stats[d] = { total: 0, missed: 0 };
    stats[d].total += 1;
    if (missedIndices.includes(realIdx)) stats[d].missed += 1;
  });
  return Object.entries(stats)
    .map(([domain, s]) => {
      const right = s.total - s.missed;
      const pct = Math.round((right / s.total) * 100);
      const cls = pct >= 80 ? 'ok' : pct >= 60 ? 'warn' : 'danger';
      return `
        <div>
          <div class="row" style="font-size:12px; margin-bottom:4px;">
            <span>${domain}</span>
            <span class="mono">${right}/${s.total} (${pct}%)</span>
          </div>
          <div class="progress-track"><div class="progress-fill ${cls}" style="width:${pct}%;"></div></div>
        </div>
      `;
    })
    .join('');
}

let activeFrTab = 'checklist';
let oralCategory = 'all';
let oralDeckIndices = FR_ORAL_CARDS.map((_, i) => i);
let oralIndex = 0;
let oralRevealed = false;

function buildReviewerBriefScript() {
  const prof = getActiveProfile();
  const site = document.getElementById('site-name-input')?.value.trim() || '[Flying Site]';
  const coords = document.getElementById('site-coords-input')?.value.trim() || '[Lat, Lng]';
  const maxW = document.getElementById('calc-max-wind')?.value || '38';
  const stW = document.getElementById('calc-steady-wind')?.value || '14';
  const gstW = document.getElementById('calc-gust-wind')?.value || '22';
  const alt = document.getElementById('calc-altitude')?.value || '250';
  const apKm = document.getElementById('calc-airport-km')?.value || '6.5';
  const hpKm = document.getElementById('calc-heliport-km')?.value || '2.5';
  const modeLabel = selectedWeightClass === 'micro' ? 'Microdrone (< 250 g)' : OPERATION_MODES[selectedMode].name;
  const buf = typeof getActiveBufferMeters === 'function' ? getActiveBufferMeters().label : '30 m (100 ft)';
  const tw = document.getElementById('solar-twilight')?.textContent || 'verify local twilight';
  const pilot = pilotProfile.name || '[Your Name]';
  const cert = pilotProfile.cert ? `TC Cert ${pilotProfile.cert}` : '[TC Cert / Exam Ref]';
  const atc = atcPhone || '[Local ATC / FIC 1-866-992-7433]';

  const script = [
    `1. CREW & DOCS (CAR 901.19 / 901.30):`,
    `   “I’m ${pilot} (${cert}), rested, fit for duty, >12h alcohol-free, unimpaired.`,
    `   My photo ID, registration certificate, operating manual, and checklists are on site.”`,
    ``,
    `2. AIRCRAFT & FAILSAFES:`,
    `   “Flying ${prof ? `${prof.name} (Reg: ${prof.reg || 'Micro'}, Decl: ${prof.decl || 'Verify'})` : 'RPAS'}.`,
    `   Airframe, props, zero frost/ice, warm batteries, and SD card inspected.`,
    `   RTH altitude is set above the tallest nearby obstacle; Low-Batt abort at 25–30%.”`,
    ``,
    `3. CAR 901.27 SITE SURVEY & WEATHER:`,
    `   “Site: ${site} (${coords}). Mode: ${modeLabel}.`,
    `   Nearest airport: ${apKm} km | Heliport: ${hpKm} km | Planned ceiling: ${alt} ft AGL.`,
    `   Wind: ${stW} km/h gusting ${gstW} km/h vs. ${maxW} km/h limit. No icing.`,
    `   Civil twilight: ${tw}. Bystander buffer: ${buf}.”`,
    ``,
    `4. EMERGENCIES & CALLOUTS:`,
    `   “My Emergency Landing Zone is clear. On manned traffic I yield, descend, and land.`,
    `   On lost link, RTH engages above obstacles. On flyaway toward controlled airspace,`,
    `   I call ATC immediately (${atc}). Announcing ‘Launching’ before liftoff.”`
  ].join('\n');
  return currentLang === 'fr' && window.RPASI18N?.translateBriefScript ? window.RPASI18N.translateBriefScript(script) : script;
}

function renderFlightReviewStats() {
  const allChecks = FLIGHT_REVIEW_GROUPS.flatMap((g) => g.items);
  const doneChecks = allChecks.filter((i) => reviewCheckedIds.has(i.id)).length;
  const doneOral = FR_ORAL_CARDS.filter((c) => frOralMasteredIds.has(c.id)).length;
  const doneMan = FR_MANEUVERS.filter((m) => frManeuversDoneIds.has(m.id)).length;
  const total = allChecks.length + FR_ORAL_CARDS.length + FR_MANEUVERS.length;
  const done = doneChecks + doneOral + doneMan;
  const pct = Math.round((done / total) * 100);

  const progEl = document.getElementById('review-prep-progress');
  const bar = document.getElementById('review-prep-bar');
  const sC = document.getElementById('fr-stat-checks');
  const sO = document.getElementById('fr-stat-oral');
  const sM = document.getElementById('fr-stat-maneuvers');
  if (progEl) progEl.textContent = `${pct}% Review Ready (${done} / ${total})`;
  if (bar) {
    bar.style.width = `${pct}%`;
    bar.className = `progress-fill ${pct === 100 ? 'ok' : pct >= 60 ? '' : 'warn'}`;
  }
  if (sC) sC.textContent = `${doneChecks} / ${allChecks.length}`;
  if (sO) sO.textContent = `${doneOral} / ${FR_ORAL_CARDS.length}`;
  if (sM) sM.textContent = `${doneMan} / ${FR_MANEUVERS.length}`;
}

function getFilteredOralIndices() {
  return oralDeckIndices.filter((i) => oralCategory === 'all' || FR_ORAL_CARDS[i].cat === oralCategory);
}

let oralAutoLoop = false;
let oralAutoTimerId = null;

function stopOralSpeech() {
  oralAutoLoop = false;
  if (oralAutoTimerId !== null) {
    clearTimeout(oralAutoTimerId);
    oralAutoTimerId = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch {}
  }
  document.getElementById('fr-oral-stop-btn')?.classList.add('hidden');
  const autoBtn = document.getElementById('fr-oral-auto-btn');
  if (autoBtn) autoBtn.textContent = 'Auto Audio';
}

function speakText(text, onDone) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    showToast('Voice readout is not supported in this browser.');
    stopOralSpeech();
    return;
  }
  try { window.speechSynthesis.cancel(); } catch {}
  const utter = new SpeechSynthesisUtterance(String(text || ''));
  utter.lang = currentLang === 'fr' ? 'fr-CA' : 'en-CA';
  const rateVal = Number(document.getElementById('fr-audio-speed')?.value) || 1;
  utter.rate = Math.max(0.75, Math.min(1.4, rateVal));
  utter.onend = () => { if (typeof onDone === 'function') onDone(); };
  utter.onerror = () => { stopOralSpeech(); };
  document.getElementById('fr-oral-stop-btn')?.classList.remove('hidden');
  window.speechSynthesis.speak(utter);
}

function runOralAutoStep() {
  if (!oralAutoLoop) return;
  const list = getFilteredOralIndices();
  if (!list.length) { stopOralSpeech(); return; }
  const card = FR_ORAL_CARDS[list[oralIndex]];
  oralRevealed = false;
  renderOralFlashcards();
  speakText(`Question. ${card.q}`, () => {
    if (!oralAutoLoop) return;
    oralAutoTimerId = setTimeout(() => {
      if (!oralAutoLoop) return;
      oralRevealed = true;
      renderOralFlashcards();
      speakText(`Answer. ${card.a}`, () => {
        if (!oralAutoLoop) return;
        oralAutoTimerId = setTimeout(() => {
          if (!oralAutoLoop) return;
          oralIndex = (oralIndex + 1) % list.length;
          runOralAutoStep();
        }, 1200);
      });
    }, 1800);
  });
}

function printFlightReviewScoreSheet() {
  const prof = getActiveProfile();
  const site = document.getElementById('site-name-input')?.value.trim() || 'Unspecified Site';
  const coords = document.getElementById('site-coords-input')?.value.trim() || 'Not recorded';
  const allChecks = FLIGHT_REVIEW_GROUPS.flatMap((g) => g.items);
  document.getElementById('print-sheet').innerHTML = `
    <h1>${currentLang === 'fr' ? 'Révision en vol SATP Avancé — Grille de compétences (TP 15395 / Norme 921.02)' : 'RPAS Advanced Flight Review — Competency Sheet (TP 15395 / Std 921.02)'}</h1>
    <p style="margin:0 0 10px; font-size:11.5px; color:#475569;">${currentLang === 'fr' ? 'Évaluation par compétences Réussite / À retravailler (sans échelle 1–4) • Généré le ' : 'Competency-based Pass / Needs Work evaluation (not a 1–4 numeric scale) • Generated '}${new Date().toLocaleString()} • RPAS.OPS</p>
    <h2>${currentLang === 'fr' ? 'Candidat, appareil et site d’évaluation' : 'Candidate, Aircraft &amp; Review Site'}</h2>
    <table>
      <tr><th>${currentLang === 'fr' ? 'Nom du candidat' : 'Candidate Name'}</th><td>${escapeHtml(pilotProfile.name || '______________________')}</td></tr>
      <tr><th>${currentLang === 'fr' ? 'Réf. examen / N° cert. TC' : 'TC Exam Ref / Cert #'}</th><td>${escapeHtml(pilotProfile.cert || '______________________')}</td></tr>
      <tr><th>${currentLang === 'fr' ? 'Appareil et n° imm. TC' : 'Aircraft &amp; TC Reg #'}</th><td>${escapeHtml(prof ? `${prof.name} (${prof.reg || 'Micro'}) • ${prof.decl || ''}` : '______________________')}</td></tr>
      <tr><th>${currentLang === 'fr' ? 'Site et coordonnées' : 'Review Site &amp; Coords'}</th><td>${escapeHtml(site)} (${escapeHtml(coords)})</td></tr>
    </table>
    <h2>${currentLang === 'fr' ? '1. Sol, documents et préparation d’urgence' : '1. Ground, Documents &amp; Emergency Readiness'}</h2>
    <table>
      ${allChecks.map((it) => `<tr><th style="width:18%;">${currentLang === 'fr' ? '[ ] Réussi &nbsp; [ ] Reprise' : '[ ] Pass &nbsp; [ ] Retry'}</th><td><strong>${escapeHtml(window.RPASI18N ? window.RPASI18N.translateString(it.label, currentLang) : it.label)}</strong> — ${escapeHtml(window.RPASI18N ? window.RPASI18N.translateString(it.detail, currentLang) : it.detail)}</td></tr>`).join('')}
    </table>
    <h2>${currentLang === 'fr' ? '2. Manœuvres pratiques en vol (Norme 921.02)' : '2. Practical Flight Maneuvers (Std 921.02)'}</h2>
    <table>
      ${FR_MANEUVERS.map((m) => `<tr><th style="width:18%;">${currentLang === 'fr' ? '[ ] Réussi &nbsp; [ ] Reprise' : '[ ] Pass &nbsp; [ ] Retry'}</th><td><strong>${escapeHtml(window.RPASI18N ? window.RPASI18N.translateString(m.title, currentLang) : m.title)}</strong> — ${escapeHtml(window.RPASI18N ? window.RPASI18N.translateString(m.criteria, currentLang) : m.criteria)}</td></tr>`).join('')}
    </table>
    <h2>${currentLang === 'fr' ? '3. Notes du briefing oral et débriefing' : '3. Key Oral Briefing Notes &amp; Debrief'}</h2>
    <div style="border:1px solid #cbd5e1; height:76px; margin-top:6px; border-radius:4px;"></div>
    <p style="margin-top:16px; font-size:12px;">
      <strong>${currentLang === 'fr' ? 'Résultat global :' : 'Overall Result:'}</strong> &nbsp; ${currentLang === 'fr' ? '[ ] RÉUSSI &nbsp;&nbsp; [ ] REPRISE' : '[ ] PASS &nbsp;&nbsp; [ ] RETRY'} &nbsp;&nbsp;&nbsp;&nbsp;
      <strong>${currentLang === 'fr' ? 'Signature / n° évaluateur :' : 'Reviewer Signature / #:'}</strong> _______________________ &nbsp;&nbsp;
      <strong>Date :</strong> _____________
    </p>
  `;
  window.print();
}

function renderOralFlashcards() {
  const stage = document.getElementById('fr-oral-card');
  if (!stage) return;
  document.querySelectorAll('.oral-cat-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-oral-cat') === oralCategory);
  });
  const list = getFilteredOralIndices();
  if (list.length === 0) {
    stage.innerHTML = '<div style="font-size:12.5px; color:var(--text-muted);">No cards in this category.</div>';
    return;
  }
  if (oralIndex >= list.length) oralIndex = 0;
  if (oralIndex < 0) oralIndex = list.length - 1;
  const card = FR_ORAL_CARDS[list[oralIndex]];
  const mastered = frOralMasteredIds.has(card.id);

  stage.innerHTML = `
    <div class="row">
      <span class="mono">${escapeHtml(card.cat)} • Card ${oralIndex + 1} / ${list.length}</span>
      <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
        <button id="fr-oral-speak-q" type="button" class="btn" style="padding:3px 9px; font-size:11px;">Speak Q</button>
        ${oralRevealed ? '<button id="fr-oral-speak-a" type="button" class="btn" style="padding:3px 9px; font-size:11px;">Speak A</button>' : ''}
        <span class="pill ${mastered ? 'pill-ok' : 'pill-warn'}" style="padding:2px 9px; font-size:11px;">${mastered ? 'Confident' : 'Practice'}</span>
      </div>
    </div>
    <p class="flashcard-question">${escapeHtml(card.q)}</p>
    ${
      oralRevealed
        ? `<div class="flashcard-answer ${mastered ? 'mastered' : ''}"><div class="label-caps" style="margin-bottom:4px; color:${mastered ? 'var(--ok)' : 'var(--accent)'};">Model Reviewer Answer</div>${escapeHtml(card.a)}</div>`
        : `<button id="fr-oral-reveal-btn" type="button" class="btn btn-primary" style="align-self:flex-start;">Show Model Answer</button>`
    }
    <div class="row" style="padding-top:6px; border-top:1px solid var(--border);">
      <div style="display:flex; gap:6px;">
        <button id="fr-oral-prev" type="button" class="btn">Prev</button>
        <button id="fr-oral-next" type="button" class="btn">Next</button>
      </div>
      <button id="fr-oral-master-btn" type="button" class="btn ${mastered ? 'btn-ok' : ''}">${mastered ? '✓ Marked Confident' : 'Mark Confident'}</button>
    </div>
  `;
}

function renderManeuvers() {
  const listEl = document.getElementById('fr-maneuvers-list');
  if (!listEl) return;
  listEl.innerHTML = FR_MANEUVERS.map((m) => {
    const done = frManeuversDoneIds.has(m.id);
    return `
      <article class="card maneuver-card ${done ? 'practiced' : ''}">
        <div class="row">
          <h2 style="font-size:14.5px;">${escapeHtml(m.title)}</h2>
          <button type="button" data-maneuver-id="${escapeHtml(m.id)}" aria-pressed="${done}" class="maneuver-toggle-btn btn ${done ? 'btn-ok' : ''}" style="padding:5px 10px; font-size:11.5px;">
            ${done ? '✓ Practiced' : 'Mark Practiced'}
          </button>
        </div>
        <div class="maneuver-diagram">${m.svg}</div>
        <div style="font-size:12.5px; color:var(--text-muted);"><strong style="color:var(--text);">Goal:</strong> ${escapeHtml(m.goal)}</div>
        <div class="maneuver-callout">Callout: ${escapeHtml(m.callout)}</div>
        <div style="font-size:12px; color:var(--text-muted);"><strong style="color:var(--text);">Pass Criteria (Std 921.02):</strong> ${escapeHtml(m.criteria)}</div>
      </article>
    `;
  }).join('');
}

function renderFlightReviewPrep() {
  renderFlightReviewStats();

  document.querySelectorAll('.fr-subtab-btn').forEach((b) => {
    const isAct = b.getAttribute('data-fr-tab') === activeFrTab;
    b.classList.toggle('active', isAct);
    b.setAttribute('aria-selected', String(isAct));
  });
  document.querySelectorAll('.fr-panel').forEach((p) => {
    p.classList.toggle('hidden', p.id !== 'fr-panel-' + activeFrTab);
  });

  document.getElementById('review-prep-list').innerHTML = FLIGHT_REVIEW_GROUPS.map(
    (group) => `
      <section class="card">
        <h2 style="margin-bottom:12px;">${escapeHtml(group.title)}</h2>
        <div class="stack-sm">
          ${group.items
            .map((item) => {
              const isChecked = reviewCheckedIds.has(item.id);
              return `
                <button type="button" role="checkbox" aria-checked="${isChecked}" data-review-id="${escapeHtml(item.id)}" class="review-item check-item ${isChecked ? 'checked' : ''}">
                  <span class="check-box" aria-hidden="true">${isChecked ? '✓' : ''}</span>
                  <span>
                    <span class="check-title">${escapeHtml(item.label)}</span>
                    <span class="check-detail">${escapeHtml(item.detail)}</span>
                  </span>
                </button>
              `;
            })
            .join('')}
        </div>
      </section>
    `
  ).join('');

  renderOralFlashcards();
  renderManeuvers();
  const briefEl = document.getElementById('fr-brief-script');
  if (briefEl) briefEl.textContent = buildReviewerBriefScript();
  if (currentLang === 'fr' && typeof window.RPASI18N?.apply === 'function') {
    window.RPASI18N.apply('fr', document.getElementById('review-prep-subview'));
  }
}

function renderQuiz() {
  document.getElementById('quiz-mode-quick').classList.toggle('active', quizFormat === 'quick');
  document.getElementById('quiz-mode-exam').classList.toggle('active', quizFormat === 'exam');
  document.getElementById('quiz-mode-complex')?.classList.toggle('active', quizFormat === 'complex');
  document.getElementById('quiz-mode-weak')?.classList.toggle('active', quizFormat === 'weak');
  document.getElementById('quiz-mode-review').classList.toggle('active', quizFormat === 'review');
  renderSpacedRepStats();

  const quizSub = document.getElementById('quiz-subview');
  const revSub = document.getElementById('review-prep-subview');
  if (quizFormat === 'review') {
    quizSub.classList.add('hidden');
    revSub.classList.remove('hidden');
    renderFlightReviewPrep();
    return;
  }
  quizSub.classList.remove('hidden');
  revSub.classList.add('hidden');

  const totalActive = activeQuestionList.length;
  const isExam = quizFormat === 'exam' && !isReviewMode;
  const statusLabel = document.getElementById('quiz-status-label');
  const scoreEl = document.getElementById('quiz-score');
  const timerEl = document.getElementById('quiz-timer');
  const navGrid = document.getElementById('exam-nav-grid');

  if (isExam) {
    statusLabel.textContent = 'Full Mock Exam (50 Qs) • 60:00 Limit';
    if (quizSubmitted) {
      scoreEl.textContent = `Final Score: ${quizScore} / ${totalActive}`;
      timerEl.classList.add('hidden');
      navGrid.classList.add('hidden');
    } else {
      const answeredCount = Object.keys(examAnswers).length;
      scoreEl.textContent = `Answered: ${answeredCount} / ${totalActive}`;
      timerEl.textContent = formatTimer(Math.max(0, examSecondsLeft));
      timerEl.classList.remove('hidden');
      navGrid.classList.remove('hidden');
      navGrid.innerHTML = activeQuestionList
        .map((_, idx) => {
          const cls = ['q-cell', examAnswers[idx] !== undefined ? 'answered' : '', flaggedIndices.has(idx) ? 'flagged' : '', idx === quizIndex ? 'current' : ''].filter(Boolean).join(' ');
          return `<button type="button" data-jump-idx="${idx}" class="${cls}">${idx + 1}</button>`;
        })
        .join('');
    }
  } else {
    statusLabel.textContent = isReviewMode
      ? 'Targeted Review • Instant Feedback'
      : quizFormat === 'complex'
        ? `Level 1 Complex (BVLOS) • ${totalActive} Qs`
        : quizFormat === 'weak'
          ? `Weak Spots (Spaced Repetition) • ${totalActive} ${totalActive === 1 ? 'Q' : 'Qs'}`
          : 'Quick 10 • Instant Feedback';
    scoreEl.textContent = `Score: ${quizScore} / ${totalActive}`;
    timerEl.classList.add('hidden');
    navGrid.classList.add('hidden');
  }

  document.getElementById('quiz-mode-pill').classList.toggle('hidden', !isReviewMode);

  const card = document.getElementById('quiz-card');
  if (quizIndex >= totalActive) {
    const pct = totalActive > 0 ? Math.round((quizScore / totalActive) * 100) : 0;
    const passed = pct >= 80;
    const answerMap = quizFormat === 'exam' && !isReviewMode ? examAnswers : quickAnswers;
    const reviewHtml = activeQuestionList
      .map((realIdx, i) => {
        const item = QUIZ_QUESTIONS[realIdx];
        const chosen = answerMap[i];
        const ok = chosen === item.correctIndex;
        const chosenText = chosen !== undefined ? item.options[chosen] : 'Unanswered';
        return `
          <div class="exam-review-item ${ok ? 'ok' : 'wrong'}">
            <div class="row" style="margin-bottom:4px;">
              <span class="mono">Q${i + 1} • ${escapeHtml(item.domain)}</span>
              <span style="font-weight:700; color:${ok ? 'var(--ok)' : 'var(--danger)'};">${ok ? '✓ Correct' : '✕ Missed'}</span>
            </div>
            <div style="font-weight:600; margin-bottom:4px;">${escapeHtml(item.question)}</div>
            <div style="color:var(--text-muted);">Your answer: <strong style="color:${ok ? 'var(--ok)' : 'var(--danger)'};">${escapeHtml(chosenText)}</strong></div>
            ${!ok ? `<div style="color:var(--ok);">Correct: <strong>${escapeHtml(item.options[item.correctIndex])}</strong></div>` : ''}
            <div style="color:var(--text-muted); margin-top:4px;">${escapeHtml(item.explanation)}</div>
          </div>
        `;
      })
      .join('');
    card.innerHTML = `
      <div style="text-align:center; padding:8px 0 14px;">
        <span class="pill ${passed ? 'pill-ok' : 'pill-warn'}">${passed ? 'PASS (≥ 80%)' : 'REVIEW NEEDED (< 80%)'}</span>
        <h2 style="font-size:22px; margin:12px 0 6px;">${quizScore} / ${totalActive} Correct (${pct}%)</h2>
        <p class="subtitle">${passed ? 'Solid grasp of TP 15263E Small Advanced Operations.' : 'Review your weak domains below and drill the missed items.'}</p>
        <div style="margin-top:16px; display:flex; flex-wrap:wrap; justify-content:center; gap:10px;">
          ${missedIndices.length > 0 ? `<button id="quiz-review-missed" type="button" class="btn" style="background:var(--warn-soft); color:var(--warn); border-color:var(--warn-border);">Review Missed (${missedIndices.length})</button>` : ''}
          <button id="quiz-finish-restart" type="button" class="btn btn-primary">New ${quizFormat === 'exam' ? '50-Q Exam' : quizFormat === 'complex' ? 'L1 Complex' : quizFormat === 'weak' ? 'Weak Spots' : 'Quick 10'}</button>
        </div>
      </div>
      <div class="subcard stack-sm" style="margin-top:10px;">
        <span class="label-caps">TP 15263E Domain Breakdown</span>
        ${buildDomainBreakdownHtml()}
      </div>
      <details class="subcard card-details" style="margin-top:10px;">
        <summary><span class="label-caps">Answer Key &amp; Explanations (${totalActive} Questions)</span></summary>
        <div class="stack-sm" style="margin-top:10px;">${reviewHtml}</div>
      </details>
    `;
    return;
  }

  const q = QUIZ_QUESTIONS[activeQuestionList[quizIndex]];

  if (isExam) {
    const chosen = examAnswers[quizIndex];
    const isFlagged = flaggedIndices.has(quizIndex);
    const unansweredCount = totalActive - Object.keys(examAnswers).length;
    card.innerHTML = `
      <div class="row" style="margin-bottom:10px;">
        <span class="mono">${escapeHtml(q.tag)}</span>
        <div style="display:flex; align-items:center; gap:8px;">
          <span style="font-size:12px; color:var(--text-muted);">Question ${quizIndex + 1} of ${totalActive}</span>
          <button id="exam-flag-btn" type="button" class="btn" style="padding:4px 9px; font-size:11px; ${isFlagged ? 'background:var(--warn-soft); color:var(--warn); border-color:var(--warn-border);' : ''}">
            ${isFlagged ? 'Flagged' : 'Flag'}
          </button>
        </div>
      </div>
      <h2 style="font-size:16px; line-height:1.4; margin-bottom:14px;">${escapeHtml(q.question)}</h2>
      <div class="stack-sm">
        ${q.options.map((opt, idx) => `<button type="button" data-opt-index="${idx}" class="quiz-opt ${chosen === idx ? 'selected' : ''}">${escapeHtml(opt)}</button>`).join('')}
      </div>
      ${
        examSubmitConfirmOpen
          ? `
            <div class="subcard row" style="margin-top:14px; border-color:var(--warn-border); background:var(--warn-soft);">
              <span style="font-size:12px; color:var(--warn); font-weight:600;">${unansweredCount} question${unansweredCount === 1 ? '' : 's'} still unanswered. Submit exam now?</span>
              <div style="display:flex; gap:6px;">
                <button id="exam-confirm-submit-btn" type="button" class="btn btn-primary" style="padding:5px 10px;">Confirm Submit</button>
                <button id="exam-cancel-submit-btn" type="button" class="btn" style="padding:5px 10px;">Keep Reviewing</button>
              </div>
            </div>
          `
          : ''
      }
      <div class="row" style="margin-top:16px;">
        <button id="exam-prev-btn" type="button" class="btn" ${quizIndex === 0 ? 'disabled' : ''}>Previous</button>
        <div style="display:flex; gap:8px;">
          ${quizIndex + 1 < totalActive ? '<button id="exam-next-btn" type="button" class="btn btn-primary">Next</button>' : ''}
          <button id="exam-submit-btn" type="button" class="btn ${quizIndex + 1 === totalActive ? 'btn-primary' : ''}">Submit Exam</button>
        </div>
      </div>
    `;
    return;
  }

  const answered = selectedOption !== null;
  const isCorrect = selectedOption === q.correctIndex;

  card.innerHTML = `
    <div class="row" style="margin-bottom:10px;">
      <span class="mono">${escapeHtml(q.tag)}</span>
      <span style="font-size:12px; color:var(--text-muted);">Question ${quizIndex + 1} of ${totalActive}</span>
    </div>
    <h2 style="font-size:16px; line-height:1.4; margin-bottom:14px;">${escapeHtml(q.question)}</h2>
    <div class="stack-sm">
      ${q.options
        .map((opt, idx) => {
          let cls = 'quiz-opt';
          if (answered) {
            if (idx === q.correctIndex) cls += ' correct';
            else if (idx === selectedOption) cls += ' wrong';
            else cls += ' dim';
          }
          return `<button type="button" data-opt-index="${idx}" ${answered ? 'disabled' : ''} class="${cls}">${escapeHtml(opt)}</button>`;
        })
        .join('')}
    </div>
    ${
      answered
        ? `
          <div class="subcard" style="margin-top:14px; border-color:${isCorrect ? 'var(--ok-border)' : 'var(--warn-border)'}; background:${isCorrect ? 'var(--ok-soft)' : 'var(--warn-soft)'};">
            <div class="label-caps" style="color:${isCorrect ? 'var(--ok)' : 'var(--warn)'}; margin-bottom:4px;">${isCorrect ? 'Correct' : 'Not Quite'}</div>
            <div style="font-size:12.5px;">${q.explanation}</div>
          </div>
          <div style="margin-top:14px; display:flex; justify-content:flex-end;">
            <button id="quiz-next-btn" type="button" class="btn btn-primary">${quizIndex + 1 === totalActive ? 'See Results' : 'Next Question'}</button>
          </div>
        `
        : ''
    }
  `;
}

function updateAtcCallBtn() {
  const btn = document.getElementById('atc-call-btn');
  if (!btn) return;
  const digits = atcPhone.replace(/[^+\d]/g, '');
  if (digits.replace(/\+/g, '').length >= 7) {
    btn.href = `tel:${digits}`;
    btn.classList.remove('hidden');
  } else {
    btn.href = '#';
    btn.classList.add('hidden');
  }
}

function renderEmergency() {
  document.getElementById('atc-phone-input').value = atcPhone;
  updateAtcCallBtn();
  document.getElementById('emergency-list').innerHTML = EMERGENCY_PROCEDURES.map(
    (proc) => `
      <section class="subcard">
        <div class="label-caps" style="color:var(--danger); margin-bottom:6px;">${proc.title}</div>
        <ol style="margin:0; padding-left:18px; font-size:12.5px; color:var(--text-muted); display:flex; flex-direction:column; gap:4px;">
          ${proc.steps.map((step) => `<li>${step}</li>`).join('')}
        </ol>
      </section>
    `
  ).join('');
}

function buildAndPrintSurvey() {
  const prof = getActiveProfile();
  const allItems = [...getActiveGroups().flatMap((g) => g.items), ...customChecks];
  const siteName = document.getElementById('site-name-input').value.trim() || 'Unspecified Site';
  const coords = document.getElementById('site-coords-input').value.trim() || 'Not recorded';
  const verdict = document.getElementById('site-verdict-badge').textContent;
  const windText = document.getElementById('wind-load-text').textContent;
  const alt = document.getElementById('calc-altitude').value;
  const metar = document.getElementById('metar-input').value.trim() || 'None entered';

  const riskTotal = Object.values(riskScores).reduce((s, v) => s + (Number(v) || 1), 0);
  const riskLevel = riskTotal >= 12 ? 'HIGH' : riskTotal >= 8 ? 'MODERATE' : 'LOW';
  const daText = document.getElementById('perf-da-val') ? document.getElementById('perf-da-val').textContent : 'N/A';
  const lipoText = document.getElementById('perf-lipo-val') ? document.getElementById('perf-lipo-val').textContent : 'N/A';
  const airportKm = document.getElementById('calc-airport-km')?.value || 'N/A';
  const heliportKm = document.getElementById('calc-heliport-km')?.value || 'N/A';
  const nearMil = document.getElementById('calc-military')?.checked ? 'YES — DND Permission & SFOC Required' : 'No (> 5.6 km)';
  const bufInfo = typeof getActiveBufferMeters === 'function' ? getActiveBufferMeters().label : '30 m (100 ft)';

  document.getElementById('print-sheet').innerHTML = `
    <h1>RPAS Site Survey &amp; Pre-Flight Record (CAR 901.27)</h1>
    <p style="margin:0 0 12px; font-size:12px; color:#475569;">Generated ${new Date().toLocaleString()} • RPAS.OPS • Retain flight records ≥ 12 mos (CAR 901.48)</p>
    <h2>1. Pilot, Crew &amp; Aircraft Details</h2>
    <table>
      <tr><th>Pilot-in-Command</th><td>${escapeHtml(pilotProfile.name || 'Not recorded')}${pilotProfile.cert ? ` • TC Cert: ${escapeHtml(pilotProfile.cert)}` : ''}${pilotProfile.roca ? ` • ROC-A: ${escapeHtml(pilotProfile.roca)}` : ''}</td></tr>
      <tr><th>Pilot Phone / Insurance</th><td>${escapeHtml(pilotProfile.phone || 'Not recorded')}${pilotProfile.insurance ? ` • Policy: ${escapeHtml(pilotProfile.insurance)}` : ''}</td></tr>
      <tr><th>Site / Boundaries</th><td>${escapeHtml(siteName)} (${escapeHtml(coords)})</td></tr>
      <tr><th>Aircraft &amp; Reg #</th><td>${escapeHtml(prof ? `${prof.name} (${prof.reg})` : 'N/A')}</td></tr>
      <tr><th>Weight Class / Mode</th><td>${escapeHtml(WEIGHT_CLASSES[selectedWeightClass].label)} • ${selectedWeightClass === 'micro' ? 'Microdrone (<250g)' : escapeHtml(OPERATION_MODES[selectedMode].name)}</td></tr>
      <tr><th>ATC / Tower Contact</th><td>${escapeHtml(atcPhone || 'Not recorded')}</td></tr>
    </table>
    <h2>2. CAR 901.27 Airspace, Aerodromes, Bystanders &amp; Weather</h2>
    <table>
      <tr><th>Site Verdict &amp; Risk</th><td><strong>${escapeHtml(verdict)}</strong> • Operational Risk: <strong>${riskLevel} (${riskTotal}/15)</strong></td></tr>
      <tr><th>Aerodrome Proximity</th><td>Nearest Airport: ${escapeHtml(airportKm)} km • Nearest Heliport: ${escapeHtml(heliportKm)} km • Military &lt; 5.6 km: ${nearMil}</td></tr>
      <tr><th>Bystander Buffer &amp; Alt</th><td>Horizontal Buffer: ${escapeHtml(bufInfo)} • Planned Altitude: ${escapeHtml(alt)} ft AGL</td></tr>
      <tr><th>Wind Load / Perf</th><td>${escapeHtml(windText)} • DA: ${escapeHtml(daText)} • LiPo: ${escapeHtml(lipoText)}</td></tr>
      <tr><th>Raw METAR</th><td>${escapeHtml(metar)}</td></tr>
    </table>
    <h2>3. Pre-Flight Checklist Verification</h2>
    <table>
      ${allItems
        .map((item) => `<tr><th>${checkedIds.has(item.id) ? '[PASS]' : '[OPEN]'}</th><td><strong>${escapeHtml(item.label)}</strong>${item.detail ? ` — ${escapeHtml(item.detail)}` : ''}</td></tr>`)
        .join('')}
    </table>
    <p style="margin-top:18px; font-size:12px;"><strong>PIC Sign-Off:</strong> ______________________________ &nbsp;&nbsp; <strong>Date / UTC:</strong> ________________________</p>
  `;
  window.print();
}

function render() {
  applyTheme();
  const views = {
    checklist: document.getElementById('view-checklist'),
    site: document.getElementById('view-site'),
    logbook: document.getElementById('view-logbook'),
    quiz: document.getElementById('view-quiz')
  };
  Object.entries(views).forEach(([key, el]) => el.classList.toggle('hidden', key !== activeTab));
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    const isCurrent = btn.getAttribute('data-tab') === activeTab;
    btn.classList.toggle('active', isCurrent);
    btn.setAttribute('aria-selected', String(isCurrent));
  });

  renderRecency();
  renderAircraftBar();
  renderProfilesModal();
  renderChecklist();
  renderSiteCalculator();
  renderLogbook();
  renderQuiz();
  renderEmergency();
}

// 4. EVENTS
document.getElementById('theme-toggle-btn').addEventListener('click', () => {
  const order = ['dark', 'light', 'nvg'];
  currentTheme = order[(order.indexOf(currentTheme) + 1) % order.length];
  saveState();
  applyTheme();
  const names = { dark: 'Dark', light: 'Daylight', nvg: 'Red Cockpit (Night Ops)' };
  showToast(`Theme: ${names[currentTheme]}`);
});

document.querySelectorAll('.print-survey-btn').forEach((btn) => btn.addEventListener('click', buildAndPrintSurvey));

// Status Badge Quick Jump
document.getElementById('status-badge').addEventListener('click', (e) => {
  const target = e.currentTarget.dataset.blockerTarget;
  if (target === 'site') {
    activeTab = 'site';
    render();
  } else if (target === 'recency') {
    openModal(document.getElementById('profiles-modal'));
  } else if (activeTab !== 'checklist') {
    activeTab = 'checklist';
    render();
  }
});

// Flight Timer Bridge (timestamp-based, drift-free across screen lock & reload)
document.getElementById('timer-toggle-btn').addEventListener('click', () => {
  if (flightStartedAt !== null) {
    flightAccumulatedMs += Math.max(0, Date.now() - flightStartedAt);
    flightStartedAt = null;
    if (flightTimerId !== null) { clearInterval(flightTimerId); flightTimerId = null; }
  } else {
    flightStartedAt = Date.now();
    startFlightTimerLoop();
  }
  saveState();
  renderFlightTimerDisplay();
});

document.getElementById('timer-reset-btn').addEventListener('click', () => {
  if (flightTimerId !== null) { clearInterval(flightTimerId); flightTimerId = null; }
  flightAccumulatedMs = 0;
  flightStartedAt = null;
  saveState();
  renderFlightTimerDisplay();
});

document.getElementById('timer-log-btn').addEventListener('click', () => {
  const totalSecs = getFlightElapsedSeconds();
  if (flightStartedAt !== null) {
    flightAccumulatedMs += Math.max(0, Date.now() - flightStartedAt);
    flightStartedAt = null;
    if (flightTimerId !== null) { clearInterval(flightTimerId); flightTimerId = null; }
    saveState();
    renderFlightTimerDisplay();
  }
  resetLogEditState();
  document.getElementById('log-duration').value = Math.max(1, Math.ceil(totalSecs / 60));
  const siteVal = document.getElementById('site-name-input').value.trim();
  if (siteVal) document.getElementById('log-site').value = siteVal;
  syncActiveProfileToForms();
  activeTab = 'logbook';
  render();
  document.getElementById('log-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Custom Checks
document.getElementById('custom-check-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('custom-check-label');
  const label = input.value.trim();
  if (!label) return;
  customChecks.push({ id: 'custom-' + Date.now(), label, detail: '' });
  input.value = '';
  saveState();
  renderChecklist();
});

document.getElementById('custom-checks-list').addEventListener('click', (e) => {
  const del = e.target.closest('.del-custom-btn');
  if (del) {
    const id = del.getAttribute('data-del-custom');
    customChecks = customChecks.filter((c) => c.id !== id);
    checkedIds.delete(id);
    saveState();
    renderChecklist();
    return;
  }
  const item = e.target.closest('.checklist-item');
  if (item) {
    const id = item.getAttribute('data-item-id');
    if (checkedIds.has(id)) checkedIds.delete(id);
    else checkedIds.add(id);
    saveState();
    renderChecklist();
  }
});

// GPS, Live Weather & 6-Hour Hourly Forecast (Open-Meteo HTTPS)
let latestForecastHours = [];

function renderForecastStrip() {
  const grid = document.getElementById('forecast-grid');
  if (!grid) return;
  if (!latestForecastHours.length) return;
  const maxWind = Math.max(1, Number(document.getElementById('calc-max-wind')?.value) || 38);
  grid.innerHTML = latestForecastHours
    .map((h) => {
      const pct = Math.round((h.gust / maxWind) * 100);
      const cls = pct > 100 ? 'danger' : pct >= 75 ? 'warn' : '';
      return `
        <div class="fc-card ${cls}">
          <span class="fc-time">${escapeHtml(h.time)}</span>
          <span class="fc-gust">${h.gust} km/h</span>
          <span class="fc-meta">Avg ${h.wind} • ${h.temp}°C</span>
          <span class="fc-meta">${h.precip}% precip</span>
        </div>
      `;
    })
    .join('');
}

function fetchLiveWeatherForCoords(lat, lng) {
  const status = document.getElementById('gps-status');
  status.classList.remove('hidden');
  status.textContent = currentLang === 'fr' ? 'Chargement de la météo et prévisions 6h (Open-Meteo)...' : 'Fetching live wind & 6h forecast from Open-Meteo...';
  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lng)}&current=temperature_2m,wind_speed_10m,wind_gusts_10m,wind_direction_10m&hourly=temperature_2m,wind_speed_10m,wind_gusts_10m,precipitation_probability&forecast_hours=7&timezone=auto&wind_speed_unit=kmh`)
    .then((r) => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then((data) => {
      const cur = data && data.current;
      if (!cur) throw new Error('No weather data');
      const steady = Math.round(Number(cur.wind_speed_10m) || 0);
      const gusts = Math.max(steady, Math.round(Number(cur.wind_gusts_10m) || steady));
      const temp = cur.temperature_2m;
      const dir = cur.wind_direction_10m;
      document.getElementById('calc-steady-wind').value = steady;
      document.getElementById('calc-gust-wind').value = gusts;
      const dirEl = document.getElementById('calc-wind-dir');
      if (dirEl && dir !== undefined && dir !== null) dirEl.value = Math.round(Number(dir));
      const tempEl = document.getElementById('perf-temp');
      if (tempEl && temp !== undefined && temp !== null) {
        tempEl.value = Math.round(Number(temp));
        perfState.temp = Number(tempEl.value);
      }
      if (data.hourly && Array.isArray(data.hourly.time)) {
        latestForecastHours = data.hourly.time.slice(0, 6).map((t, i) => ({
          time: String(t).slice(11, 16) || `+${i}h`,
          wind: Math.round(Number(data.hourly.wind_speed_10m?.[i]) || 0),
          gust: Math.round(Number(data.hourly.wind_gusts_10m?.[i]) || 0),
          temp: Math.round(Number(data.hourly.temperature_2m?.[i]) || 0),
          precip: Math.round(Number(data.hourly.precipitation_probability?.[i]) || 0)
        }));
        renderForecastStrip();
      }
      captureSiteInputsToState();
      renderSiteCalculator();
      if (typeof renderPerformanceCalc === 'function') renderPerformanceCalc();
      status.textContent = `Live weather & 6h forecast applied: ${steady} km/h (gusts ${gusts} km/h) from ${dir}°, ${temp} °C.`;
    })
    .catch(() => {
      status.textContent = 'Offline or live weather unavailable — enter wind manually or paste a METAR below.';
    });
}

document.getElementById('forecast-fetch-btn')?.addEventListener('click', () => {
  document.getElementById('live-wx-btn')?.click();
});

document.getElementById('gps-btn').addEventListener('click', () => {
  const status = document.getElementById('gps-status');
  status.classList.remove('hidden');
  if (!navigator.geolocation) {
    status.textContent = 'Geolocation not supported; enter coordinates manually.';
    return;
  }
  status.textContent = 'Fetching GPS coordinates...';
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude.toFixed(5);
      const lng = pos.coords.longitude.toFixed(5);
      document.getElementById('site-coords-input').value = `${lat}, ${lng}`;
      captureSiteInputsToState();
      renderSolar();
      status.textContent = `GPS locked (±${Math.round(pos.coords.accuracy)} m).`;
    },
    () => {
      status.textContent = 'Location permission denied or unavailable; enter coordinates manually.';
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
});

document.getElementById('live-wx-btn').addEventListener('click', () => {
  const raw = document.getElementById('site-coords-input').value.trim();
  const parts = raw.split(',').map((s) => Number(s.trim()));
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    fetchLiveWeatherForCoords(parts[0], parts[1]);
    return;
  }
  const status = document.getElementById('gps-status');
  status.classList.remove('hidden');
  if (!navigator.geolocation) {
    status.textContent = 'Enter Lat, Lng coordinates first (e.g., 49.1747, -123.1516) to fetch live wind.';
    return;
  }
  status.textContent = 'Getting GPS for live wind...';
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude.toFixed(5);
      const lng = pos.coords.longitude.toFixed(5);
      document.getElementById('site-coords-input').value = `${lat}, ${lng}`;
      fetchLiveWeatherForCoords(lat, lng);
    },
    () => {
      status.textContent = 'Enter Lat, Lng coordinates (e.g., 49.1747, -123.1516) and tap Fetch Live Wind again.';
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
});

document.getElementById('copy-coords-btn').addEventListener('click', () => {
  const val = document.getElementById('site-coords-input').value.trim();
  if (!val) return;
  const status = document.getElementById('gps-status');
  status.classList.remove('hidden');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(val).then(() => { status.textContent = 'Coordinates copied to clipboard.'; }).catch(() => { status.textContent = 'Copy ready — select from field.'; });
  } else {
    const input = document.getElementById('site-coords-input');
    input.select();
    document.execCommand('copy');
    status.textContent = 'Coordinates copied.';
  }
});

// METAR Decoder
function runMetarDecode() {
  const res = decodeMetar(document.getElementById('metar-input').value);
  const out = document.getElementById('metar-output');
  if (!res) { out.classList.add('hidden'); return; }
  out.classList.remove('hidden');
  out.innerHTML = `
    <div class="subcard"><span class="label-caps" style="display:block;">Station / UTC</span><strong>${escapeHtml(res.station)} • ${escapeHtml(res.timeTok)}</strong></div>
    <div class="subcard"><span class="label-caps" style="display:block;">Wind</span><strong>${escapeHtml(res.windStr)}</strong></div>
    <div class="subcard"><span class="label-caps" style="display:block;">Visibility / Wx</span><strong style="${res.hasIcingWx ? 'color:var(--danger);' : ''}">${escapeHtml(res.visTok)} • ${escapeHtml(res.wxDecoded)}</strong></div>
    <div class="subcard"><span class="label-caps" style="display:block;">Clouds / Ceiling</span><strong>${escapeHtml(res.clouds)}</strong></div>
    <div class="subcard"><span class="label-caps" style="display:block;">Temp / Dewpoint</span><strong style="${res.spreadRisk ? 'color:var(--warn);' : ''}">${escapeHtml(res.tempStr)}</strong></div>
    <div class="subcard"><span class="label-caps" style="display:block;">Altimeter</span><strong>${escapeHtml(res.altStr)}</strong></div>
  `;
  let updated = false;
  if (res.steadyKmh !== null) {
    document.getElementById('calc-steady-wind').value = res.steadyKmh;
    document.getElementById('calc-gust-wind').value = res.gustKmh;
    updated = true;
  }
  if (res.windDirDeg !== null) {
    const dirEl = document.getElementById('calc-wind-dir');
    if (dirEl) dirEl.value = res.windDirDeg;
    updated = true;
  }
  if (res.tempC !== null) {
    const tempEl = document.getElementById('perf-temp');
    if (tempEl) { tempEl.value = res.tempC; perfState.temp = res.tempC; }
  }
  if (res.altInHg !== null) {
    const altEl = document.getElementById('perf-altim');
    if (altEl) { altEl.value = res.altInHg.toFixed(2); perfState.altim = res.altInHg; }
  }
  if (res.hasIcingWx) {
    document.getElementById('calc-icing').checked = true;
    updated = true;
    showToast('Icing weather detected in METAR — Icing alert enabled.');
  }
  if (updated) {
    captureSiteInputsToState();
    renderSiteCalculator();
  }
  if (typeof renderPerformanceCalc === 'function') renderPerformanceCalc();
}

document.getElementById('metar-decode-btn').addEventListener('click', runMetarDecode);
document.getElementById('metar-sample-cyvr').addEventListener('click', () => {
  document.getElementById('metar-input').value = 'METAR CYVR 201800Z 29012G20KT 15SM FEW035 SCT080 09/05 A3004';
  runMetarDecode();
});
document.getElementById('metar-sample-cyyz').addEventListener('click', () => {
  document.getElementById('metar-input').value = 'METAR CYYZ 201800Z 24016G26KT 6SM -RA BKN022 OVC040 04/02 A2978';
  runMetarDecode();
});

document.getElementById('active-aircraft-select').addEventListener('change', (e) => {
  if (e.target.value === '__browse_catalog__') {
    e.target.value = activeProfileId;
    const acTab = document.querySelector('.fleet-tab-btn[data-fleet-tab="aircraft"]');
    if (acTab) acTab.click();
    openModal(document.getElementById('profiles-modal'));
    setTimeout(() => document.getElementById('preset-search-input')?.focus(), 50);
    return;
  }
  activeProfileId = e.target.value;
  syncActiveProfileToForms();
  saveState();
  render();
});

document.getElementById('weight-buttons').addEventListener('click', (e) => {
  const btn = e.target.closest('.weight-btn');
  if (!btn) return;
  selectedWeightClass = btn.getAttribute('data-weight-id');
  saveState();
  render();
});

const primaryTabs = Array.from(document.querySelectorAll('.tab-btn'));
primaryTabs.forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    activeTab = btn.getAttribute('data-tab');
    render();
  });
  btn.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + primaryTabs.length) % primaryTabs.length;
    activeTab = primaryTabs[nextIdx].getAttribute('data-tab');
    render();
    primaryTabs[nextIdx].focus();
  });
});

document.getElementById('site-name-input').addEventListener('input', captureSiteInputsToState);
document.getElementById('site-coords-input').addEventListener('input', () => {
  captureSiteInputsToState();
  renderSolar();
  if (typeof renderMissionMap === 'function') renderMissionMap();
});

document.querySelectorAll('.site-input').forEach((el) => {
  const handler = () => {
    captureSiteInputsToState();
    renderSiteCalculator();
  };
  el.addEventListener('input', handler);
  el.addEventListener('change', handler);
});

document.getElementById('mode-buttons').addEventListener('click', (e) => {
  const btn = e.target.closest('.mode-btn');
  if (!btn) return;
  selectedMode = btn.getAttribute('data-mode-id');
  saveState();
  render();
});

document.getElementById('checklist-container').addEventListener('click', (e) => {
  const btn = e.target.closest('.checklist-item');
  if (!btn) return;
  const id = btn.getAttribute('data-item-id');
  if (checkedIds.has(id)) checkedIds.delete(id);
  else checkedIds.add(id);
  saveState();
  render();
});

document.getElementById('reset-btn').addEventListener('click', () => {
  checkedIds.clear();
  saveState();
  render();
});

// Exam & Flight Review Prep Events
document.getElementById('quiz-mode-quick').addEventListener('click', () => startQuizSession('quick'));
document.getElementById('quiz-mode-exam').addEventListener('click', () => startQuizSession('exam'));
document.getElementById('quiz-mode-complex')?.addEventListener('click', () => startQuizSession('complex'));
document.getElementById('quiz-mode-weak')?.addEventListener('click', () => startQuizSession('weak'));
document.getElementById('quiz-mode-review').addEventListener('click', () => startQuizSession('review'));
document.getElementById('quiz-reset-btn').addEventListener('click', () => startQuizSession(quizFormat));

document.getElementById('review-prep-list').addEventListener('click', (e) => {
  const btn = e.target.closest('.review-item');
  if (!btn) return;
  const id = btn.getAttribute('data-review-id');
  if (reviewCheckedIds.has(id)) reviewCheckedIds.delete(id);
  else reviewCheckedIds.add(id);
  saveState();
  renderFlightReviewPrep();
});

document.getElementById('review-prep-reset').addEventListener('click', () => {
  stopOralSpeech();
  reviewCheckedIds.clear();
  frOralMasteredIds.clear();
  frManeuversDoneIds.clear();
  oralRevealed = false;
  saveState();
  renderFlightReviewPrep();
  showToast('Flight Review prep progress reset.');
});

// Flight Review Trainer Sub-Tabs, Flashcards, Maneuvers & Briefing Script
document.getElementById('fr-subtabs')?.addEventListener('click', (e) => {
  const btn = e.target.closest('.fr-subtab-btn');
  if (!btn) return;
  stopOralSpeech();
  activeFrTab = btn.getAttribute('data-fr-tab');
  renderFlightReviewPrep();
});

document.getElementById('fr-oral-filters')?.addEventListener('click', (e) => {
  const btn = e.target.closest('.oral-cat-btn');
  if (!btn) return;
  stopOralSpeech();
  oralCategory = btn.getAttribute('data-oral-cat');
  oralIndex = 0;
  oralRevealed = false;
  renderOralFlashcards();
});

document.getElementById('fr-oral-shuffle')?.addEventListener('click', () => {
  for (let i = oralDeckIndices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [oralDeckIndices[i], oralDeckIndices[j]] = [oralDeckIndices[j], oralDeckIndices[i]];
  }
  oralIndex = 0;
  oralRevealed = false;
  renderOralFlashcards();
  showToast('Oral Q&A deck shuffled.');
});

document.getElementById('fr-oral-card')?.addEventListener('click', (e) => {
  const list = getFilteredOralIndices();
  if (!list.length) return;
  const curCard = FR_ORAL_CARDS[list[oralIndex]];
  if (e.target.id === 'fr-oral-speak-q') {
    speakText(curCard.q);
  } else if (e.target.id === 'fr-oral-speak-a') {
    speakText(curCard.a);
  } else if (e.target.id === 'fr-oral-reveal-btn') {
    oralRevealed = true;
    renderOralFlashcards();
  } else if (e.target.id === 'fr-oral-prev') {
    stopOralSpeech();
    oralIndex = (oralIndex - 1 + list.length) % list.length;
    oralRevealed = false;
    renderOralFlashcards();
  } else if (e.target.id === 'fr-oral-next') {
    stopOralSpeech();
    oralIndex = (oralIndex + 1) % list.length;
    oralRevealed = false;
    renderOralFlashcards();
  } else if (e.target.id === 'fr-oral-master-btn') {
    if (frOralMasteredIds.has(curCard.id)) frOralMasteredIds.delete(curCard.id);
    else frOralMasteredIds.add(curCard.id);
    saveState();
    renderFlightReviewStats();
    renderOralFlashcards();
  }
});

document.getElementById('fr-oral-auto-btn')?.addEventListener('click', () => {
  if (oralAutoLoop) { stopOralSpeech(); return; }
  oralAutoLoop = true;
  const autoBtn = document.getElementById('fr-oral-auto-btn');
  if (autoBtn) autoBtn.textContent = 'Looping...';
  document.getElementById('fr-oral-stop-btn')?.classList.remove('hidden');
  runOralAutoStep();
});
document.getElementById('fr-oral-stop-btn')?.addEventListener('click', stopOralSpeech);
document.getElementById('fr-print-scoresheet-btn')?.addEventListener('click', printFlightReviewScoreSheet);
document.getElementById('fr-brief-print-sheet')?.addEventListener('click', printFlightReviewScoreSheet);

document.getElementById('fr-maneuvers-list')?.addEventListener('click', (e) => {
  const btn = e.target.closest('.maneuver-toggle-btn');
  if (!btn) return;
  const id = btn.getAttribute('data-maneuver-id');
  if (frManeuversDoneIds.has(id)) frManeuversDoneIds.delete(id);
  else frManeuversDoneIds.add(id);
  saveState();
  renderFlightReviewStats();
  renderManeuvers();
});

document.getElementById('fr-brief-copy')?.addEventListener('click', () => {
  const text = buildReviewerBriefScript();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast('60-second briefing script copied.')).catch(() => showToast('Could not copy automatically.'));
  }
});
document.getElementById('fr-brief-print')?.addEventListener('click', buildAndPrintSurvey);

// Mission Log Analytics (Wave 5)
function renderLogAnalytics() {
  if (!Core.computeLogAnalytics) return;
  const an = Core.computeLogAnalytics(flightLogs, maintenanceLogs, new Date());
  const fEl = document.getElementById('an-total-flights');
  const hEl = document.getElementById('an-total-hours');
  const r90El = document.getElementById('an-last90');
  const peakEl = document.getElementById('an-peak-label');
  const chartEl = document.getElementById('an-monthly-chart');
  const modeEl = document.getElementById('an-mode-pills');
  const retEl = document.getElementById('an-retention-row');
  if (!fEl || !chartEl) return;

  fEl.textContent = String(an.totalFlights);
  hEl.textContent = `${(an.totalMinutes / 60).toFixed(1)} h`;
  const r90h = Math.floor(an.last90Minutes / 60);
  const r90m = an.last90Minutes % 60;
  r90El.textContent = `${an.last90Flights} • ${r90h > 0 ? `${r90h}h ${r90m}m` : `${r90m}m`}`;

  const peakMin = Math.max(0, ...an.monthly.map((m) => m.minutes));
  if (peakEl) peakEl.textContent = `${peakMin} min peak`;
  const chartMax = Math.max(30, peakMin);
  const w = 360;
  const h = 112;
  const padB = 22;
  const padT = 18;
  const barGap = 10;
  const slotW = (w - barGap * 5) / 6;
  const monthFr = { Jan: 'Janv.', Feb: 'Févr.', Mar: 'Mars', Apr: 'Avr.', May: 'Mai', Jun: 'Juin', Jul: 'Juil.', Aug: 'Août', Sep: 'Sept.', Oct: 'Oct.', Nov: 'Nov.', Dec: 'Déc.' };
  const bars = an.monthly
    .map((m, i) => {
      const x = i * (slotW + barGap);
      const barH = m.minutes > 0 ? Math.max(6, Math.round(((h - padB - padT) * m.minutes) / chartMax)) : 3;
      const y = h - padB - barH;
      const hrs = (m.minutes / 60).toFixed(1);
      const fill = m.minutes > 0 ? 'var(--accent)' : 'var(--border-strong)';
      const lbl = currentLang === 'fr' ? monthFr[m.label] || m.label : m.label;
      return `
        <g>
          <rect x="${x.toFixed(1)}" y="${y}" width="${slotW.toFixed(1)}" height="${barH}" rx="4" fill="${fill}">
            <title>${escapeHtml(m.key)}: ${m.flights} ${m.flights === 1 ? 'flight' : 'flights'} • ${m.minutes} min (${hrs} h)</title>
          </rect>
          ${m.minutes > 0 ? `<text x="${(x + slotW / 2).toFixed(1)}" y="${y - 4}" text-anchor="middle" fill="var(--text-muted)" font-size="9.5" font-weight="700">${m.minutes >= 60 ? `${hrs}h` : `${m.minutes}m`}</text>` : ''}
          <text x="${(x + slotW / 2).toFixed(1)}" y="${h - 6}" text-anchor="middle" fill="var(--text-faint)" font-size="10" font-weight="600">${escapeHtml(lbl)}</text>
        </g>
      `;
    })
    .join('');
  chartEl.innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Monthly flight hours bar chart">${bars}</svg>`;

  if (modeEl) {
    if (an.byMode.length > 0) {
      modeEl.classList.remove('hidden');
      modeEl.innerHTML = an.byMode
        .map((bm) => {
          const ml = bm.mode === 'micro' ? 'Microdrone (< 250 g)' : OPERATION_MODES[bm.mode] ? OPERATION_MODES[bm.mode].name : bm.mode;
          const hh = Math.floor(bm.minutes / 60);
          const mm = bm.minutes % 60;
          return `<span class="pill" style="background:var(--surface-2); border-color:var(--border); color:var(--text-muted); padding:2px 8px; font-size:10.5px;">${escapeHtml(ml)}: <strong style="color:var(--text);">${hh > 0 ? `${hh}h ${mm}m` : `${mm}m`}</strong></span>`;
        })
        .join('');
    } else {
      modeEl.classList.add('hidden');
    }
  }

  if (retEl) {
    const r = an.retention;
    retEl.innerHTML = [
      `<span class="pill pill-ok" style="padding:2px 8px;">901.48 Flights (12m): ${r.flightActive12m}</span>`,
      `<span class="pill pill-ok" style="padding:2px 8px;">901.48 Maint (24m): ${r.maintActive24m}</span>`,
      r.flightArchived + r.maintArchived > 0
        ? `<span class="pill" style="padding:2px 8px; background:var(--surface-2); border-color:var(--border); color:var(--text-muted);">Archived (&gt;limit): ${r.flightArchived + r.maintArchived}</span>`
        : ''
    ].join('');
  }
}

// Saved Flying Sites v2 (Categories, Airspace Class, Notes, Edit & Filter)
let savedSiteFilter = 'all';
let editingSiteId = null;

function renderSavedSites() {
  const listEl = document.getElementById('saved-sites-list');
  if (!listEl) return;
  document.querySelectorAll('.site-cat-pill').forEach((p) => {
    p.classList.toggle('active', p.getAttribute('data-site-filter') === savedSiteFilter);
  });
  const filtered = savedSites.filter((s) => savedSiteFilter === 'all' || (s.category || 'Training') === savedSiteFilter);
  if (filtered.length === 0) {
    listEl.innerHTML = `<span style="font-size:11.5px; color:var(--text-faint);">${savedSites.length === 0 ? 'No saved sites yet — enter a site name/coords and tap “+ Save Current Site”.' : 'No saved sites in this category.'}</span>`;
    return;
  }
  listEl.innerHTML = filtered
    .map((s) => {
      const cat = s.category || 'Training';
      const cls = s.airspaceClass || 'G';
      const noteHtml = s.notes ? `<div class="saved-site-card-sub">${escapeHtml(s.notes)}</div>` : '';
      return `
        <div class="saved-site-card">
          <div class="saved-site-card-main">
            <div class="saved-site-card-title">
              <button type="button" data-load-site="${escapeHtml(s.id)}" class="saved-site-load" style="padding:0; text-align:left;" title="Load ${escapeHtml(s.name)}">${escapeHtml(s.name)}</button>
              <span class="saved-site-tag">${escapeHtml(cat)}</span>
              <span class="saved-site-tag cls">Class ${escapeHtml(cls)}</span>
            </div>
            <div class="saved-site-card-sub mono">${escapeHtml(s.coords)} • ${escapeHtml(s.altitude)} ft • AP ${escapeHtml(s.airportKm)} km</div>
            ${noteHtml}
          </div>
          <div style="display:flex; align-items:center; gap:4px; flex-shrink:0;">
            <button type="button" data-edit-site="${escapeHtml(s.id)}" class="saved-site-edit btn" style="padding:3px 7px; font-size:10.5px;">Edit</button>
            <button type="button" data-del-site="${escapeHtml(s.id)}" class="saved-site-del" aria-label="Delete saved site ${escapeHtml(s.name)}">✕</button>
          </div>
        </div>
      `;
    })
    .join('');
}

document.getElementById('saved-site-filters')?.addEventListener('click', (e) => {
  const pill = e.target.closest('.site-cat-pill');
  if (!pill) return;
  savedSiteFilter = pill.getAttribute('data-site-filter') || 'all';
  renderSavedSites();
});

document.getElementById('save-site-btn')?.addEventListener('click', () => {
  const name = document.getElementById('site-name-input')?.value.trim();
  const coords = document.getElementById('site-coords-input')?.value.trim();
  if (!name) {
    showToast('Enter a Site Name first to save this location.');
    document.getElementById('site-name-input')?.focus();
    return;
  }
  const existingIdx = editingSiteId
    ? savedSites.findIndex((s) => s.id === editingSiteId)
    : savedSites.findIndex((s) => s.name.toLowerCase() === name.toLowerCase());
  const entry = {
    id: existingIdx !== -1 ? savedSites[existingIdx].id : 'site-' + Date.now(),
    name: name.slice(0, 80),
    coords: (coords || '49.1747, -123.1516').slice(0, 50),
    category: document.getElementById('site-cat-input')?.value || 'Training',
    airspaceClass: document.getElementById('site-airspace-input')?.value || 'G',
    notes: (document.getElementById('site-notes-input')?.value || '').trim().slice(0, 200),
    altitude: Math.max(0, Number(document.getElementById('calc-altitude')?.value) || 250),
    airportKm: Math.max(0, Number(document.getElementById('calc-airport-km')?.value) || 6.5),
    heliportKm: Math.max(0, Number(document.getElementById('calc-heliport-km')?.value) || 2.5),
    nearStructure: Boolean(document.getElementById('calc-structure')?.checked),
    nearMilitary: Boolean(document.getElementById('calc-military')?.checked),
    atcPhone: atcPhone || ''
  };
  const wasUpdate = existingIdx !== -1;
  if (wasUpdate) savedSites[existingIdx] = entry;
  else savedSites.unshift(entry);
  if (savedSites.length > 30) savedSites = savedSites.slice(0, 30);
  editingSiteId = null;
  const saveBtn = document.getElementById('save-site-btn');
  if (saveBtn) saveBtn.textContent = '+ Save Current Site';
  saveState();
  renderSavedSites();
  renderLogbook();
  showToast(`${wasUpdate ? 'Updated' : 'Saved'} flying site: ${entry.name}`);
});

document.getElementById('saved-sites-list')?.addEventListener('click', (e) => {
  const del = e.target.closest('.saved-site-del');
  if (del) {
    const id = del.getAttribute('data-del-site');
    savedSites = savedSites.filter((s) => s.id !== id);
    if (editingSiteId === id) {
      editingSiteId = null;
      const saveBtn = document.getElementById('save-site-btn');
      if (saveBtn) saveBtn.textContent = '+ Save Current Site';
    }
    saveState();
    renderSavedSites();
    renderLogbook();
    return;
  }
  const edit = e.target.closest('.saved-site-edit');
  if (edit) {
    const s = savedSites.find((x) => x.id === edit.getAttribute('data-edit-site'));
    if (!s) return;
    editingSiteId = s.id;
    document.getElementById('site-name-input').value = s.name;
    document.getElementById('site-coords-input').value = s.coords;
    if (document.getElementById('site-cat-input')) document.getElementById('site-cat-input').value = s.category || 'Training';
    if (document.getElementById('site-airspace-input')) document.getElementById('site-airspace-input').value = s.airspaceClass || 'G';
    if (document.getElementById('site-notes-input')) document.getElementById('site-notes-input').value = s.notes || '';
    document.getElementById('calc-altitude').value = s.altitude;
    document.getElementById('calc-airport-km').value = s.airportKm;
    document.getElementById('calc-heliport-km').value = s.heliportKm;
    document.getElementById('calc-structure').checked = Boolean(s.nearStructure);
    document.getElementById('calc-military').checked = Boolean(s.nearMilitary);
    const saveBtn = document.getElementById('save-site-btn');
    if (saveBtn) saveBtn.textContent = 'Update Saved Site';
    document.getElementById('site-name-input')?.focus();
    captureSiteInputsToState();
    renderSiteCalculator();
    renderSolar();
    renderMissionMap();
    showToast(`Editing site: ${s.name} — tap Update Saved Site when ready.`);
    return;
  }
  const load = e.target.closest('.saved-site-load');
  if (load) {
    const s = savedSites.find((x) => x.id === load.getAttribute('data-load-site'));
    if (!s) return;
    editingSiteId = null;
    const saveBtn = document.getElementById('save-site-btn');
    if (saveBtn) saveBtn.textContent = '+ Save Current Site';
    document.getElementById('site-name-input').value = s.name;
    document.getElementById('site-coords-input').value = s.coords;
    if (document.getElementById('site-cat-input')) document.getElementById('site-cat-input').value = s.category || 'Training';
    if (document.getElementById('site-airspace-input')) document.getElementById('site-airspace-input').value = s.airspaceClass || 'G';
    if (document.getElementById('site-notes-input')) document.getElementById('site-notes-input').value = s.notes || '';
    document.getElementById('calc-altitude').value = s.altitude;
    document.getElementById('calc-airport-km').value = s.airportKm;
    document.getElementById('calc-heliport-km').value = s.heliportKm;
    document.getElementById('calc-structure').checked = Boolean(s.nearStructure);
    document.getElementById('calc-military').checked = Boolean(s.nearMilitary);
    if (s.atcPhone) {
      atcPhone = s.atcPhone;
      document.getElementById('atc-phone-input').value = atcPhone;
      updateAtcCallBtn();
    }
    captureSiteInputsToState();
    renderSiteCalculator();
    renderSolar();
    renderMissionMap();
    showToast(`Loaded site: ${s.name}`);
  }
});

document.getElementById('log-site-picker')?.addEventListener('change', (e) => {
  const id = e.target.value;
  if (!id) return;
  const s = savedSites.find((x) => x.id === id);
  if (s) {
    const siteInput = document.getElementById('log-site');
    if (siteInput) siteInput.value = `${s.name} (Class ${s.airspaceClass || 'G'})`;
  }
  e.target.value = '';
});

// Share & Install Modal
const shareModal = document.getElementById('share-modal');
const shareUrlInput = document.getElementById('share-url-input');
const shareNativeBtn = document.getElementById('share-native-btn');
const shareUrl = window.location.protocol === 'https:' && !window.location.hostname.includes('127.0.0.1')
  ? window.location.origin + window.location.pathname
  : 'https://0xf4x.github.io/Rpas-ops/';
const shareQrBox = document.getElementById('share-qr-box');
function renderShareQr() {
  if (!shareQrBox || !Core.generateQrSvg) return;
  const targetUrl = shareUrlInput ? shareUrlInput.value : shareUrl;
  shareQrBox.innerHTML = Core.generateQrSvg(targetUrl, 140);
}
if (shareUrlInput) shareUrlInput.value = shareUrl;
renderShareQr();
if (shareNativeBtn && navigator.share) shareNativeBtn.classList.remove('hidden');

document.getElementById('share-open-btn')?.addEventListener('click', () => {
  renderShareQr();
  openModal(shareModal);
});
document.getElementById('share-close-btn')?.addEventListener('click', () => closeModal(shareModal));
shareModal?.addEventListener('click', (e) => { if (e.target === shareModal) closeModal(shareModal); });
document.getElementById('share-copy-btn')?.addEventListener('click', () => {
  const val = shareUrlInput ? shareUrlInput.value : shareUrl;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(val).then(() => showToast('App link copied to clipboard.'));
  } else if (shareUrlInput) {
    shareUrlInput.select();
    document.execCommand('copy');
    showToast('App link copied.');
  }
});
shareNativeBtn?.addEventListener('click', () => {
  navigator.share({
    title: 'RPAS.OPS — Canadian CARs Part IX EFB',
    text: 'Free offline-first Canadian RPAS pre-flight checklist, wind & METAR decoder, logbook, and Flight Review Trainer.',
    url: shareUrlInput ? shareUrlInput.value : shareUrl
  }).catch(() => {});
});

document.getElementById('exam-nav-grid').addEventListener('click', (e) => {
  const cell = e.target.closest('.q-cell');
  if (!cell) return;
  quizIndex = Number(cell.getAttribute('data-jump-idx'));
  renderQuiz();
});

document.getElementById('quiz-card').addEventListener('click', (e) => {
  const optBtn = e.target.closest('.quiz-opt');
  if (optBtn) {
    const chosenIdx = Number(optBtn.getAttribute('data-opt-index'));
    if (quizFormat === 'exam' && !isReviewMode) {
      examAnswers[quizIndex] = chosenIdx;
      renderQuiz();
      return;
    }
    if (selectedOption === null) {
      const realIdx = activeQuestionList[quizIndex];
      selectedOption = chosenIdx;
      quickAnswers[quizIndex] = chosenIdx;
      const ok = selectedOption === QUIZ_QUESTIONS[realIdx].correctIndex;
      recordQuestionStat(realIdx, ok);
      if (ok) quizScore += 1;
      else missedIndices.push(realIdx);
      renderQuiz();
    }
    return;
  }

  if (e.target.id === 'exam-flag-btn') {
    if (flaggedIndices.has(quizIndex)) flaggedIndices.delete(quizIndex);
    else flaggedIndices.add(quizIndex);
    renderQuiz();
    return;
  }
  if (e.target.id === 'exam-prev-btn' && quizIndex > 0) { examSubmitConfirmOpen = false; quizIndex -= 1; renderQuiz(); return; }
  if (e.target.id === 'exam-next-btn' && quizIndex + 1 < activeQuestionList.length) { examSubmitConfirmOpen = false; quizIndex += 1; renderQuiz(); return; }
  if (e.target.id === 'exam-submit-btn') {
    const unanswered = activeQuestionList.length - Object.keys(examAnswers).length;
    if (unanswered > 0 && !examSubmitConfirmOpen) {
      examSubmitConfirmOpen = true;
      renderQuiz();
      return;
    }
    examSubmitConfirmOpen = false;
    gradePracticeExam();
    return;
  }
  if (e.target.id === 'exam-confirm-submit-btn') { examSubmitConfirmOpen = false; gradePracticeExam(); return; }
  if (e.target.id === 'exam-cancel-submit-btn') { examSubmitConfirmOpen = false; renderQuiz(); return; }
  if (e.target.id === 'quiz-next-btn') { quizIndex += 1; selectedOption = null; if (quizIndex >= activeQuestionList.length && !isReviewMode) recordExamAttempt(quizFormat === 'complex' ? 'L1 Complex' : quizFormat === 'weak' ? 'Weak Spots' : 'Quick 10', quizScore, activeQuestionList.length); renderQuiz(); return; }
  if (e.target.id === 'quiz-review-missed') {
    stopExamTimer();
    activeQuestionList = [...missedIndices];
    missedIndices = [];
    quickAnswers = {};
    isReviewMode = true;
    quizIndex = 0;
    quizScore = 0;
    selectedOption = null;
    renderQuiz();
    return;
  }
  if (e.target.id === 'quiz-finish-restart') startQuizSession(quizFormat);
});

// Logbook Search, Filters, Add/Edit & Undo-able Delete
const logSearchInput = document.getElementById('log-search-input');
const logSearchClear = document.getElementById('log-search-clear');
logSearchInput.addEventListener('input', (e) => {
  logSearchQuery = e.target.value;
  logSearchClear.classList.toggle('hidden', logSearchQuery.length === 0);
  renderLogbook();
});
logSearchClear.addEventListener('click', () => {
  logSearchQuery = '';
  logSearchInput.value = '';
  logSearchClear.classList.add('hidden');
  renderLogbook();
  logSearchInput.focus();
});

document.getElementById('log-filter-aircraft').addEventListener('change', (e) => {
  logFilterAircraft = e.target.value;
  renderLogbook();
});
document.getElementById('log-filter-mode').addEventListener('change', (e) => {
  logFilterMode = e.target.value;
  renderLogbook();
});

document.getElementById('log-cancel-edit-btn').addEventListener('click', () => {
  resetLogEditState();
  document.getElementById('log-form').reset();
  document.getElementById('log-date').value = new Date().toISOString().slice(0, 10);
  syncActiveProfileToForms();
  renderLogbook();
});

document.getElementById('log-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const batId = document.getElementById('log-battery').value;
  const matchedBat = batId ? batteries.find((b) => b.id === batId) : null;
  const entryData = {
    date: document.getElementById('log-date').value,
    duration: Number(document.getElementById('log-duration').value),
    site: document.getElementById('log-site').value.trim(),
    aircraft: document.getElementById('log-aircraft').value.trim(),
    mode: document.getElementById('log-mode').value,
    batteryId: matchedBat ? matchedBat.id : '',
    batteryLabel: matchedBat ? matchedBat.label : '',
    crew: document.getElementById('log-crew')?.value.trim() || (pilotProfile.name ? `PIC: ${pilotProfile.name}` : ''),
    notes: document.getElementById('log-notes').value.trim()
  };
  if (editingLogId) {
    const idx = flightLogs.findIndex((item) => item.id === editingLogId);
    if (idx !== -1) {
      flightLogs[idx] = { id: editingLogId, ...entryData };
      showToast('Flight entry updated.');
    }
    resetLogEditState();
  } else {
    flightLogs.unshift({ id: String(Date.now()), ...entryData });
    if (matchedBat) {
      matchedBat.cycles = (Number(matchedBat.cycles) || 0) + 1;
      matchedBat.stored = false;
      renderBatteries();
      showToast(`Flight logged • ${matchedBat.label} now at ${matchedBat.cycles} cycles.`);
    } else {
      showToast('Flight added to logbook.');
    }
  }
  saveState();
  e.target.reset();
  document.getElementById('log-date').value = new Date().toISOString().slice(0, 10);
  syncActiveProfileToForms();
  renderLogbook();
});

document.getElementById('log-list').addEventListener('click', (e) => {
  const editBtn = e.target.closest('.edit-log-btn');
  if (editBtn) {
    const id = editBtn.getAttribute('data-edit-log-id');
    const entry = flightLogs.find((item) => item.id === id);
    if (!entry) return;
    editingLogId = entry.id;
    document.getElementById('log-date').value = entry.date;
    document.getElementById('log-duration').value = entry.duration;
    document.getElementById('log-site').value = entry.site;
    document.getElementById('log-aircraft').value = entry.aircraft;
    document.getElementById('log-mode').value = entry.mode;
    const batSel = document.getElementById('log-battery');
    if (batSel) batSel.value = entry.batteryId && batteries.some((b) => b.id === entry.batteryId) ? entry.batteryId : '';
    const crewEl = document.getElementById('log-crew');
    if (crewEl) crewEl.value = entry.crew || '';
    document.getElementById('log-notes').value = entry.notes || '';
    document.getElementById('log-form-card').classList.add('editing-highlight');
    document.getElementById('log-form-heading').textContent = 'Edit Flight Entry';
    document.getElementById('log-edit-badge').classList.remove('hidden');
    document.getElementById('log-cancel-edit-btn').classList.remove('hidden');
    document.getElementById('log-submit-btn').textContent = 'Save Changes';
    renderLogbook();
    document.getElementById('log-form-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.getElementById('log-site').focus();
    return;
  }
  const delBtn = e.target.closest('.delete-log-btn');
  if (!delBtn) return;
  const id = delBtn.getAttribute('data-log-id');
  const idx = flightLogs.findIndex((entry) => entry.id === id);
  if (idx === -1) return;
  const [removed] = flightLogs.splice(idx, 1);
  lastDeletedLog = { entry: removed, index: idx };
  if (editingLogId === id) resetLogEditState();
  saveState();
  renderLogbook();
  showToast('Flight entry deleted.', 'Undo', () => {
    if (!lastDeletedLog) return;
    flightLogs.splice(Math.min(lastDeletedLog.index, flightLogs.length), 0, lastDeletedLog.entry);
    lastDeletedLog = null;
    saveState();
    renderLogbook();
  });
});

document.getElementById('export-csv-btn').addEventListener('click', () => {
  if (flightLogs.length === 0) return;
  const headers = ['Date', 'Site', 'Aircraft', 'Operation Mode', 'Duration (min)', 'Pilot / Crew (CAR 901.48)', 'Battery', 'Notes'];
  const rows = flightLogs.map((e) => [
    e.date,
    e.site,
    e.aircraft,
    e.mode === 'micro' ? 'Microdrone (< 250 g)' : OPERATION_MODES[e.mode] ? OPERATION_MODES[e.mode].name : e.mode,
    e.duration,
    e.crew || (pilotProfile.name ? `PIC: ${pilotProfile.name}` : ''),
    e.batteryLabel || '',
    e.notes || ''
  ]);
  const csv = [headers, ...rows].map((row) => row.map(Core.csvSafe).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `rpas-flight-log-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

// JSON Backup / Restore / Clear
document.getElementById('export-json-btn').addEventListener('click', () => {
  const payload = {
    version: 29,
    exportedAt: new Date().toISOString(),
    theme: currentTheme,
    lang: currentLang,
    weightClass: selectedWeightClass,
    mode: selectedMode,
    checked: Array.from(checkedIds),
    customChecks,
    reviewChecked: Array.from(reviewCheckedIds),
    frOralMastered: Array.from(frOralMasteredIds),
    frManeuversDone: Array.from(frManeuversDoneIds),
    savedSites,
    batteries,
    maintenanceLogs,
    examHistory,
    examStats,
    logs: flightLogs,
    atcPhone,
    recencyDate,
    pilotProfile,
    riskScores,
    perfState,
    siteState,
    profiles: aircraftProfiles,
    activeProfileId
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `rpas-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showBackupStatus('JSON backup downloaded (including batteries, exam history & site settings).', false);
});

document.getElementById('import-json-btn').addEventListener('click', () => document.getElementById('import-json-input').click());
document.getElementById('import-json-input').addEventListener('change', (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      if (!parsed || typeof parsed !== 'object') throw new Error('Invalid JSON');
      if (['dark', 'light', 'nvg'].includes(parsed.theme)) currentTheme = parsed.theme;
      if (parsed.lang === 'en' || parsed.lang === 'fr') currentLang = parsed.lang;
      if (WEIGHT_CLASSES[parsed.weightClass]) selectedWeightClass = parsed.weightClass;
      if (OPERATION_MODES[parsed.mode]) selectedMode = parsed.mode;
      checkedIds = new Set(Array.isArray(parsed.checked) ? parsed.checked : []);
      if (Array.isArray(parsed.customChecks)) {
        customChecks = parsed.customChecks
          .filter((c) => c && typeof c.label === 'string' && c.label.trim())
          .map((c) => ({ id: sanitizeId(c.id, 'custom'), label: c.label.trim().slice(0, 160), detail: typeof c.detail === 'string' ? c.detail.slice(0, 300) : '' }));
      }
      if (Array.isArray(parsed.reviewChecked)) reviewCheckedIds = new Set(parsed.reviewChecked.filter((x) => typeof x === 'string'));
      if (Array.isArray(parsed.frOralMastered)) frOralMasteredIds = new Set(parsed.frOralMastered.filter((x) => typeof x === 'string'));
      if (Array.isArray(parsed.frManeuversDone)) frManeuversDoneIds = new Set(parsed.frManeuversDone.filter((x) => typeof x === 'string'));
      if (Array.isArray(parsed.savedSites)) {
        savedSites = parsed.savedSites
          .filter((s) => s && typeof s.name === 'string' && s.name.trim())
          .map((s) => ({
            id: sanitizeId(s.id, 'site'),
            name: s.name.trim().slice(0, 80),
            coords: String(s.coords || '').slice(0, 50),
            altitude: Math.max(0, Number(s.altitude) || 250),
            airportKm: Math.max(0, Number(s.airportKm) || 6.5),
            heliportKm: Math.max(0, Number(s.heliportKm) || 2.5),
            nearStructure: Boolean(s.nearStructure),
            nearMilitary: Boolean(s.nearMilitary),
            atcPhone: String(s.atcPhone || '').slice(0, 60)
          }));
      }
      if (Array.isArray(parsed.batteries)) {
        batteries = parsed.batteries
          .filter((b) => b && typeof b.label === 'string' && b.label.trim())
          .map((b) => ({ id: sanitizeId(b.id, 'bat'), label: b.label.trim().slice(0, 80), cycles: Math.max(0, Number(b.cycles) || 0), stored: Boolean(b.stored) }));
      }
      if (Array.isArray(parsed.maintenanceLogs)) {
        maintenanceLogs = parsed.maintenanceLogs
          .filter((m) => m && typeof m.type === 'string')
          .map((m) => ({ id: sanitizeId(m.id, 'maint'), aircraft: String(m.aircraft || '').slice(0, 80), type: m.type.slice(0, 80), date: String(m.date || '').slice(0, 10), due: String(m.due || '').slice(0, 10), performedBy: String(m.performedBy || '').slice(0, 80), notes: String(m.notes || '').slice(0, 240) }));
      }
      if (Array.isArray(parsed.examHistory)) examHistory = parsed.examHistory.filter((h) => h && typeof h.pct === 'number').slice(-12);
      if (parsed.examStats && typeof parsed.examStats === 'object') examStats = parsed.examStats;
      if (Array.isArray(parsed.logs)) {
        flightLogs = parsed.logs
          .filter((l) => l && typeof l.site === 'string')
          .map((l) => ({
            id: sanitizeId(l.id, 'log'),
            date: String(l.date || '').slice(0, 10),
            duration: Math.max(1, Number(l.duration) || 1),
            site: l.site.slice(0, 140),
            aircraft: String(l.aircraft || '').slice(0, 100),
            mode: String(l.mode || 'basic'),
            batteryId: l.batteryId ? sanitizeId(l.batteryId, 'bat') : '',
            batteryLabel: String(l.batteryLabel || '').slice(0, 80),
            crew: String(l.crew || '').slice(0, 140),
            notes: String(l.notes || '').slice(0, 300)
          }));
      }
      if (typeof parsed.atcPhone === 'string') atcPhone = parsed.atcPhone.slice(0, 60);
      if (typeof parsed.recencyDate === 'string') recencyDate = parsed.recencyDate.slice(0, 10);
      if (parsed.pilotProfile && typeof parsed.pilotProfile === 'object') pilotProfile = { ...defaultPilotProfile(), ...parsed.pilotProfile };
      if (parsed.riskScores && typeof parsed.riskScores === 'object') riskScores = { ...defaultRiskScores(), ...parsed.riskScores };
      if (parsed.perfState && typeof parsed.perfState === 'object') perfState = { ...defaultPerfState(), ...parsed.perfState };
      if (parsed.siteState && typeof parsed.siteState === 'object') {
        siteState = { ...defaultSiteState(), ...parsed.siteState };
        hydrateSiteInputsFromState();
      }
      if (Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
        aircraftProfiles = parsed.profiles
          .filter((p) => p && typeof p.name === 'string' && p.name.trim())
          .map((p) => ({
            id: sanitizeId(p.id, 'prof'),
            name: p.name.trim().slice(0, 80),
            weightClass: WEIGHT_CLASSES[p.weightClass] ? p.weightClass : 'small',
            reg: String(p.reg || '').slice(0, 40),
            maxWind: Math.max(1, Math.min(200, Number(p.maxWind) || 38)),
            decl: String(p.decl || '').slice(0, 60),
            cycles: Math.max(0, Number(p.cycles) || 0)
          }));
      }
      if (aircraftProfiles.length === 0) aircraftProfiles = DEFAULT_PROFILES.map((p) => ({ ...p }));
      activeProfileId = aircraftProfiles.some((p) => p.id === parsed.activeProfileId) ? parsed.activeProfileId : aircraftProfiles[0].id;
      saveState();
      syncActiveProfileToForms();
      render();
      showBackupStatus('Backup restored successfully.', false);
    } catch {
      showBackupStatus('Could not import file: invalid JSON backup.', true);
    }
    e.target.value = '';
  };
  reader.readAsText(file);
});

document.getElementById('clear-data-btn').addEventListener('click', () => document.getElementById('clear-confirm-box').classList.remove('hidden'));
document.getElementById('clear-confirm-no').addEventListener('click', () => document.getElementById('clear-confirm-box').classList.add('hidden'));
document.getElementById('clear-confirm-yes').addEventListener('click', () => {
  try { localStorage.removeItem(STORAGE_KEY); } catch {}
  const fresh = defaultState();
  currentTheme = fresh.theme;
  currentLang = fresh.lang;
  selectedWeightClass = fresh.weightClass;
  selectedMode = fresh.mode;
  checkedIds = new Set();
  customChecks = [];
  reviewCheckedIds = new Set();
  frOralMasteredIds = new Set();
  frManeuversDoneIds = new Set();
  savedSites = [];
  batteries = [];
  maintenanceLogs = [];
  examHistory = [];
  examStats = {};
  flightLogs = [];
  atcPhone = '';
  recencyDate = '';
  pilotProfile = defaultPilotProfile();
  riskScores = defaultRiskScores();
  perfState = defaultPerfState();
  siteState = fresh.siteState;
  flightAccumulatedMs = 0;
  flightStartedAt = null;
  if (flightTimerId !== null) { clearInterval(flightTimerId); flightTimerId = null; }
  aircraftProfiles = fresh.profiles;
  activeProfileId = fresh.activeProfileId;
  document.getElementById('clear-confirm-box').classList.add('hidden');
  hydrateSiteInputsFromState();
  syncActiveProfileToForms();
  renderFlightTimerDisplay();
  render();
  showBackupStatus('All local data cleared.', false);
});

// Modals
const emergencyModal = document.getElementById('emergency-modal');
const profilesModal = document.getElementById('profiles-modal');
document.getElementById('emergency-open-btn').addEventListener('click', () => openModal(emergencyModal));
document.getElementById('emergency-close-btn').addEventListener('click', () => closeModal(emergencyModal));
emergencyModal.addEventListener('click', (e) => { if (e.target === emergencyModal) closeModal(emergencyModal); });

document.getElementById('profiles-open-btn').addEventListener('click', () => openModal(profilesModal));
document.getElementById('profiles-close-btn').addEventListener('click', () => closeModal(profilesModal));
profilesModal.addEventListener('click', (e) => { if (e.target === profilesModal) closeModal(profilesModal); });

document.getElementById('atc-phone-input').addEventListener('input', (e) => { atcPhone = e.target.value; updateAtcCallBtn(); saveState(); });
document.getElementById('recency-date-input').addEventListener('change', (e) => { recencyDate = e.target.value; saveState(); renderRecency(); });

document.getElementById('preset-search-input')?.addEventListener('input', (e) => {
  presetSearchQuery = e.target.value;
  renderPresetCatalog();
});

document.getElementById('preset-select')?.addEventListener('change', updatePresetSpecPreview);

document.getElementById('preset-add-btn')?.addEventListener('click', () => {
  const sel = document.getElementById('preset-select');
  if (!sel || sel.value === '') return;
  const preset = DRONE_PRESETS[Number(sel.value)];
  if (!preset) return;
  const { group, ...cleanPreset } = preset;
  const newProf = { id: 'prof-' + Date.now(), ...cleanPreset, cycles: 0 };
  aircraftProfiles.push(newProf);
  activeProfileId = newProf.id;
  syncActiveProfileToForms();
  saveState();
  render();
  showToast(`Added ${preset.name} to your fleet.`);
});

document.getElementById('profile-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const newProf = {
    id: 'prof-' + Date.now(),
    name: document.getElementById('prof-name').value.trim(),
    weightClass: document.getElementById('prof-class').value,
    reg: document.getElementById('prof-reg').value.trim() || 'Exempt (<250g)',
    maxWind: Math.max(1, Number(document.getElementById('prof-wind').value) || 38),
    decl: document.getElementById('prof-decl').value.trim(),
    cycles: 0
  };
  aircraftProfiles.push(newProf);
  activeProfileId = newProf.id;
  syncActiveProfileToForms();
  saveState();
  e.target.reset();
  render();
});

document.getElementById('profiles-list').addEventListener('click', (e) => {
  const cycBtn = e.target.closest('.cycle-prof-btn');
  if (cycBtn) {
    const target = aircraftProfiles.find((p) => p.id === cycBtn.getAttribute('data-cycle-prof'));
    if (target) { target.cycles = (Number(target.cycles) || 0) + 1; saveState(); renderProfilesModal(); }
    return;
  }
  const selBtn = e.target.closest('.select-prof-btn');
  if (selBtn) {
    activeProfileId = selBtn.getAttribute('data-select-prof');
    syncActiveProfileToForms();
    saveState();
    render();
    return;
  }
  const delBtn = e.target.closest('.del-prof-btn');
  if (delBtn && aircraftProfiles.length > 1) {
    const delId = delBtn.getAttribute('data-del-prof');
    aircraftProfiles = aircraftProfiles.filter((p) => p.id !== delId);
    if (activeProfileId === delId) activeProfileId = aircraftProfiles[0].id;
    syncActiveProfileToForms();
    saveState();
    render();
  }
});

// v14 Helpers: Exam History, Solar/Civil Twilight, Kp Index, Batteries, Cheat Sheet
function recordExamAttempt(label, score, total) {
  if (!total) return;
  examHistory.push({ date: new Date().toISOString().slice(0, 10), label, score, total, pct: Math.round((score / total) * 100) });
  if (examHistory.length > 12) examHistory = examHistory.slice(-12);
  saveState();
}

function renderExamHistory() {
  const avgEl = document.getElementById('exam-avg-pill');
  const chart = document.getElementById('exam-history-chart');
  if (!avgEl || !chart) return;
  if (examHistory.length === 0) {
    avgEl.textContent = 'No attempts yet';
    chart.innerHTML = '<div style="font-size:12px; color:var(--text-faint);">Complete a Quick 10 or 50-Q Exam to track your readiness trend.</div>';
    return;
  }
  const avg = Math.round(examHistory.reduce((s, x) => s + x.pct, 0) / examHistory.length);
  avgEl.textContent = `Avg: ${avg}% (${examHistory.length} runs)`;
  chart.innerHTML = examHistory
    .map((h) => {
      const color = h.pct >= 80 ? 'var(--ok)' : h.pct >= 65 ? 'var(--warn)' : 'var(--danger)';
      return `
        <div style="flex:1; min-width:24px; text-align:center;">
          <div style="font-size:10px; color:var(--text-muted); margin-bottom:3px;">${h.pct}%</div>
          <div style="height:${Math.max(8, Math.round(h.pct * 0.48))}px; background:${color}; border-radius:5px 5px 2px 2px;" title="${escapeHtml(h.label)}: ${h.score}/${h.total} (${h.date})"></div>
          <div style="font-size:9px; color:var(--text-faint); margin-top:3px;">${h.label === 'Full 50' ? '50Q' : h.label === 'L1 Complex' ? 'L1C' : h.label === 'Weak Spots' ? 'WS' : '10Q'}</div>
        </div>
      `;
    })
    .join('');
}

// calcSunTimes delegated to RPASCore (core.js)

function renderSolar() {
  const raw = document.getElementById('site-coords-input').value.trim();
  const parts = raw.split(',').map((s) => Number(s.trim()));
  const lat = parts.length === 2 && !Number.isNaN(parts[0]) ? parts[0] : 49.1747;
  const lng = parts.length === 2 && !Number.isNaN(parts[1]) ? parts[1] : -123.1516;
  const res = calcSunTimes(lat, lng, new Date());
  document.getElementById('solar-sun-times').textContent = `${res.sunrise} / ${res.sunset}`;
  document.getElementById('solar-twilight').textContent = res.twilightLabel;
  const telemTw = document.getElementById('telem-twilight');
  if (telemTw) telemTw.textContent = res.twilightShort;
}

function renderBatteries() {
  const list = document.getElementById('battery-list');
  if (!list) return;
  if (batteries.length === 0) {
    list.innerHTML = '<div style="font-size:11.5px; color:var(--text-faint);">No individual batteries tracked yet.</div>';
    return;
  }
  list.innerHTML = batteries
    .map((b) => `
      <div class="row" style="padding:7px 9px; border-radius:9px; border:1px solid var(--border); background:var(--surface);">
        <div style="font-size:12px;">
          <strong>${escapeHtml(b.label)}</strong> • <span class="mono">${b.cycles} cyc</span>
          <span style="font-size:11px; color:${b.stored ? 'var(--ok)' : 'var(--warn)'}; margin-left:6px;">${b.stored ? 'Storage OK' : 'Charged'}</span>
        </div>
        <div style="display:flex; gap:4px;">
          <button type="button" data-bat-cyc="${escapeHtml(b.id)}" class="bat-cyc-btn btn" style="padding:3px 7px; font-size:11px;">+1</button>
          <button type="button" data-bat-store="${escapeHtml(b.id)}" class="bat-store-btn btn" style="padding:3px 7px; font-size:11px;">${b.stored ? 'Mark Charged' : 'Mark Stored'}</button>
          <button type="button" data-bat-del="${escapeHtml(b.id)}" class="bat-del-btn btn btn-danger" style="padding:3px 7px; font-size:11px;">✕</button>
        </div>
      </div>
    `)
    .join('');
}

document.getElementById('solar-calc-btn').addEventListener('click', renderSolar);
document.getElementById('kp-fetch-btn').addEventListener('click', () => {
  const el = document.getElementById('kp-value');
  el.textContent = 'Checking...';
  fetch('https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json')
    .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then((rows) => {
      const last = Array.isArray(rows) && rows.length > 1 ? rows[rows.length - 1] : null;
      const kp = last ? Number(last[1]) : NaN;
      if (Number.isNaN(kp)) throw new Error('Bad Kp');
      const status = kp >= 5 ? 'Storm (GPS Risk)' : kp >= 4 ? 'Active' : 'Nominal';
      el.textContent = `Kp ${kp.toFixed(1)} • ${status}`;
      el.style.color = kp >= 5 ? 'var(--danger)' : kp >= 4 ? 'var(--warn)' : 'var(--ok)';
      const telemKp = document.getElementById('telem-kp');
      if (telemKp) {
        telemKp.textContent = `Kp ${kp.toFixed(1)} • ${kp >= 5 ? 'Storm' : kp >= 4 ? 'Active' : 'OK'}`;
        telemKp.className = `telem-v ${kp >= 5 ? 'danger' : kp >= 4 ? 'warn' : 'ok'}`;
      }
    })
    .catch(() => {
      el.textContent = 'Offline (Check NOAA)';
      el.style.color = 'var(--text-muted)';
    });
});

document.getElementById('battery-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const label = document.getElementById('bat-label').value.trim();
  const cycles = Math.max(0, Number(document.getElementById('bat-cycles').value) || 0);
  if (!label) return;
  batteries.push({ id: 'bat-' + Date.now(), label, cycles, stored: true });
  saveState();
  e.target.reset();
  renderBatteries();
  renderLogbook();
});

document.getElementById('battery-list').addEventListener('click', (e) => {
  const cyc = e.target.closest('.bat-cyc-btn');
  if (cyc) {
    const b = batteries.find((x) => x.id === cyc.getAttribute('data-bat-cyc'));
    if (b) { b.cycles += 1; saveState(); renderBatteries(); renderLogbook(); }
    return;
  }
  const st = e.target.closest('.bat-store-btn');
  if (st) {
    const b = batteries.find((x) => x.id === st.getAttribute('data-bat-store'));
    if (b) { b.stored = !b.stored; saveState(); renderBatteries(); }
    return;
  }
  const del = e.target.closest('.bat-del-btn');
  if (del) {
    batteries = batteries.filter((x) => x.id !== del.getAttribute('data-bat-del'));
    saveState();
    renderBatteries();
    renderLogbook();
  }
});

const refModal = document.getElementById('ref-modal');
document.getElementById('am-tabs').addEventListener('click', (e) => {
  const btn = e.target.closest('.am-tab-btn');
  if (!btn) return;
  const target = btn.getAttribute('data-am-tab');
  document.querySelectorAll('.am-tab-btn').forEach((b) => {
    const isCurrent = b === btn;
    b.classList.toggle('active', isCurrent);
    b.setAttribute('aria-selected', String(isCurrent));
  });
  document.querySelectorAll('.am-panel').forEach((p) => p.classList.toggle('hidden', p.id !== 'am-panel-' + target));
});
document.getElementById('ref-open-btn').addEventListener('click', () => openModal(refModal));
document.getElementById('ref-close-btn').addEventListener('click', () => closeModal(refModal));
refModal.addEventListener('click', (e) => { if (e.target === refModal) closeModal(refModal); });

const origRenderQuiz = renderQuiz;
renderQuiz = function () {
  origRenderQuiz();
  renderExamHistory();
};
const origRender = render;
render = function () {
  origRender();
  renderSolar();
  renderBatteries();
  renderExamHistory();
};

// v15 Clearance & Authority Router
const CLEARANCE_ROUTES = {
  controlled: {
    label: 'Controlled Airspace',
    authority: 'NAV CANADA (via NAV Drone)',
    rule: 'CAR 901.71 • Class C, D, or E Controlled Airspace (Small/Medium RPAS ≥ 250 g)',
    steps: [
      'Confirm your aircraft holds an active 922.04 safety assurance declaration.',
      'Submit an RPAS Flight Authorization request in NAV Drone (automatic or up to 48h for complex requests).',
      'Keep ATC phone number saved in your Emergency modal for active flights.'
    ],
    linkText: 'Open NAV Drone Portal',
    linkUrl: 'https://portal.navdrone.ca/'
  },
  aerodrome: {
    label: 'Airport / Heliport',
    authority: 'Aerodrome Operator (via CFS / NRC Tool)',
    rule: 'CAR 901.73 • Within 5.6 km (3 NM) of Certified Airport or 1.9 km (1 NM) of Heliport',
    steps: [
      'Check the NRC Drone Site Selection Tool or Canada Flight Supplement (CFS) for the site’s established procedure.',
      'Contact the airport or heliport manager directly to coordinate your flight window and altitude.',
      'Monitor local ATF/MF traffic if equipped with a ROC-A certified VHF radio.'
    ],
    linkText: 'Open NRC Airspace Map',
    linkUrl: 'https://nrc.canada.ca/en/drone-tool/'
  },
  military: {
    label: 'Military (< 5.6 km)',
    authority: 'Department of National Defence (DND) + SFOC-RPAS',
    rule: 'CAR 901.47(3) • Within 5.6 km (3 NM) of a Military Aerodrome',
    steps: [
      'Contact the base Wing Operations / Air Traffic Services unit listed in the CFS.',
      'Obtain written DND permission and an SFOC-RPAS before operating within 3 NM.'
    ],
    linkText: 'Transport Canada SFOC Info',
    linkUrl: 'https://tc.canada.ca/en/aviation/drone-safety/drone-pilot-licensing/get-permission-special-drone-operations'
  },
  sfoc: {
    label: 'Advertised Event / SFOC',
    authority: 'Transport Canada RPAS Centre',
    rule: 'CAR 903.01 • Advertised Events (incl. Microdrones < 250 g), > 400 ft AGL, > 150 kg, or Complex BVLOS',
    steps: [
      'Obtain written permission from the event organizer and landowner (if applicable).',
      'Complete the SFOC-RPAS application form (AC 903-002) and email TC.RPASCentre-CentreSATP.TC@tc.gc.ca.',
      'Apply early — processing fees and working-day service standards apply.'
    ],
    linkText: 'Apply for SFOC-RPAS (TC)',
    linkUrl: 'https://tc.canada.ca/en/aviation/drone-safety/drone-pilot-licensing/get-permission-special-drone-operations'
  },
  parks: {
    label: 'National Park',
    authority: 'Parks Canada Field Unit Superintendent',
    rule: 'National Parks Aircraft Access Regulations • Applies to ALL drones (incl. Microdrones)',
    steps: [
      'Recreational drone flights are strictly prohibited in all Parks Canada places (fines up to $25,000).',
      'For commercial filming, research, or public safety, request a Restricted Activity / Film Permit from the specific park superintendent.'
    ],
    linkText: 'Parks Canada Drone Rules',
    linkUrl: 'https://parks.canada.ca/voyage-travel/regles-rules/drones'
  },
  incident: {
    label: 'Incident / Unsafe Flight',
    authority: 'Transport Canada / TSB Canada',
    rule: 'Mandatory reporting for serious injury, fatality, or manned-aircraft collision',
    steps: [
      'If a flyaway enters controlled airspace, call local ATC immediately.',
      'For serious injuries or collisions with manned aircraft, notify the Transportation Safety Board (TSB).',
      'Report unsafe operations or airspace occurrences via Transport Canada.'
    ],
    linkText: 'Report Drone Incident (TC)',
    linkUrl: 'https://tc.canada.ca/en/aviation/drone-safety/report-drone-incident'
  }
};

let activeClearanceKey = 'controlled';

function buildClearanceTemplate(route) {
  const prof = getActiveProfile();
  const site = document.getElementById('site-name-input').value.trim() || '[Site Name]';
  const coords = document.getElementById('site-coords-input').value.trim() || '[Lat, Lng]';
  const alt = document.getElementById('calc-altitude').value || '250';
  const today = new Date().toISOString().slice(0, 10);
  const pilotLine = [
    pilotProfile.name || '[Your Name]',
    pilotProfile.phone || '[Phone]',
    pilotProfile.cert ? `TC Cert: ${pilotProfile.cert}` : '[TC Certificate #]',
    pilotProfile.roca ? `ROC-A: ${pilotProfile.roca}` : ''
  ].filter(Boolean).join(' | ');
  const out = [
    `Subject: RPAS Flight Authorization / Coordination Request — ${site} (${today})`,
    `Authority: ${route.authority}`,
    `Aircraft: ${prof ? `${prof.name} (Reg: ${prof.reg || 'Micro'}, Decl: ${prof.decl || 'N/A'})` : 'RPAS'}`,
    `Location: ${site} | Coordinates: ${coords}`,
    `Planned Altitude: Up to ${alt} ft AGL | Mode: ${selectedWeightClass === 'micro' ? 'Microdrone (<250 g)' : OPERATION_MODES[selectedMode].name}`,
    `Pilot Contact: ${pilotLine}`
  ].join('\n');
  return currentLang === 'fr' && window.RPASI18N?.translateClearanceTemplate ? window.RPASI18N.translateClearanceTemplate(out) : out;
}

function renderClearanceModal() {
  const tabsEl = document.getElementById('clearance-tabs');
  const bodyEl = document.getElementById('clearance-body');
  if (!tabsEl || !bodyEl) return;

  tabsEl.innerHTML = Object.entries(CLEARANCE_ROUTES)
    .map(([k, r]) => `<button type="button" role="tab" aria-selected="${k === activeClearanceKey}" data-clr-key="${k}" class="clr-tab-btn mode-pill ${k === activeClearanceKey ? 'active' : ''}">${r.label}</button>`)
    .join('');

  const route = CLEARANCE_ROUTES[activeClearanceKey];
  const templateText = buildClearanceTemplate(route);

  bodyEl.innerHTML = `
    <div class="subcard">
      <div class="label-caps" style="color:var(--ok);">Contact Authority</div>
      <div style="font-size:15px; font-weight:700; margin-top:2px;">${route.authority}</div>
      <div style="font-size:11.5px; color:var(--text-muted); margin-top:3px;">${route.rule}</div>
    </div>
    <div class="subcard">
      <div class="label-caps" style="margin-bottom:6px;">Required Steps</div>
      <ol style="margin:0; padding-left:18px; font-size:12.5px; color:var(--text-muted); display:flex; flex-direction:column; gap:4px;">
        ${route.steps.map((s) => `<li>${s}</li>`).join('')}
      </ol>
      <div style="margin-top:10px;">
        <a href="${route.linkUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${route.linkText}</a>
      </div>
    </div>
    <div class="subcard stack-sm">
      <div class="row">
        <span class="label-caps">Pre-Filled Request Template</span>
        <button id="copy-clearance-btn" type="button" class="btn" style="padding:4px 9px; font-size:11px;">Copy Template</button>
      </div>
      <textarea id="clearance-template-box" rows="6" readonly style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:11.5px; resize:vertical;">${escapeHtml(templateText)}</textarea>
      <span id="clearance-copy-status" class="hidden" style="font-size:11.5px; color:var(--ok);">Template copied to clipboard.</span>
    </div>
  `;
}

const clearanceModal = document.getElementById('clearance-modal');
function openClearanceModal() {
  renderClearanceModal();
  openModal(clearanceModal);
}
document.getElementById('clearance-open-btn').addEventListener('click', openClearanceModal);
document.getElementById('site-clearance-btn').addEventListener('click', openClearanceModal);
document.getElementById('clearance-close-btn').addEventListener('click', () => closeModal(clearanceModal));
clearanceModal.addEventListener('click', (e) => { if (e.target === clearanceModal) closeModal(clearanceModal); });

document.getElementById('clearance-tabs').addEventListener('click', (e) => {
  const btn = e.target.closest('.clr-tab-btn');
  if (!btn) return;
  activeClearanceKey = btn.getAttribute('data-clr-key');
  renderClearanceModal();
});

document.getElementById('clearance-body').addEventListener('click', (e) => {
  if (e.target.id !== 'copy-clearance-btn') return;
  const box = document.getElementById('clearance-template-box');
  const status = document.getElementById('clearance-copy-status');
  if (!box) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(box.value).then(() => status.classList.remove('hidden')).catch(() => {
      box.select(); document.execCommand('copy'); status.classList.remove('hidden');
    });
  } else {
    box.select(); document.execCommand('copy'); status.classList.remove('hidden');
  }
});

// === v21 PRO EFB MODULES: RISK MATRIX, MISSION MAP, LIVE METAR, PERFORMANCE, PILOT & MAINTENANCE ===
const RISK_FACTORS = [
  { key: 'airspace', label: 'Airspace Complexity', opts: ['Class G', 'Near Aero', 'Controlled'] },
  { key: 'weather', label: 'Weather & Wind Margin', opts: ['Calm', 'Moderate', 'Near Limit'] },
  { key: 'obstacles', label: 'Obstacles & Terrain', opts: ['Clear', 'Trees/Wires', 'Dense Urban'] },
  { key: 'bystanders', label: 'Bystanders / Ground', opts: ['Sparse', 'Nearby', 'Near/Over'] },
  { key: 'imsafe', label: 'Pilot Fitness (IMSAFE)', opts: ['100% Fit', 'Mild Fatigue', 'Impaired'] }
];

function renderRiskMatrix() {
  const listEl = document.getElementById('risk-matrix-list');
  const badge = document.getElementById('risk-badge');
  const note = document.getElementById('risk-summary-note');
  const telemRisk = document.getElementById('telem-risk');
  if (!listEl) return;

  listEl.innerHTML = RISK_FACTORS.map((f) => {
    const val = Number(riskScores[f.key]) || 1;
    return `
      <div class="risk-row">
        <span style="font-size:12.5px; font-weight:600;">${f.label}</span>
        <div class="risk-btns" role="group" aria-label="${f.label}">
          ${f.opts.map((opt, idx) => {
            const lvl = idx + 1;
            return `<button type="button" data-risk-key="${f.key}" data-risk-val="${lvl}" aria-pressed="${val === lvl}" class="risk-lvl-btn ${val === lvl ? `active-${lvl}` : ''}">${opt}</button>`;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');

  const total = RISK_FACTORS.reduce((s, f) => s + (Number(riskScores[f.key]) || 1), 0);
  let level = 'LOW';
  let cls = 'ok';
  let summary = 'Low operational risk. Standard CARs Part IX procedures apply.';
  if (total >= 12) {
    level = 'HIGH';
    cls = 'danger';
    summary = 'High operational risk — apply mitigations (VO, tighter ceiling, alternate site) or defer launch.';
  } else if (total >= 8) {
    level = 'MOD';
    cls = 'warn';
    summary = 'Moderate risk — brief mitigations, confirm emergency landing zone, and monitor margins closely.';
  }
  if (badge) {
    badge.textContent = `${level} • ${total}/15`;
    badge.className = `pill pill-${cls}`;
  }
  if (note) note.textContent = summary;
  if (telemRisk) {
    telemRisk.textContent = `${level} (${total}/15)`;
    telemRisk.className = `telem-v ${cls}`;
  }
}

document.getElementById('risk-matrix-list')?.addEventListener('click', (e) => {
  const btn = e.target.closest('.risk-lvl-btn');
  if (!btn) return;
  const key = btn.getAttribute('data-risk-key');
  const val = Number(btn.getAttribute('data-risk-val')) || 1;
  riskScores[key] = val;
  saveState();
  renderRiskMatrix();
});

// Interactive Site & Separation Map (Zero-Dependency OSM Slippy Tiles + SVG Separation Rings)
let mapZoom = 15;

function parseMapCoords() {
  const raw = document.getElementById('site-coords-input')?.value.trim() || '';
  const parts = raw.split(',').map((s) => Number(s.trim()));
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1]) && Math.abs(parts[0]) <= 85 && Math.abs(parts[1]) <= 180) {
    return { lat: parts[0], lng: parts[1] };
  }
  return { lat: 49.1747, lng: -123.1516 };
}

function latLngToWorldPx(lat, lng, z) {
  const scale = 256 * Math.pow(2, z);
  const x = ((lng + 180) / 360) * scale;
  const sinLat = Math.sin((lat * Math.PI) / 180);
  const y = (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * scale;
  return { x, y };
}

function worldPxToLatLng(x, y, z) {
  const scale = 256 * Math.pow(2, z);
  const lng = (x / scale) * 360 - 180;
  const n = Math.PI - (2 * Math.PI * y) / scale;
  const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
  return { lat, lng };
}

function getActiveBufferMeters() {
  return Core.getBufferMeters(selectedWeightClass, selectedMode);
}

function renderMissionMap() {
  const wrap = document.getElementById('mission-map-wrap');
  const tilesEl = document.getElementById('mission-map-tiles');
  const svg = document.getElementById('mission-map-overlay');
  if (!wrap || !tilesEl || !svg) return;

  const { lat, lng } = parseMapCoords();
  const w = wrap.clientWidth || 600;
  const h = wrap.clientHeight || 260;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);

  const world = latLngToWorldPx(lat, lng, mapZoom);
  const centerTileX = Math.floor(world.x / 256);
  const centerTileY = Math.floor(world.y / 256);
  const offsetX = world.x - centerTileX * 256;
  const offsetY = world.y - centerTileY * 256;
  const maxTile = Math.pow(2, mapZoom);

  // Render 5x3 OSM tiles around center when online
  const tileHtml = [];
  if (navigator.onLine) {
    for (let dx = -2; dx <= 2; dx += 1) {
      for (let dy = -1; dy <= 1; dy += 1) {
        const tx = ((centerTileX + dx) % maxTile + maxTile) % maxTile;
        const ty = centerTileY + dy;
        if (ty < 0 || ty >= maxTile) continue;
        const left = Math.round(w / 2 - offsetX + dx * 256);
        const top = Math.round(h / 2 - offsetY + dy * 256);
        tileHtml.push(`<img src="https://tile.openstreetmap.org/${mapZoom}/${tx}/${ty}.png" alt="" width="256" height="256" loading="lazy" style="position:absolute;left:${left}px;top:${top}px;width:256px;height:256px;max-width:none;opacity:0.9;" />`);
      }
    }
  }
  tilesEl.innerHTML = tileHtml.join('');
  tilesEl.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => { img.style.display = 'none'; });
  });

  const mPerPx = (156543.03392 * Math.cos((lat * Math.PI) / 180)) / Math.pow(2, mapZoom);
  const buf = getActiveBufferMeters();
  const bufR = Math.max(8, buf.m / mPerPx);
  const refMeters = mapZoom <= 12 ? 1852 : mapZoom <= 14 ? 500 : 100;
  const refLabel = mapZoom <= 12 ? '1 NM (Heliport)' : `${refMeters} m`;
  const refR = refMeters / mPerPx;
  const cx = w / 2;
  const cy = h / 2;

  svg.innerHTML = `
    <line x1="${cx}" y1="0" x2="${cx}" y2="${h}" stroke="var(--accent)" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="4 4"/>
    <line x1="0" y1="${cy}" x2="${w}" y2="${cy}" stroke="var(--accent)" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="4 4"/>
    <circle cx="${cx}" cy="${cy}" r="${refR.toFixed(1)}" fill="none" stroke="var(--warn)" stroke-opacity="0.65" stroke-width="1.5" stroke-dasharray="6 4"/>
    <text x="${cx.toFixed(1)}" y="${Math.max(14, cy - refR - 5).toFixed(1)}" fill="var(--warn)" font-size="10" font-weight="700" text-anchor="middle">${refLabel}</text>
    <circle cx="${cx}" cy="${cy}" r="${bufR.toFixed(1)}" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="2"/>
    <circle cx="${cx}" cy="${cy}" r="5" fill="var(--danger)" stroke="#ffffff" stroke-width="1.5"/>
  `;

  const zoomLbl = document.getElementById('map-zoom-label');
  const coordsLbl = document.getElementById('map-hud-coords');
  const ringLbl = document.getElementById('map-hud-ring');
  if (zoomLbl) zoomLbl.textContent = `Z${mapZoom}`;
  if (coordsLbl) coordsLbl.textContent = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
  if (ringLbl) ringLbl.textContent = `Buffer: ${buf.label}`;
}

document.getElementById('mission-map-wrap')?.addEventListener('click', (e) => {
  if (e.target.closest('.map-controls')) return;
  const wrap = document.getElementById('mission-map-wrap');
  const rect = wrap.getBoundingClientRect();
  const dx = e.clientX - rect.left - rect.width / 2;
  const dy = e.clientY - rect.top - rect.height / 2;
  const { lat, lng } = parseMapCoords();
  const world = latLngToWorldPx(lat, lng, mapZoom);
  const next = worldPxToLatLng(world.x + dx, world.y + dy, mapZoom);
  document.getElementById('site-coords-input').value = `${next.lat.toFixed(5)}, ${next.lng.toFixed(5)}`;
  captureSiteInputsToState();
  renderSolar();
  renderMissionMap();
  showToast(`Launch pin set: ${next.lat.toFixed(4)}, ${next.lng.toFixed(4)}`);
});

document.getElementById('map-zoom-in')?.addEventListener('click', () => {
  mapZoom = Math.min(17, mapZoom + 1);
  renderMissionMap();
});
document.getElementById('map-zoom-out')?.addEventListener('click', () => {
  mapZoom = Math.max(11, mapZoom - 1);
  renderMissionMap();
});
document.getElementById('map-center-gps')?.addEventListener('click', () => {
  document.getElementById('gps-btn')?.click();
});

// Live ICAO METAR Fetch
document.getElementById('metar-fetch-btn')?.addEventListener('click', () => {
  const icao = (document.getElementById('metar-icao-input')?.value || '').trim().toUpperCase();
  const statusEl = document.getElementById('metar-fetch-status');
  if (!/^[A-Z]{4}$/.test(icao)) {
    if (statusEl) {
      statusEl.textContent = 'Enter a valid 4-letter Canadian ICAO code (e.g., CYVR, CYYZ, CYUL, CYYC).';
      statusEl.classList.remove('hidden');
    }
    return;
  }
  if (statusEl) {
    statusEl.textContent = `Fetching live METAR for ${icao}...`;
    statusEl.classList.remove('hidden');
  }
  fetch(`https://aviationweather.gov/api/data/metar?ids=${encodeURIComponent(icao)}&format=raw`)
    .then((r) => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    })
    .then((raw) => {
      const cleaned = raw.trim().split('\n')[0];
      if (!cleaned || cleaned.length < 10) throw new Error('Empty METAR');
      document.getElementById('metar-input').value = cleaned;
      runMetarDecode();
      if (statusEl) statusEl.textContent = `Live METAR loaded for ${icao}.`;
    })
    .catch(() => {
      if (statusEl) statusEl.textContent = `Could not fetch ${icao} live (offline or CORS blocked) — paste raw METAR below or use a sample.`;
    });
});

// Density Altitude & Cold-LiPo Performance Calculator
function hydratePerfInputs() {
  const elev = document.getElementById('perf-elev');
  const temp = document.getElementById('perf-temp');
  const altim = document.getElementById('perf-altim');
  if (elev) elev.value = perfState.elev;
  if (temp) temp.value = perfState.temp;
  if (altim) altim.value = perfState.altim;
}

function renderPerformanceCalc() {
  const elev = Number(document.getElementById('perf-elev')?.value) || 0;
  const temp = Number(document.getElementById('perf-temp')?.value) || 0;
  const altim = Number(document.getElementById('perf-altim')?.value) || 29.92;
  perfState = { elev, temp, altim };

  const perf = Core.calcDensityAltitude(elev, temp, altim);
  const densityAlt = perf.densityAlt;

  let thrustLabel = 'Nominal';
  let thrustColor = 'var(--ok)';
  if (densityAlt >= 6000) { thrustLabel = 'High DA (-15%+ thrust)'; thrustColor = 'var(--danger)'; }
  else if (densityAlt >= 3000) { thrustLabel = 'Reduced (-5 to -10%)'; thrustColor = 'var(--warn)'; }

  let lipoLabel = '100% (Nominal)';
  let lipoColor = 'var(--ok)';
  let note = 'Air density and battery temperatures are within nominal operating range.';
  if (temp <= -10) {
    lipoLabel = '~65% (Severe Cold)';
    lipoColor = 'var(--danger)';
    note = 'Extreme cold: pre-warm LiPo packs to ≥ 20 °C before launch and hover 30s to check voltage sag.';
  } else if (temp <= 0) {
    lipoLabel = '~80% (Cold Derate)';
    lipoColor = 'var(--warn)';
    note = 'Freezing temperatures increase LiPo internal resistance. Pre-warm packs and land at ≥ 30% battery.';
  } else if (temp <= 10) {
    lipoLabel = '~90% (Cool)';
    lipoColor = 'var(--accent)';
    note = 'Cool ambient air: expect ~10% shorter flight endurance; monitor battery voltage under climb.';
  } else if (temp >= 35) {
    lipoLabel = '~90% (Heat Stress)';
    lipoColor = 'var(--warn)';
    note = 'High ambient heat & density altitude: watch motor/battery temps and avoid full-throttle sustained climbs.';
  }

  const daEl = document.getElementById('perf-da-val');
  const thEl = document.getElementById('perf-thrust-val');
  const lpEl = document.getElementById('perf-lipo-val');
  const ntEl = document.getElementById('perf-note');
  if (daEl) daEl.textContent = `${densityAlt.toLocaleString()} ft`;
  if (thEl) { thEl.textContent = thrustLabel; thEl.style.color = thrustColor; }
  if (lpEl) { lpEl.textContent = lipoLabel; lpEl.style.color = lipoColor; }
  if (ntEl) ntEl.textContent = note;
}

document.querySelectorAll('.perf-input').forEach((el) => {
  el.addEventListener('input', () => {
    renderPerformanceCalc();
    saveState();
  });
});

// Fleet & Crew Hub Tabs, Pilot Credentials & CAR 901.48 Maintenance Log
document.getElementById('fleet-tabs')?.addEventListener('click', (e) => {
  const btn = e.target.closest('.fleet-tab-btn');
  if (!btn) return;
  const target = btn.getAttribute('data-fleet-tab');
  document.querySelectorAll('.fleet-tab-btn').forEach((b) => {
    const active = b === btn;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.fleet-panel').forEach((p) => {
    p.classList.toggle('hidden', p.id !== 'fleet-panel-' + target);
  });
});

function renderPilotInputs() {
  const map = {
    'pilot-name-input': pilotProfile.name,
    'pilot-cert-input': pilotProfile.cert,
    'pilot-roca-input': pilotProfile.roca,
    'pilot-phone-input': pilotProfile.phone,
    'pilot-ins-input': pilotProfile.insurance
  };
  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el && el.value !== (val || '')) el.value = val || '';
  });
}

document.querySelectorAll('.pilot-input').forEach((el) => {
  el.addEventListener('input', () => {
    pilotProfile = {
      name: document.getElementById('pilot-name-input')?.value.trim() || '',
      cert: document.getElementById('pilot-cert-input')?.value.trim() || '',
      roca: document.getElementById('pilot-roca-input')?.value.trim() || '',
      phone: document.getElementById('pilot-phone-input')?.value.trim() || '',
      insurance: document.getElementById('pilot-ins-input')?.value.trim() || ''
    };
    saveState();
  });
});

function renderMaintenance() {
  const acSel = document.getElementById('maint-aircraft');
  const dateEl = document.getElementById('maint-date');
  const listEl = document.getElementById('maint-list');
  if (acSel) {
    const prev = acSel.value;
    acSel.innerHTML = aircraftProfiles
      .map((p) => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)} (${escapeHtml(p.reg || 'Micro')})</option>`)
      .join('');
    if (prev && aircraftProfiles.some((p) => p.name === prev)) acSel.value = prev;
  }
  if (dateEl && !dateEl.value) dateEl.value = new Date().toISOString().slice(0, 10);
  const byEl = document.getElementById('maint-by');
  if (byEl && !byEl.value && pilotProfile.name) byEl.value = pilotProfile.name;
  if (!listEl) return;

  if (maintenanceLogs.length === 0) {
    listEl.innerHTML = '<div style="font-size:12px; color:var(--text-faint); text-align:center; padding:12px;">No CAR 901.48 maintenance records logged yet (retain ≥ 24 months).</div>';
    return;
  }

  const todayStr = new Date().toISOString().slice(0, 10);
  listEl.innerHTML = maintenanceLogs
    .map((m) => {
      const overdue = m.due && m.due < todayStr;
      return `
        <div class="subcard row-start">
          <div>
            <div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px; margin-bottom:2px;">
              <span class="mono">${escapeHtml(m.date)}</span>
              <strong style="font-size:13px;">${escapeHtml(m.type)}</strong>
              ${m.due ? `<span class="pill ${overdue ? 'pill-danger' : 'pill-ok'}" style="padding:1px 7px; font-size:10.5px;">${overdue ? 'Overdue' : 'Due'} ${escapeHtml(m.due)}</span>` : ''}
            </div>
            <div style="font-size:11.5px; color:var(--text-muted);">
              ${escapeHtml(m.aircraft)}${m.performedBy ? ` • By: ${escapeHtml(m.performedBy)}` : ''}${m.notes ? ` • ${escapeHtml(m.notes)}` : ''}
            </div>
          </div>
          <button type="button" data-maint-del="${escapeHtml(m.id)}" class="maint-del-btn btn btn-danger" style="padding:4px 8px; font-size:11px;">✕</button>
        </div>
      `;
    })
    .join('');
}

document.getElementById('maint-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  maintenanceLogs.unshift({
    id: 'maint-' + Date.now(),
    aircraft: document.getElementById('maint-aircraft').value,
    type: document.getElementById('maint-type').value,
    date: document.getElementById('maint-date').value,
    due: document.getElementById('maint-due').value,
    performedBy: document.getElementById('maint-by')?.value.trim() || pilotProfile.name || '',
    notes: document.getElementById('maint-notes').value.trim()
  });
  saveState();
  e.target.reset();
  document.getElementById('maint-date').value = new Date().toISOString().slice(0, 10);
  renderMaintenance();
  showToast('Maintenance record logged (CAR 901.48).');
});

// 1-Tap Recency Pill -> Opens Fleet & Crew directly on Pilot & Docs tab
document.getElementById('recency-pill')?.addEventListener('click', () => {
  const pilotTab = document.querySelector('.fleet-tab-btn[data-fleet-tab="pilot"]');
  if (pilotTab) pilotTab.click();
  openModal(document.getElementById('profiles-modal'));
  setTimeout(() => document.getElementById('recency-date-input')?.focus(), 50);
});

document.getElementById('maint-list')?.addEventListener('click', (e) => {
  const del = e.target.closest('.maint-del-btn');
  if (!del) return;
  const id = del.getAttribute('data-maint-del');
  maintenanceLogs = maintenanceLogs.filter((m) => m.id !== id);
  saveState();
  renderMaintenance();
});

// Telemetry Navigation, Online/Offline Indicator & PWA Install Prompt
document.querySelectorAll('[data-telem-nav]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeTab = btn.getAttribute('data-telem-nav');
    render();
  });
});

function updateNetStatus() {
  const el = document.getElementById('telem-net');
  if (!el) return;
  const online = navigator.onLine;
  el.innerHTML = `<span class="net-dot ${online ? '' : 'offline'}" aria-hidden="true"></span>${online ? 'Online' : 'Offline Ready'}`;
}
window.addEventListener('online', () => { updateNetStatus(); renderMissionMap(); });
window.addEventListener('offline', () => { updateNetStatus(); renderMissionMap(); });

let deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  document.getElementById('pwa-install-btn')?.classList.remove('hidden');
});
document.getElementById('pwa-install-btn')?.addEventListener('click', async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  document.getElementById('pwa-install-btn')?.classList.add('hidden');
});

// Bilingual EN / FR Support (Canadian CARs Part IX)
const I18N = {
  en: {
    btn_emergency: 'Emergency',
    btn_clearance: 'Clearance',
    btn_aidememoire: 'Aide-Mémoire',
    btn_share: 'Share',
    btn_fleet: 'Fleet & Crew',
    telem_wind: 'Wind Load',
    telem_twilight: 'Civil Twilight',
    telem_risk: 'Risk Score',
    telem_kp: 'Kp Index',
    telem_net: 'Network',
    tab_checklist: 'Checklist',
    tab_site: 'Site & Wind',
    tab_logbook: 'Logbook',
    tab_exam: 'Exam',
    lbl_icing: 'Icing or expected icing conditions present',
    hdr_forecast: '6-Hour Wind & Gust Forecast',
    sub_forecast: 'Hourly gusts vs. aircraft limit • Auto-loads with Fetch Live Wind',
    btn_load_forecast: 'Load 6h Forecast',
    msg_forecast_empty: 'Tap "Load 6h Forecast" or "Fetch Live Wind" to view upcoming hourly gusts and precipitation.',
    hdr_exam: 'Advanced & Level 1 Complex Exam Prep',
    hdr_sop: 'Mission SOP',
    sop_1_desk: 'Drone & Mode',
    sop_1_mob: 'Drone',
    sop_2_desk: 'Site & Sky',
    sop_2_mob: 'Site',
    sop_3_desk: 'Fit & Legal',
    sop_3_mob: 'Checks',
    sop_4_desk: 'Fly & Log',
    sop_4_mob: 'Fly',
    hdr_readiness: 'Flight Readiness',
    hdr_timer: 'Flight Timer',
    btn_print: 'Print / PDF Survey',
    btn_reset: 'Reset',
    hdr_log_form: 'Log Completed Flight',
    hdr_fr: 'Flight Review Trainer • TP 15395 / Std 921.02',
    fr_tab_checklist: 'Checklist',
    fr_tab_oral: 'Oral Q&A (18)',
    fr_tab_maneuvers: 'Maneuvers (5)',
    fr_tab_brief: '60s Briefing'
  },
  fr: {
    btn_emergency: 'Urgence',
    btn_clearance: 'Autorisation',
    btn_aidememoire: 'Aide-Mémoire',
    btn_share: 'Partager',
    btn_fleet: 'Flotte & Équipage',
    telem_wind: 'Charge vent',
    telem_twilight: 'Crépuscule civil',
    telem_risk: 'Risque',
    telem_kp: 'Indice Kp',
    telem_net: 'Réseau',
    tab_checklist: 'Vérifications',
    tab_site: 'Site & Vent',
    tab_logbook: 'Carnet de vol',
    tab_exam: 'Examen',
    lbl_icing: 'Conditions de givrage présentes ou prévues',
    hdr_forecast: 'Prévisions vent & rafales (6 h)',
    sub_forecast: 'Rafales horaires vs limite de l’appareil • Chargé avec Météo en direct',
    btn_load_forecast: 'Charger prévisions 6 h',
    msg_forecast_empty: 'Appuyez sur « Charger prévisions 6 h » pour voir les rafales et précipitations à venir.',
    hdr_exam: 'Examen Avancé & Complexe Niveau 1 (BVLOS)',
    hdr_sop: 'SOP Mission',
    sop_1_desk: 'Appareil & Mode',
    sop_1_mob: 'Drone',
    sop_2_desk: 'Site & Ciel',
    sop_2_mob: 'Site',
    sop_3_desk: 'Aptitude & Règles',
    sop_3_mob: 'Vérif.',
    sop_4_desk: 'Vol & Carnet',
    sop_4_mob: 'Vol',
    hdr_readiness: 'Préparation au vol',
    hdr_timer: 'Chrono de vol',
    btn_print: 'Imprimer / PDF',
    btn_reset: 'Réinitialiser',
    hdr_log_form: 'Enregistrer un vol',
    hdr_fr: 'Préparation Révision en vol • TP 15395 / Norme 921.02',
    fr_tab_checklist: 'Liste',
    fr_tab_oral: 'Oral (18)',
    fr_tab_maneuvers: 'Manœuvres (5)',
    fr_tab_brief: 'Briefing 60 s'
  }
};

function applyLanguage() {
  const dict = I18N[currentLang] || I18N.en;
  document.documentElement.setAttribute('lang', currentLang);
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  const langBtn = document.getElementById('lang-toggle-btn');
  if (langBtn) {
    langBtn.textContent = currentLang === 'en' ? 'FR' : 'EN';
    langBtn.setAttribute('aria-label', currentLang === 'en' ? 'Passer en français' : 'Switch to English');
  }
  if (typeof window.RPASI18N?.apply === 'function') {
    window.RPASI18N.apply(currentLang, document.body);
  }
}

document.getElementById('lang-toggle-btn')?.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'fr' : 'en';
  saveState();
  render();
  showToast(currentLang === 'fr' ? 'Langue : Français (Canada)' : 'Language: English (Canada)');
});

// 4-Step Mission SOP Battle Rhythm
function renderSopStrip() {
  const s1 = document.getElementById('sop-step-1');
  const s2 = document.getElementById('sop-step-2');
  const s3 = document.getElementById('sop-step-3');
  const s4 = document.getElementById('sop-step-4');
  const hint = document.getElementById('sop-status-hint');
  if (!s1 || !s2 || !s3 || !s4) return;

  const s2Sub = document.getElementById('sop-step-2-sub');
  const s3Sub = document.getElementById('sop-step-3-sub');
  const s4Sub = document.getElementById('sop-step-4-sub');

  // Step 1: Drone & Mode
  s1.querySelector('.sop-num').textContent = '✓';

  // Step 2: Site & Sky
  s2.classList.toggle('done', !siteHasHardBlocker);
  s2.classList.toggle('blocked', siteHasHardBlocker);
  s2.querySelector('.sop-num').textContent = siteHasHardBlocker ? '!' : '✓';
  if (s2Sub) s2Sub.textContent = siteHasHardBlocker ? 'Limit exceeded — tap to fix' : 'Within wind & airspace limits';

  // Step 3: Fit & Legal Checks
  const recencyBlocked = recencyIsExpired && selectedWeightClass !== 'micro';
  const step3Ok = checklistAllComplete && !recencyBlocked;
  s3.classList.toggle('done', step3Ok);
  s3.classList.toggle('blocked', recencyBlocked);
  s3.querySelector('.sop-num').textContent = recencyBlocked ? '!' : step3Ok ? '✓' : '3';
  if (s3Sub) {
    s3Sub.textContent = recencyBlocked
      ? '24-mo recency expired'
      : step3Ok
        ? 'All checks verified'
        : document.getElementById('progress-text')?.textContent || 'Tick pre-flight checks';
  }

  // Step 4: Fly & Log
  const todayStr = new Date().toISOString().slice(0, 10);
  const flewToday = flightStartedAt !== null || flightAccumulatedMs > 0 || flightLogs.some((l) => l.date === todayStr);
  s4.classList.toggle('done', flewToday);
  s4.querySelector('.sop-num').textContent = flewToday ? '✓' : '4';
  if (s4Sub) s4Sub.textContent = flightStartedAt !== null ? 'Timer running...' : flewToday ? 'Flight active / logged' : 'Start timer & log flight';

  if (hint) {
    if (siteHasHardBlocker) hint.textContent = 'HOLD • Step 2: Site/weather limit exceeded';
    else if (recencyBlocked) hint.textContent = 'HOLD • Step 3: Update 24-mo recency in Fleet';
    else if (!checklistAllComplete) hint.textContent = 'NEXT • Step 3: Tick pre-flight checks below';
    else hint.textContent = 'GREEN LIGHT • Step 4: Cleared to launch & start timer';
  }
}

document.querySelectorAll('[data-sop-nav]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeTab = btn.getAttribute('data-sop-nav');
    render();
  });
});

const prevRenderV21 = render;
render = function () {
  prevRenderV21();
  renderRiskMatrix();
  renderMissionMap();
  renderPerformanceCalc();
  renderForecastStrip();
  renderPilotInputs();
  renderMaintenance();
  renderSavedSites();
  updateNetStatus();
  renderSopStrip();
  applyLanguage();
};

hydrateSiteInputsFromState();
hydratePerfInputs();
syncActiveProfileToForms();
renderFlightTimerDisplay();
if (flightStartedAt !== null) startFlightTimerLoop();
startQuizSession('quick');
render();
