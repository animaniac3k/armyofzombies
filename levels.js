// ============================================================================
// ARMY OF ZOMBIES: CHRONICLES OF FATHER JOHNATHAN BLACKWOOD
// Level Definitions, Palettes, Parallax Specs, Enemies, Bosses & Stage Layouts
// ============================================================================

window.GAME_WEAPONS = {
  fist: {
    id: 'fist',
    name: 'Consecrated Fists',
    shortName: 'FISTS',
    color: '#fde047',
    accent: '#ffffff',
    cooldown: 0.22,
    speed: 0,
    damage: 1,
    maxOnScreen: 1,
    description: 'Default close-quarters knuckle strike. Always ready when no relic is held.'
  },
  crucifix: {
    id: 'crucifix',
    name: 'Consecrated Iron Crucifix',
    shortName: 'CRUCIFIX',
    color: '#90e0ef',
    accent: '#ffffff',
    cooldown: 0.22,
    speed: 500,
    damage: 1,
    maxOnScreen: 3,
    description: 'Spinning silver-iron cross that bends under gravity toward the floor by the edge of the screen.'
  },
  goldcross: {
    id: 'goldcross',
    name: 'Sanctified Silver Cross',
    shortName: 'SILVER CROSS',
    color: '#e2e8f0',
    accent: '#ffffff',
    cooldown: 0.2,
    speed: 680,
    damage: 1.5,
    maxOnScreen: 3,
    description: 'Sanctified Stage III+ silver cross that flies faster and flatter across the entire screen.'
  },
  holywater: {
    id: 'holywater',
    name: 'Holy Water Flask',
    shortName: 'HOLY WATER',
    color: '#38bdf8',
    accent: '#bae6fd',
    cooldown: 0.36,
    speed: 330,
    damage: 2,
    maxOnScreen: 2,
    description: 'Lobbed blessed flask that shatters on stone into lingering sanctified blue flames.'
  },
  sword: {
    id: 'sword',
    name: 'Consecrated Broadsword',
    shortName: 'SWORD',
    color: '#fbbf24',
    accent: '#fef08a',
    cooldown: 0.34,
    speed: 0,
    damage: 2.5,
    maxOnScreen: 1,
    description: 'Close-range consecrated broadsword slash that fells regular undead in one strike and shatters enemy projectiles.'
  },
  daggers: {
    id: 'daggers',
    name: "Martyr's Silver Daggers",
    shortName: 'DAGGERS',
    color: '#e2e8f0',
    accent: '#f472b6',
    cooldown: 0.16,
    speed: 620,
    damage: 1,
    maxOnScreen: 6,
    description: 'Rapid twin silver blades launched in tandem—ideal for flying harpies and nimble bosses.'
  }
};

window.GAME_LEVELS = [
  {
    id: 1,
    roman: 'I',
    title: "St. Cuthbert's Kirk & Graveyard",
    subtitle: 'Midnight Arrival at the Border Parish',
    location: 'Cheviot Borderland, Northern England',
    story:
      'Parish rolls at St. Cuthbert’s Kirk tie green grave-rot straight to the First Seal, where grasping sexton Angus hoards burial silver and bars the vault.',
    mockupCaption:
      'Johnathan in Iron-Clad Templar Cassock leaps past tilted Celtic crosses and catacomb stairs while hurling a Consecrated Crucifix at Angus the Risen Sexton.',
    stageLength: 5980,
    checkpointX: 2990,
    bossArenaX: 5330,
    palette: {
      skyTop: '#070d18',
      skyBottom: '#162742',
      moonColor: '#dbeafe',
      moonType: 'full_pale',
      farColor: '#101d32',
      midColor: '#182b47',
      nearColor: '#233b5c',
      groundTop: '#334e68',
      groundFill: '#0e1726',
      accentColor: '#4dd0e1',
      fogColor: 'rgba(77, 208, 225, 0.18)',
      weatherType: 'mist'
    },
    parallaxTags: [
      '0.05x Pale Harvest Moon & Drifting Clouds',
      '0.15x Cheviot Crags & Old Kirk Rose Window',
      '0.35x Ruined Abbey Arches & Yew Trees',
      '0.65x Tilted Celtic Crosses & Crypt Stairs',
      '1.20x Rolling Cyan Graveyard Ground Fog'
    ],
    enemies: [
      {
        type: 'grave_zombie',
        name: 'Mud-Risen Corpse',
        hp: 2,
        speed: 68,
        width: 30,
        height: 46,
        behavior: 'lurch',
        score: 100
      },
      {
        type: 'crypt_skeleton',
        name: 'Crypt Bone-Thrower',
        hp: 2,
        speed: 52,
        width: 28,
        height: 48,
        behavior: 'throw_arc',
        score: 180
      },
      {
        type: 'night_crow',
        name: 'Carrion Night-Crow',
        hp: 1,
        speed: 132,
        width: 32,
        height: 24,
        behavior: 'swoop',
        score: 140
      }
    ],
    boss: {
      name: 'Angus the Sexton',
      title: 'Keeper of the First Seal',
      maxHp: 38,
      width: 78,
      height: 106,
      colorPrimary: '#475569',
      colorSecondary: '#4dd0e1',
      attacks: ['Spade-Bell Sweep', 'Gravestone Heave', 'Graveyard Leap'],
      lore: 'St. Cuthbert’s grasping sexton, pocketing burial coin while guarding the First Shield he insists protects his parish.'
    },
    platforms: [
{ x: 310, y: 295, w: 120, h: 16 },
{ x: 550, y: 245, w: 140, h: 16 },
{ x: 830, y: 295, w: 110, h: 16 },
{ x: 1120, y: 250, w: 150, h: 16 },
{ x: 1430, y: 285, w: 130, h: 16 },
{ x: 1740, y: 235, w: 150, h: 16 },
{ x: 2080, y: 280, w: 130, h: 16 },
{ x: 2370, y: 250, w: 110, h: 16 },
{ x: 2650, y: 285, w: 120, h: 16 },
{ x: 3000, y: 245, w: 150, h: 16 },
{ x: 3330, y: 290, w: 130, h: 16 },
{ x: 3670, y: 240, w: 150, h: 16 },
{ x: 4020, y: 285, w: 140, h: 16 },
{ x: 4360, y: 235, w: 150, h: 16 },
{ x: 4720, y: 280, w: 140, h: 16 },
{ x: 5030, y: 245, w: 120, h: 16 },
{ x: 5450, y: 285, w: 130, h: 16 }
    ],
    pits: [
{ x: 730, w: 72 },
{ x: 1590, w: 120 },
{ x: 2810, w: 170 },
{ x: 3890, w: 82 },
{ x: 4590, w: 78 }
    ],
    bridges: [
{ x: 1590, w: 120 },
{ x: 2810, w: 170, brokenGap: { offset: 56, w: 58 } }
    ],
    chests: [
{ x: 600, y: 245, reward: 'holywater' },
{ x: 1810, y: 235, reward: 'armor' },
{ x: 2400, y: 250, reward: 'crucifix' },
{ x: 3740, y: 240, reward: 'holywater' },
{ x: 4420, y: 235, reward: 'armor' }
    ]
  },

  {
    id: 2,
    roman: 'II',
    title: 'The Plagued Village of Crossmoor',
    subtitle: 'Flames Over the Border Hamlet',
    location: 'Crossmoor Parish, Northumberland',
    story:
      'Escaped farmers swear blight burst out around Crossmoor’s market well, where ruthless Guildmaster Haldane hoards supplies and guards the Second Shield.',
    mockupCaption:
      'Johnathan tosses Holy Water Flasks creating blue sacred flames against Master Haldane the Butcher beside Crossmoor’s blazing charnel cart.',
    stageLength: 6240,
    checkpointX: 3120,
    bossArenaX: 5510,
    palette: {
      skyTop: '#1a0707',
      skyBottom: '#571b0d',
      moonColor: '#fb923c',
      moonType: 'smoke_sun',
      farColor: '#36110a',
      midColor: '#4c180f',
      nearColor: '#662417',
      groundTop: '#92400e',
      groundFill: '#240b06',
      accentColor: '#ff8f00',
      fogColor: 'rgba(255, 143, 0, 0.16)',
      weatherType: 'embers'
    },
    parallaxTags: [
      '0.05x Ember-Lit Sky & Rolling Smoke Plumes',
      '0.15x Burning Windmill & Village Belltower',
      '0.35x Blazing Tudor Cottages & Tavern Signs',
      '0.65x Overturned Plague Carts & Market Stalls',
      '1.20x Rising Sparks & Drifting Ash Embers'
    ],
    enemies: [
      {
        type: 'plague_hound',
        name: 'Rabid Plague-Hound',
        hp: 2,
        speed: 122,
        width: 38,
        height: 28,
        behavior: 'leap',
        score: 160
      },
      {
        type: 'frenzied_villager',
        name: 'Zombified Townsman',
        hp: 2,
        speed: 92,
        width: 28,
        height: 46,
        behavior: 'sprint',
        score: 150
      },
      {
        type: 'apothecary_bomber',
        name: 'Mad Apothecary',
        hp: 2,
        speed: 48,
        width: 30,
        height: 48,
        behavior: 'lob_fire',
        score: 210
      },
      {
        type: 'night_crow',
        name: 'Plague Ash-Crow',
        hp: 1,
        speed: 134,
        width: 32,
        height: 24,
        behavior: 'swoop',
        score: 140
      }
    ],
    boss: {
      name: 'Master Haldane',
      title: 'Keeper of the Second Seal',
      maxHp: 37,
      width: 84,
      height: 102,
      colorPrimary: '#7f1d1d',
      colorSecondary: '#ff8f00',
      attacks: ['Boomerang Cleaver', 'Quarantine Fire-Pitch', 'Butcher Bull Charge'],
      lore: 'Crossmoor’s profiteering butcher-master, rationing streets at blade-point behind his Second Shield.'
    },
    platforms: [
{ x: 290, y: 290, w: 140, h: 16 },
{ x: 560, y: 235, w: 150, h: 16 },
{ x: 870, y: 295, w: 120, h: 16 },
{ x: 1170, y: 245, w: 160, h: 16 },
{ x: 1480, y: 290, w: 130, h: 16 },
{ x: 1810, y: 235, w: 150, h: 16 },
{ x: 2130, y: 280, w: 140, h: 16 },
{ x: 2420, y: 240, w: 120, h: 16 },
{ x: 2740, y: 280, w: 140, h: 16 },
{ x: 3090, y: 235, w: 150, h: 16 },
{ x: 3430, y: 285, w: 130, h: 16 },
{ x: 3780, y: 240, w: 150, h: 16 },
{ x: 4130, y: 290, w: 140, h: 16 },
{ x: 4480, y: 235, w: 150, h: 16 },
{ x: 4850, y: 280, w: 140, h: 16 },
{ x: 5170, y: 240, w: 120, h: 16 },
{ x: 5630, y: 280, w: 140, h: 16 }
    ],
    pits: [
{ x: 780, w: 65 },
{ x: 1640, w: 145 },
{ x: 2980, w: 72 },
{ x: 3960, w: 155 },
{ x: 4720, w: 75 }
    ],
    bridges: [
{ x: 1640, w: 145 },
{ x: 3960, w: 155, brokenGap: { offset: 50, w: 55 } }
    ],
    chests: [
{ x: 640, y: 235, reward: 'armor' },
{ x: 1250, y: 245, reward: 'crucifix' },
{ x: 2210, y: 280, reward: 'holywater' },
{ x: 3850, y: 240, reward: 'holywater' },
{ x: 4560, y: 235, reward: 'armor' }
    ]
  },

  {
    id: 3,
    roman: 'III',
    title: 'The Caledonian Blackwood & Moors',
    subtitle: 'Flight North Toward Edinburgh',
    location: 'Scottish Borders Wilderness',
    story:
      'Border rangers trace emerald bog-rot spreading from Morholt’s stone cairn, while Highland warriors bar the Blackwood pass around the Third Shield.',
    mockupCaption:
      'Johnathan in Golden Archangel Vestments double-jumps over moss-clad clansmen and bog wisps to hurl the Consecrated Broadsword at Morholt the Wicker-Stag.',
    stageLength: 6500,
    checkpointX: 3250,
    bossArenaX: 5770,
    palette: {
      skyTop: '#041411',
      skyBottom: '#0f362c',
      moonColor: '#a7f3d0',
      moonType: 'aurora',
      farColor: '#09241e',
      midColor: '#123b31',
      nearColor: '#1b5043',
      groundTop: '#2e6f5b',
      groundFill: '#071a15',
      accentColor: '#69f0ae',
      fogColor: 'rgba(105, 240, 174, 0.16)',
      weatherType: 'fireflies'
    },
    parallaxTags: [
      '0.05x Emerald Aurora Ribbons & Starfield',
      '0.15x Jagged Highland Crags & Distant Loch',
      '0.35x Towering Scots Pines & Rune Standing Stones',
      '0.65x Timber Bog Bridges & Gnarled Brambles',
      '1.20x Glowing Peat Fireflies & Canopy Mist'
    ],
    enemies: [
      {
        type: 'moss_clansman',
        name: 'Moss-Bound Clansman',
        hp: 3,
        speed: 62,
        width: 32,
        height: 48,
        behavior: 'shield_march',
        score: 170
      },
      {
        type: 'briar_stalker',
        name: 'Briar-Stalker',
        hp: 2,
        speed: 98,
        width: 30,
        height: 44,
        behavior: 'leap',
        score: 190
      },
      {
        type: 'bog_wisp',
        name: 'Bog Will-o’-Wisp',
        hp: 2,
        speed: 80,
        width: 24,
        height: 24,
        behavior: 'homing_wisp',
        score: 150
      },
      {
        type: 'crypt_bat',
        name: 'Blackwood Blood-Bat',
        hp: 2,
        speed: 135,
        width: 30,
        height: 24,
        behavior: 'swoop',
        score: 165
      },
      {
        type: 'fallen_priest',
        name: 'Zombified Parish Priest',
        hp: 2,
        speed: 52,
        width: 30,
        height: 48,
        behavior: 'cult_bolt',
        score: 190
      }
    ],
    boss: {
      name: 'Morholt',
      title: 'Keeper of the Third Seal',
      maxHp: 43,
      width: 90,
      height: 120,
      colorPrimary: '#365314',
      colorSecondary: '#69f0ae',
      attacks: ['Antler Trampler Charge', 'Thorn-Root Eruption', 'Peat Wisp Swarm'],
      lore: 'Proud Highland guardian clinging to the Third Shield in defiance of Edinburgh—though his stones look burned from below.'
    },
    platforms: [
{ x: 320, y: 295, w: 140, h: 16 },
{ x: 600, y: 235, w: 160, h: 16 },
{ x: 910, y: 280, w: 130, h: 16 },
{ x: 1200, y: 225, w: 150, h: 16 },
{ x: 1500, y: 285, w: 140, h: 16 },
{ x: 1830, y: 240, w: 160, h: 16 },
{ x: 2180, y: 275, w: 140, h: 16 },
{ x: 2480, y: 230, w: 130, h: 16 },
{ x: 2890, y: 275, w: 130, h: 16 },
{ x: 3260, y: 235, w: 150, h: 16 },
{ x: 3630, y: 285, w: 140, h: 16 },
{ x: 3980, y: 230, w: 150, h: 16 },
{ x: 4360, y: 280, w: 140, h: 16 },
{ x: 4710, y: 235, w: 150, h: 16 },
{ x: 5080, y: 275, w: 140, h: 16 },
{ x: 5430, y: 230, w: 130, h: 16 },
{ x: 5900, y: 275, w: 140, h: 16 }
    ],
    pits: [
{ x: 820, w: 68 },
{ x: 1370, w: 115 },
{ x: 2390, w: 68 },
{ x: 3150, w: 70 },
{ x: 4160, w: 185 },
{ x: 5330, w: 70 }
    ],
    bridges: [
{ x: 1370, w: 115 },
{ x: 4160, w: 185, brokenGap: { offset: 60, w: 62 } }
    ],
    chests: [
{ x: 680, y: 235, reward: 'armor' },
{ x: 1270, y: 225, reward: 'goldcross' },
{ x: 2260, y: 275, reward: 'holywater' },
{ x: 4050, y: 230, reward: 'sword' },
{ x: 4780, y: 235, reward: 'armor' }
    ]
  },

  {
    id: 4,
    roman: 'IV',
    title: 'The Storm-Lashed Firth Viaduct',
    subtitle: 'Coastal Siege Before the Capital',
    location: 'Firth of Forth Viaduct & Sea Keep',
    story:
      'Fleeing sailors report drowned hordes climbing Firth Viaduct beside Lord Hepburn’s toll-gate, raising sharp doubts over both Hepburn and Edinburgh’s orders.',
    mockupCaption:
      'Beneath lightning-lit viaduct arches and crashing North Sea waves, Johnathan performs a Sacred Dodge Roll past pistol fire from Lord Hepburn atop his skeletal warhorse.',
    stageLength: 6760,
    checkpointX: 3380,
    bossArenaX: 6030,
    palette: {
      skyTop: '#050b1a',
      skyBottom: '#152e52',
      moonColor: '#bae6fd',
      moonType: 'storm_lightning',
      farColor: '#0c1c36',
      midColor: '#163159',
      nearColor: '#214575',
      groundTop: '#3b648f',
      groundFill: '#081326',
      accentColor: '#80d8ff',
      fogColor: 'rgba(128, 216, 255, 0.16)',
      weatherType: 'rain'
    },
    parallaxTags: [
      '0.05x Forked Lightning & Storm Clouds',
      '0.15x Wrecked Galleon & Crashing Firth Surf',
      '0.35x Towering Roman-Scottish Viaduct Arches',
      '0.65x Flooded Causeway & Mooring Chains',
      '1.20x Driving Rain Sheets & Sea Spray'
    ],
    enemies: [
      {
        type: 'kelpie_crawler',
        name: 'Barnacle Mire-Crawler',
        hp: 2,
        speed: 92,
        width: 32,
        height: 22,
        behavior: 'low_crawl',
        score: 195
      },
      {
        type: 'drowned_pikeman',
        name: 'Drowned Sea-Pikeman',
        hp: 3,
        speed: 72,
        width: 32,
        height: 48,
        behavior: 'lurch',
        score: 180
      },
      {
        type: 'sea_harpy',
        name: 'Gargoyle Sea-Harpy',
        hp: 2,
        speed: 135,
        width: 36,
        height: 30,
        behavior: 'swoop',
        score: 210
      },
      {
        type: 'risen_knight',
        name: 'Zombified Bridge Knight',
        hp: 4,
        speed: 68,
        width: 34,
        height: 50,
        behavior: 'shield_march',
        score: 250
      },
      {
        type: 'dragoon_musketeer',
        name: 'Risen Dragoon Musketeer',
        hp: 3,
        speed: 52,
        width: 32,
        height: 48,
        behavior: 'musket_shot',
        score: 240
      }
    ],
    boss: {
      name: 'Lord Hepburn',
      title: 'Keeper of the Fourth Seal',
      maxHp: 48,
      width: 102,
      height: 112,
      colorPrimary: '#1e3a8a',
      colorSecondary: '#80d8ff',
      attacks: ['Bridge Cavalry Gallop', 'Storm-Lance Lightning', 'Flintlock Pistol Spread'],
      lore: 'Ambitious border commander levying river tolls behind the Fourth Shield, adamant the sea-dark rises from beneath.'
    },
    platforms: [
{ x: 310, y: 290, w: 140, h: 16 },
{ x: 600, y: 235, w: 150, h: 16 },
{ x: 910, y: 280, w: 130, h: 16 },
{ x: 1220, y: 230, w: 160, h: 16 },
{ x: 1550, y: 285, w: 140, h: 16 },
{ x: 1880, y: 235, w: 150, h: 16 },
{ x: 2240, y: 275, w: 140, h: 16 },
{ x: 2550, y: 235, w: 130, h: 16 },
{ x: 2990, y: 275, w: 140, h: 16 },
{ x: 3390, y: 235, w: 150, h: 16 },
{ x: 3770, y: 285, w: 140, h: 16 },
{ x: 4130, y: 230, w: 160, h: 16 },
{ x: 4520, y: 280, w: 140, h: 16 },
{ x: 4900, y: 235, w: 150, h: 16 },
{ x: 5290, y: 275, w: 140, h: 16 },
{ x: 5660, y: 235, w: 130, h: 16 },
{ x: 6160, y: 275, w: 140, h: 16 }
    ],
    pits: [
{ x: 810, w: 70 },
{ x: 1410, w: 120 },
{ x: 2450, w: 70 },
{ x: 3145, w: 205 },
{ x: 4410, w: 74 },
{ x: 5540, w: 72 }
    ],
    bridges: [
{ x: 1410, w: 120 },
{ x: 3145, w: 205, brokenGap: { offset: 70, w: 64 } }
    ],
    chests: [
{ x: 680, y: 235, reward: 'goldcross' },
{ x: 1310, y: 230, reward: 'armor' },
{ x: 2310, y: 275, reward: 'sword' },
{ x: 4210, y: 230, reward: 'holywater' },
{ x: 4980, y: 235, reward: 'armor' }
    ]
  },

  {
    id: 5,
    roman: 'V',
    title: 'Plague-Stricken Old Town Edinburgh',
    subtitle: 'The Royal Mile Under a Blood Moon',
    location: 'Old Town & St. Giles Precinct, Edinburgh',
    story:
      'Fever charts nail the Old Town plague to Bailiff Crichton’s Tolbooth barricade—yet the magistrate points a fearful finger straight toward St. Giles.',
    mockupCaption:
      'In tattered priestly drawers after an armor break, Johnathan unleashes a vertical Consecrated Crucifix upward at Vaelgor swooping above the Royal Mile.',
    stageLength: 7020,
    checkpointX: 3510,
    bossArenaX: 6290,
    palette: {
      skyTop: '#100409',
      skyBottom: '#521520',
      moonColor: '#dc2626',
      moonType: 'blood_moon',
      farColor: '#1d0910',
      midColor: '#2a1c20',
      nearColor: '#3d282f',
      groundTop: '#4d3035',
      groundFill: '#120b0e',
      accentColor: '#f59e0b',
      fogColor: 'rgba(220, 38, 38, 0.14)',
      weatherType: 'ash'
    },
    parallaxTags: [
      '0.05x Giant Blood Moon & St. Giles Crown Beam',
      '0.15x Edinburgh Castle Rock & Royal Mile Ridge',
      '0.35x 1689 Jettied "Lands" & Crow-Step Gables',
      '0.65x Stone Pends, Plague Doors & Cresset Torches',
      '1.20x Chimney Soot & Hearth Sparks'
    ],
    enemies: [
      {
        type: 'lantern_wraith',
        name: 'Tolbooth Lantern-Wraith',
        hp: 3,
        speed: 74,
        width: 28,
        height: 40,
        behavior: 'diagonal_ring',
        score: 250
      },
      {
        type: 'village_woman',
        name: 'Plague-Stricken Townsfolk',
        hp: 3,
        speed: 88,
        width: 28,
        height: 46,
        behavior: 'sprint',
        score: 210
      },
      {
        type: 'royal_halberdier',
        name: 'Infected Royal Halberdier',
        hp: 4,
        speed: 72,
        width: 34,
        height: 50,
        behavior: 'shield_march',
        score: 220
      },
      {
        type: 'plague_cultist',
        name: 'Plague-Doctor Cultist',
        hp: 3,
        speed: 56,
        width: 30,
        height: 48,
        behavior: 'cult_bolt',
        score: 260
      },
      {
        type: 'roof_gargoyle',
        name: 'Scuttling Roof-Gargoyle',
        hp: 2,
        speed: 138,
        width: 36,
        height: 30,
        behavior: 'swoop',
        score: 230
      }
    ],
    boss: {
      name: 'The Red Bailiff & Vaelgor',
      title: 'Keeper of the Fifth Seal',
      maxHp: 53,
      width: 96,
      height: 108,
      colorPrimary: '#701a75',
      colorSecondary: '#ff4081',
      attacks: ['Winged Dive Swoop', 'Sonic Tolbooth Bell Ring', 'Roof Slate Hail'],
      lore: 'Ruthless Edinburgh magistrate hoarding the Fifth Shield to guard his district—and deeply suspicious of St. Giles.'
    },
    platforms: [
{ x: 320, y: 290, w: 140, h: 16 },
{ x: 600, y: 235, w: 160, h: 16 },
{ x: 920, y: 280, w: 140, h: 16 },
{ x: 1250, y: 225, w: 150, h: 16 },
{ x: 1570, y: 285, w: 140, h: 16 },
{ x: 1910, y: 230, w: 160, h: 16 },
{ x: 2290, y: 275, w: 140, h: 16 },
{ x: 2630, y: 230, w: 140, h: 16 },
{ x: 3120, y: 270, w: 150, h: 16 },
{ x: 3520, y: 230, w: 150, h: 16 },
{ x: 3910, y: 280, w: 140, h: 16 },
{ x: 4290, y: 225, w: 150, h: 16 },
{ x: 4690, y: 285, w: 140, h: 16 },
{ x: 5080, y: 230, w: 160, h: 16 },
{ x: 5490, y: 275, w: 140, h: 16 },
{ x: 5880, y: 230, w: 140, h: 16 },
{ x: 6420, y: 270, w: 150, h: 16 }
    ],
    pits: [
{ x: 830, w: 66 },
{ x: 1440, w: 115 },
{ x: 2520, w: 72 },
{ x: 3410, w: 72 },
{ x: 4475, w: 195 },
{ x: 5760, w: 74 }
    ],
    bridges: [
{ x: 1440, w: 115 },
{ x: 4475, w: 195, brokenGap: { offset: 68, w: 58 } }
    ],
    chests: [
{ x: 680, y: 235, reward: 'armor' },
{ x: 1330, y: 225, reward: 'sword' },
{ x: 2370, y: 275, reward: 'armor' },
{ x: 4370, y: 225, reward: 'daggers' },
{ x: 5160, y: 230, reward: 'armor' }
    ]
  },

  {
    id: 6,
    roman: 'VI',
    title: 'St. Giles Cathedral Gates & Bell-Cloister',
    subtitle: 'The Sixth Seal at the Sanctuary Threshold',
    location: 'Outer Cloister of St. Giles Cathedral',
    story:
      'Preceptor Callum’s knights lock frightened clergy outside St. Giles Cloister while emerald sparks hiss from courtyard drains around the Sixth Seal.',
    mockupCaption:
      'Golden-vestment Johnathan clashes with Knight-Preceptor Callum beneath the lantern-lit bell cloister of St. Giles Cathedral.',
    stageLength: 6900,
    checkpointX: 3450,
    bossArenaX: 6150,
    palette: {
      skyTop: '#040817',
      skyBottom: '#172554',
      moonColor: '#fbbf24',
      moonType: 'bell_tower',
      farColor: '#0c152b',
      midColor: '#13203d',
      nearColor: '#1e293b',
      groundTop: '#475569',
      groundFill: '#090e1c',
      accentColor: '#fbbf24',
      fogColor: 'rgba(251, 191, 36, 0.14)',
      weatherType: 'embers'
    },
    parallaxTags: [
      '0.05x Moonlit St. Giles Spires & Amber Lancets',
      '0.11x Cloister Gothic Stone Arcades & Flying Buttresses',
      '0.21x Lantern Plinths & Iron Sanctuary Fence',
      '1.00x Dressed Cathedral Flagstones & Cloister Steps'
    ],
    enemies: [
      {
        type: 'risen_knight',
        name: 'Cathedral Crypt Knight',
        hp: 4,
        speed: 74,
        width: 34,
        height: 50,
        behavior: 'shield_march',
        score: 290
      },
      {
        type: 'skeletal_prelate',
        name: 'Bell-Tower Prelate',
        hp: 3,
        speed: 66,
        width: 32,
        height: 50,
        behavior: 'cult_bolt',
        score: 260
      },
      {
        type: 'lantern_wraith',
        name: 'Cloister Lantern-Wraith',
        hp: 2,
        speed: 108,
        width: 30,
        height: 36,
        behavior: 'homing_wisp',
        score: 240
      },
      {
        type: 'royal_halberdier',
        name: 'Apostate Halberdier',
        hp: 3,
        speed: 80,
        width: 34,
        height: 50,
        behavior: 'charge',
        score: 250
      },
      {
        type: 'roof_gargoyle',
        name: 'Steeple Gargoyle',
        hp: 2,
        speed: 135,
        width: 36,
        height: 30,
        behavior: 'swoop',
        score: 225
      }
    ],
    boss: {
      name: 'Knight-Preceptor Callum',
      title: 'Keeper of the Sixth Seal',
      maxHp: 58,
      width: 88,
      height: 112,
      colorPrimary: '#1e3a8a',
      colorSecondary: '#fbbf24',
      attacks: ['Sanctuary Mace Cleave', 'Throwing Cross-Iron', 'Bell-Warden Charge'],
      lore: 'Proud Captain of the Cathedral Guard holding the Sixth Shield by force—fearing St. Giles clergy are blind or mad.'
    },
    platforms: [
{ x: 300, y: 295, w: 140, h: 16 },
{ x: 580, y: 240, w: 150, h: 16 },
{ x: 890, y: 285, w: 140, h: 16 },
{ x: 1210, y: 230, w: 160, h: 16 },
{ x: 1540, y: 285, w: 140, h: 16 },
{ x: 1890, y: 235, w: 150, h: 16 },
{ x: 2260, y: 275, w: 140, h: 16 },
{ x: 2610, y: 230, w: 150, h: 16 },
{ x: 3120, y: 275, w: 150, h: 16 },
{ x: 3530, y: 235, w: 150, h: 16 },
{ x: 3940, y: 285, w: 140, h: 16 },
{ x: 4320, y: 230, w: 150, h: 16 },
{ x: 4720, y: 280, w: 150, h: 16 },
{ x: 5120, y: 230, w: 150, h: 16 },
{ x: 5530, y: 275, w: 150, h: 16 },
{ x: 5910, y: 235, w: 140, h: 16 },
{ x: 6320, y: 275, w: 150, h: 16 }
    ],
    pits: [
{ x: 810, w: 66 },
{ x: 1420, w: 72 },
{ x: 2450, w: 130 },
{ x: 3420, w: 74 },
{ x: 4510, w: 200 },
{ x: 5810, w: 74 }
    ],
    bridges: [
{ x: 2450, w: 130 },
{ x: 4510, w: 200, brokenGap: { offset: 70, w: 58 } }
    ],
    chests: [
{ x: 650, y: 240, reward: 'armor' },
{ x: 1290, y: 230, reward: 'daggers' },
{ x: 2330, y: 275, reward: 'armor' },
{ x: 4390, y: 230, reward: 'sword' },
{ x: 5190, y: 230, reward: 'armor' }
    ]
  },

  {
    id: 7,
    roman: 'VII',
    hiddenFromMap: true,
    title: 'Abyssal Catacombs Beneath St. Giles',
    subtitle: 'The Hidden Vault of Treachery',
    location: 'Forbidden Ossuary Beneath St. Giles Cathedral',
    story:
      'With all six binding Shields shattered, Johnathan descends into the hidden ossuary beneath St. Giles to confront Archbishop Malachi—where Deacon Murdoch’s true loyalty decides everything.',
    mockupCaption:
      'Golden-vestment Johnathan triggers a Celtic Cross Rosary Smite in the skull-lined ossuary against Archbishop Malachi Sinclair and his eldritch hellfire.',
    stageLength: 7280,
    checkpointX: 3640,
    bossArenaX: 6500,
    palette: {
      skyTop: '#070310',
      skyBottom: '#1c0b36',
      moonColor: '#00e676',
      moonType: 'catacomb_rift',
      farColor: '#110621',
      midColor: '#1d0d38',
      nearColor: '#2c1552',
      groundTop: '#4c1d95',
      groundFill: '#080312',
      accentColor: '#00e676',
      fogColor: 'rgba(0, 230, 118, 0.16)',
      weatherType: 'wisps'
    },
    parallaxTags: [
      '0.05x Vaulted Cavern Ceiling & Eldritch Rift',
      '0.15x Endless Subterranean Soul-River Arches',
      '0.35x Floor-to-Ceiling Skull Ossuary Walls',
      '0.65x Weeping Saint Statues & Green Braziers',
      '1.20x Rising Emerald Soul-Wisps & Bone Dust'
    ],
    enemies: [
      {
        type: 'necro_acolyte',
        name: 'Ossuary Bone-Weaver',
        hp: 3,
        speed: 48,
        width: 30,
        height: 46,
        behavior: 'summon',
        score: 280
      },
      {
        type: 'bone_golem',
        name: 'Ossuary Bone-Golem',
        hp: 5,
        speed: 48,
        width: 44,
        height: 62,
        behavior: 'golem_smash',
        score: 340
      },
      {
        type: 'skeletal_prelate',
        name: 'Skeletal Prelate',
        hp: 3,
        speed: 68,
        width: 32,
        height: 50,
        behavior: 'cult_bolt',
        score: 260
      },
      {
        type: 'risen_knight',
        name: 'Cathedral Crypt Knight',
        hp: 4,
        speed: 72,
        width: 34,
        height: 50,
        behavior: 'shield_march',
        score: 300
      },
      {
        type: 'wraith_deacon',
        name: 'Wraith Deacon',
        hp: 2,
        speed: 115,
        width: 30,
        height: 36,
        behavior: 'homing_wisp',
        score: 250
      },
      {
        type: 'roof_gargoyle',
        name: 'Cathedral Gargoyle',
        hp: 2,
        speed: 138,
        width: 36,
        height: 30,
        behavior: 'swoop',
        score: 230
      }
    ],
    boss: {
      name: 'Archbishop Malachi Sinclair',
      title: 'Pontiff of the Ossuary Seraph (2 Phases)',
      maxHp: 68,
      width: 108,
      height: 128,
      colorPrimary: '#581c87',
      colorSecondary: '#00e676',
      attacks: [
        'Crozier Skull Fan',
        'Green Hellfire Pillars',
        'Phase II: 6-Winged Ossuary Seraph'
      ],
      lore: 'Johnathan’s adoptive mentor, secretly mastering necromancy to raise his lost wife and son from the same fire that orphaned Johnathan.'
    },
    platforms: [
{ x: 310, y: 295, w: 140, h: 16 },
{ x: 590, y: 240, w: 160, h: 16 },
{ x: 910, y: 280, w: 140, h: 16 },
{ x: 1220, y: 230, w: 160, h: 16 },
{ x: 1550, y: 285, w: 150, h: 16 },
{ x: 1880, y: 230, w: 150, h: 16 },
{ x: 2240, y: 275, w: 150, h: 16 },
{ x: 2590, y: 230, w: 150, h: 16 },
{ x: 3200, y: 275, w: 150, h: 16 },
{ x: 3610, y: 235, w: 160, h: 16 },
{ x: 4020, y: 285, w: 150, h: 16 },
{ x: 4420, y: 230, w: 150, h: 16 },
{ x: 4840, y: 280, w: 150, h: 16 },
{ x: 5250, y: 230, w: 150, h: 16 },
{ x: 5670, y: 275, w: 150, h: 16 },
{ x: 6080, y: 230, w: 150, h: 16 },
{ x: 6630, y: 275, w: 150, h: 16 }
    ],
    pits: [
{ x: 820, w: 68 },
{ x: 1440, w: 72 },
{ x: 2425, w: 135 },
{ x: 3500, w: 76 },
{ x: 4605, w: 215 },
{ x: 5970, w: 78 }
    ],
    bridges: [
{ x: 2425, w: 135 },
{ x: 4605, w: 215, brokenGap: { offset: 75, w: 64 } }
    ],
    chests: [
{ x: 670, y: 240, reward: 'armor' },
{ x: 1310, y: 230, reward: 'daggers' },
{ x: 2320, y: 275, reward: 'armor' },
{ x: 4500, y: 230, reward: 'sword' },
{ x: 5330, y: 230, reward: 'armor' }
    ]
  }
];

window.GAME_PROLOGUE = [
  {
    speaker: 'ARCHBISHOP MALACHI',
    mood: 'omen',
    scene: 'hero_enter',
    text: "Come forward, my son. Dark letters pour in from the northern parishes."
  },
  {
    speaker: 'ARCHBISHOP MALACHI',
    mood: 'omen',
    scene: 'throne_quest',
    text: "The dead walk beside six Sanctum Seals, while proud local wardens bar our Church."
  },
  {
    speaker: 'ARCHBISHOP MALACHI',
    mood: 'omen',
    scene: 'throne_quest_2',
    text: "See the proof with your own eyes north of St. Cuthbert's—and break every tainted Seal."
  },
  {
    speaker: 'FATHER JOHNATHAN',
    mood: 'omen',
    scene: 'hero_vow',
    text: "You raised me after the fire took my family, Holy Father. I will not fail you."
  },
  {
    speaker: 'FATHER JOHNATHAN',
    mood: 'revelation',
    scene: 'hero_rise',
    text: "By Rosary and Cross, I will break every cursed Seal and return to St. Giles!"
  },
  {
    speaker: '',
    mood: 'omen',
    scene: 'door_close',
    silent: true,
    text: ''
  },
  {
    speaker: 'ARCHBISHOP MALACHI',
    mood: 'omen',
    scene: 'malachi_reveal',
    text: "Will the boy have strength enough for that northern road?"
  },
  {
    speaker: 'ARCHBISHOP MALACHI',
    mood: 'omen',
    scene: 'malachi_summon',
    text: "Step forth from the shadows, Murdoch."
  },
  {
    speaker: 'DEACON MURDOCH',
    mood: 'omen',
    scene: 'murdoch_reply_1',
    text: "The heavy doors are barred behind him, Your Grace."
  },
  {
    speaker: 'DEACON MURDOCH',
    mood: 'omen',
    scene: 'murdoch_reply_2',
    text: "I tended his travel satchel myself. He rides without hesitation."
  },
  {
    speaker: 'ARCHBISHOP MALACHI',
    mood: 'omen',
    scene: 'betrayal_1',
    text: "Keep silent watch until those six stubborn wardens answer for their Seals."
  },
  {
    speaker: 'ARCHBISHOP MALACHI',
    mood: 'omen',
    scene: 'betrayal_2',
    text: "Wait beside my altar tonight while I pray for what this storm must mend."
  },
  {
    speaker: 'DEACON MURDOCH',
    mood: 'omen',
    scene: 'murdoch_bow',
    text: "Always at your altar, Your Grace... until the hour is fulfilled."
  }
];

window.GAME_CUTSCENES = {
  1: {
    pre: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 0,
        showBoss: false,
        text: "The parish clerk's last ledger nails green frost to Angus's cellar—right beside the First Seal."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5150,
        showBoss: true,
        text: "Stolen silver lines your vault while corpses claw these graves! Surrender the First Seal!"
      },
      {
        speaker: 'ANGUS THE SEXTON',
        mood: 'confrontation',
        cameraX: 5150,
        showBoss: true,
        text: "Pay for safe ground or keep out! My First Shield protects St. Cuthbert's—step back!"
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5150,
        showBoss: true,
        text: "The dead already walk beside your altar! That Seal is cursed—stand aside!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        thought: true,
        mood: 'victory',
        cameraX: 5200,
        showBoss: true,
        bossDefeated: true,
        sealDrop: true,
        text: "Angus falls, and the First Seal splits in two. Odd—the side gate was left unbolted from inside."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'revelation',
        cameraX: 5300,
        showBoss: false,
        sealShattered: true,
        text: "He swore his Shield protected the kirk, yet corpses rose around it. On to Crossmoor."
      }
    ]
  },
  2: {
    pre: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 0,
        showBoss: false,
        text: "Escaped farmers swear blight burst out around Haldane's well—right beside the Second Seal."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5400,
        showBoss: true,
        text: "You burned outlying huts and hoarded Crossmoor's trade, Haldane! Yield the Second Seal!"
      },
      {
        speaker: 'MASTER HALDANE',
        mood: 'confrontation',
        cameraX: 5400,
        showBoss: true,
        text: "Strong men keep what's theirs! While this Second Shield stands, Crossmoor endures!"
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5400,
        showBoss: true,
        text: "Your neighbors say rot pours out of your square! I won't leave this Seal whole!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        thought: true,
        mood: 'victory',
        cameraX: 5450,
        showBoss: true,
        bossDefeated: true,
        sealDrop: true,
        text: "Haldane falls and the Second Seal breaks—yet the dead rush Crossmoor's gate even harder."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'revelation',
        cameraX: 5550,
        showBoss: false,
        sealShattered: true,
        text: "Greedy and ruthless, yes... yet there was no dark altar in his hall. Something feels wrong."
      }
    ]
  },
  3: {
    pre: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 0,
        showBoss: false,
        text: "A border ranger's map traces green bog-rot radiating in a ring straight from Morholt's cairn."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5650,
        showBoss: true,
        text: "Lowland couriers lie slain and green rot flares across your stones! Surrender the Third Seal!"
      },
      {
        speaker: 'MORHOLT',
        mood: 'confrontation',
        cameraX: 5650,
        showBoss: true,
        text: "THESE HILLS BOW TO NO BISHOP! BREAK OUR THIRD SHIELD AND THE BOG SWALLOWS ALL!"
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5650,
        showBoss: true,
        text: "Your own cairn bleeds darkness, Chieftain! Stand aside!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        thought: true,
        mood: 'victory',
        cameraX: 5700,
        showBoss: true,
        bossDefeated: true,
        sealDrop: true,
        text: "The Third Seal shatters... Odd—its outer stone was scorched, yet the core burned clean gold."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'revelation',
        cameraX: 5800,
        showBoss: false,
        sealShattered: true,
        text: "Three Seals broken, yet the dead grow stronger. Could Father Malachi have misread this blight?"
      }
    ]
  },
  4: {
    pre: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 0,
        showBoss: false,
        text: "Sailors on shore swear corpses climb Hepburn's viaduct piers while his cannons sink relief boats."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5900,
        showBoss: true,
        text: "You seized river tolls and sank supply sloops, Hepburn! Yield the Fourth Seal!"
      },
      {
        speaker: 'LORD HEPBURN',
        mood: 'confrontation',
        cameraX: 5900,
        showBoss: true,
        text: "My tolls fund this fort! The rot came UP from the sea—crack my Fourth Shield and Edinburgh floods!"
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5900,
        showBoss: true,
        text: "Sailors watched it creep down your piers! Step back from the Fourth Seal!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        thought: true,
        mood: 'victory',
        cameraX: 5950,
        showBoss: true,
        bossDefeated: true,
        sealDrop: true,
        text: "Hepburn's log reads: 'Blight surged north at midnight—the hour southern Seals broke.'"
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'revelation',
        cameraX: 6050,
        showBoss: false,
        sealShattered: true,
        text: "Wait... breaking earlier Seals pushed darkness north? Was Malachi misled—or terribly wrong?"
      }
    ]
  },
  5: {
    pre: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 0,
        showBoss: false,
        text: "Physicians' charts trace Old Town's fever to Crichton's gate—yet an unsigned warning lies beneath."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 6170,
        showBoss: true,
        text: "You walled poor families inside burning wynds, Bailiff! Why cling to the Fifth Seal?!"
      },
      {
        speaker: 'THE RED BAILIFF & VAELGOR',
        mood: 'confrontation',
        cameraX: 6170,
        showBoss: true,
        text: "Whoever holds a Shield survives! Every Seal you broke shook St. Giles—ask Murdoch what stirs below!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        thought: true,
        mood: 'victory',
        cameraX: 6220,
        showBoss: true,
        bossDefeated: true,
        sealDrop: true,
        text: "As the Fifth Seal breaks, a cold shockwave ripples straight outward from St. Giles Spire..."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'revelation',
        cameraX: 6320,
        showBoss: false,
        sealShattered: true,
        text: "Why name Deacon Murdoch...? Is Malachi gravely mistaken, or is his dark servant guiding his hand?"
      }
    ]
  },
  6: {
    pre: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 0,
        showBoss: false,
        text: "Callum's knights bar St. Giles while green sparks hiss from courtyard drains. What hides inside?"
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 6150,
        showBoss: true,
        text: "Preceptor Callum! Did Malachi misread these Seals, or are your knights seizing the Cathedral?"
      },
      {
        speaker: 'KNIGHT-PRECEPTOR CALLUM',
        mood: 'confrontation',
        cameraX: 6150,
        showBoss: true,
        text: "Mistaken or mad, no priest breaks the Sixth Shield while five wards lie in ruin! Stand down!"
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 6150,
        showBoss: true,
        text: "Clergy sit locked in the rain while rot leaks at your gate! Until I reach the altar, move aside!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        thought: true,
        mood: 'victory',
        cameraX: 6220,
        showBoss: true,
        bossDefeated: true,
        sealDrop: true,
        text: "Callum falls—and the instant the Sixth Seal cracks, emerald fire rips up through St. Giles' stones!"
      },
      {
        speaker: 'KNIGHT-PRECEPTOR CALLUM',
        mood: 'confrontation',
        cameraX: 6220,
        showBoss: true,
        bossDefeated: true,
        sealShattered: true,
        text: "Look down... the rot never came from our Shields... all six locked Malachi's vault..."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        thought: true,
        mood: 'confrontation',
        cameraX: 6340,
        showBoss: false,
        sealShattered: true,
        text: "A hidden stair opens below! That dark chanting beneath the nave isn't Murdoch—it's Father Malachi!"
      }
    ]
  },
  7: {
    pre: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'confrontation',
        cameraX: 0,
        showBoss: false,
        text: "Each greedy warden protected their Shield while Malachi bled poison upward to make me shatter every lock."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 6360,
        showBoss: true,
        text: "Archbishop Malachi! You poisoned every parish Seal and used my faith to open your vault!"
      },
      {
        speaker: 'ARCHBISHOP MALACHI',
        mood: 'confrontation',
        cameraX: 6360,
        showBoss: true,
        text: "That fire took my wife and son—and left you! I needed a pure hand to break six locks so death obeys me!"
      },
      {
        speaker: 'ARCHBISHOP MALACHI',
        mood: 'confrontation',
        cameraX: 6360,
        showBoss: true,
        text: "All six Seals are broken—now kneel to my Crozier!"
      },
      {
        speaker: 'DEACON MURDOCH',
        mood: 'revelation',
        cameraX: 6360,
        showBoss: true,
        showMurdoch: true,
        text: "Not today, Your Grace. I poured holy chrism into your Crozier's core before the Sixth Seal fell."
      },
      {
        speaker: 'ARCHBISHOP MALACHI',
        mood: 'confrontation',
        cameraX: 6360,
        showBoss: true,
        showMurdoch: true,
        text: "Murdoch?! All those years watching at my altar—you traitor?!"
      },
      {
        speaker: 'DEACON MURDOCH',
        mood: 'revelation',
        cameraX: 6360,
        showBoss: true,
        showMurdoch: true,
        text: "You judged a dark cloak for a dark heart, Malachi—just as he mistook your white robes for a saint."
      },
      {
        speaker: 'ARCHBISHOP MALACHI',
        mood: 'confrontation',
        cameraX: 6360,
        showBoss: true,
        showMurdoch: true,
        text: "Curse you both! Even fractured, my wrath will bury you!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        thought: true,
        mood: 'victory',
        cameraX: 6410,
        showBoss: true,
        bossDefeated: true,
        text: "Rosary light shatters Malachi's six-winged form. Emerald fire turns to quiet gold as his broken Crozier crumbles."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'victory',
        cameraX: 6500,
        showBoss: false,
        text: "Without his dark power, the risen dead sink peacefully into rest. Dawn breaks over Scotland."
      },
      {
        speaker: 'DEACON MURDOCH',
        mood: 'revelation',
        cameraX: 6560,
        showBoss: false,
        showMurdoch: true,
        text: "Your mother's silver cross, Father. I saved it from the same fire—and kept watch from the dark."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        thought: true,
        mood: 'revelation',
        cameraX: 120,
        showBoss: false,
        text: "Proud lords, a 'holy' mentor, and a shadowed savior... Never again will I judge a soul by its cover."
      }
    ]
  }
};

window.TRAINING_LEVEL = {
  id: 3,
  roman: '0',
  isTraining: true,
  title: 'Cheviot Blackwood Trail',
  subtitle: 'The Dark Forest Approach',
  location: 'Cheviot Forest, Borderland',
  stageLength: 3800,
  checkpointX: 90,
  bossArenaX: 3650,
  palette: {
    skyTop: '#041210',
    skyBottom: '#144439',
    moonColor: '#d1fae5',
    moonType: 'crescent',
    farColor: '#09241e',
    midColor: '#0f2b22',
    nearColor: '#132a22',
    groundTop: '#2d6a52',
    groundFill: '#0b1914',
    accentColor: '#69f0ae',
    fogColor: 'rgba(105, 240, 174, 0.14)',
    weatherType: 'fireflies'
  },
  enemies: [
    {
      type: 'grave_zombie',
      name: 'Forest-Risen Thrall',
      hp: 2,
      speed: 24,
      width: 30,
      height: 46,
      behavior: 'lurch',
      score: 100
    },
    {
      type: 'night_crow',
      name: 'Plague Crow',
      hp: 2,
      speed: 36,
      width: 32,
      height: 24,
      behavior: 'swoop',
      score: 150
    }
  ],
  trainingSpawns: [
    { archIdx: 0, x: 960 },
    { archIdx: 1, x: 2660, y: 175 },
    { archIdx: 0, x: 3260 },
    { archIdx: 0, x: 3320 },
    { archIdx: 0, x: 3380 }
  ],
  boss: {
    name: 'Forest Gate',
    title: 'Road to St. Cuthbert\'s Kirk',
    maxHp: 1,
    width: 60,
    height: 90
  },
  platforms: [
    { x: 1560, y: 336, w: 170, h: 16 },
    { x: 1750, y: 274, w: 180, h: 16 }
  ],
  pits: [],
  chests: [
    { x: 1840, y: 274, reward: 'armor' }
  ],
  trainingSteps: [
    {
      id: 'move',
      triggerX: 0,
      pause: false,
      speaker: 'Father Johnathan',
      text: 'Hold [D] or [→] to move.',
      padText: 'Use Left Stick or D-Pad [→] to move.',
      touchText: 'Hold D-Pad [→] to move.'
    },
    {
      id: 'equip_holywater',
      triggerX: 760,
      pause: true,
      speaker: 'Father Johnathan',
      storyText: 'A risen corpse shambles from the mist! My hands are bare, though my relics hang at my belt.',
      text: 'Press [Q] to equip your Holy Water!',
      padText: 'Press [R1] to equip your Holy Water!',
      touchText: 'Tap [RELIC] to equip your Holy Water!'
    },
    {
      id: 'shoot_holywater',
      triggerX: null,
      pause: true,
      speaker: 'Training',
      text: 'Press [J] or [Z] to hurl Holy Water at the zombie!',
      padText: 'Press [□] (or R2) to hurl Holy Water at the zombie!',
      touchText: 'Tap [ATK] to hurl Holy Water at the zombie!'
    },
    {
      id: 'jump',
      triggerX: 1450,
      pause: true,
      speaker: 'Father Johnathan',
      storyText: 'A fallen woodland ridge bars the trail ahead.',
      text: 'Press [SPACE] to Jump onto the platform!',
      padText: 'Press [✕] to Jump onto the platform!',
      touchText: 'Tap [JUMP] to Jump onto the platform!'
    },
    {
      id: 'doublejump',
      triggerX: 1650,
      pause: true,
      speaker: 'Training',
      storyText: 'The upper cliff holds a consecrated chest—too high for one leap.',
      text: 'Tap [SPACE] twice midair to Double Jump!',
      padText: 'Tap [✕] twice midair to Double Jump!',
      touchText: 'Tap [JUMP] twice midair to Double Jump!'
    },
    {
      id: 'kneel',
      triggerX: 2040,
      pause: true,
      speaker: 'Father Johnathan',
      storyText: 'Keep low when bone and cursed fire cross the path.',
      text: 'Hold [S] or [↓] to Kneel (or +[SPACE] on a ledge to drop).',
      padText: 'Hold [↓] to Kneel (or +[✕] on a ledge to drop).',
      touchText: 'Hold D-Pad [↓] to Kneel (or +[JUMP] on a ledge to drop).'
    },
    {
      id: 'equip_crucifix',
      triggerX: 2480,
      pause: true,
      speaker: 'Father Johnathan',
      storyText: 'A Plague Crow circles above! Holy Water arcs low—I need a straighter strike.',
      text: 'Press [Q] to switch to your Iron Crucifix!',
      padText: 'Press [R1] to switch to your Iron Crucifix!',
      touchText: 'Tap [RELIC] to switch to your Iron Crucifix!'
    },
    {
      id: 'aim_up',
      triggerX: null,
      pause: true,
      speaker: 'Training',
      text: 'Hold [W] or [↑] + [J / Z] to fire your Crucifix straight up!',
      padText: 'Hold [↑] + [□] to fire your Crucifix straight up!',
      touchText: 'Hold D-Pad [↑] + [ATK] to fire your Crucifix straight up!'
    },
    {
      id: 'smite',
      triggerX: 3100,
      pause: true,
      speaker: 'Father Johnathan',
      storyText: 'Three more undead guard the North Gate! My Rosary burns with light.',
      text: 'Press [E] to unleash Rosary Smite!',
      padText: 'Press [△] to unleash Rosary Smite!',
      touchText: 'Tap [SMITE] to unleash Rosary Smite!'
    }
  ]
};
