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
      'Sent from Durham to inspect a silent border parish, young Father Johnathan Blackwood reaches the ancient stone kirk as midnight tolls. Beneath the gothic rose window, sodden earth splits open and the dead claw out from above the catacombs.',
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
      name: 'Angus the Risen Sexton',
      title: 'The Gravedigger Goliath',
      maxHp: 38,
      width: 78,
      height: 106,
      colorPrimary: '#475569',
      colorSecondary: '#4dd0e1',
      attacks: ['Bell-Chain Sweep', 'Tombstone Eruption', 'Graveyard Leap'],
      lore: 'Buried beneath the kirk porch with his wrought-iron gate keys, Angus swings a cracked bronze bell and summons granite slabs from the turf.'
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
      'Racing down the hill to warn the villagers, Johnathan discovers Crossmoor engulfed in orange smoke. Cottages burn, lanterns swing above cobblestones, and infected townsfolk lunge from tavern doors in full transformation.',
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
      title: 'The Butcher of Crossmoor',
      maxHp: 37,
      width: 84,
      height: 102,
      colorPrimary: '#7f1d1d',
      colorSecondary: '#ff8f00',
      attacks: ['Boomerang Cleaver', 'Flaming Pitch Barrel', 'Apron Bull Charge'],
      lore: 'The village butcher grew monstrous overnight—wielding meat cleavers the size of broadswords beside a blazing plague cart.'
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
      'With Crossmoor lost, Johnathan flees northward across wild Scottish pinewoods and peat moors to summon aid from the great cathedral in Edinburgh. Ancient Pictish standing stones pulse with sickly emerald light in the mist.',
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
      title: 'The Antlered Wicker-Stag',
      maxHp: 43,
      width: 90,
      height: 120,
      colorPrimary: '#365314',
      colorSecondary: '#69f0ae',
      attacks: ['Antler Trampler Charge', 'Thorn-Root Eruption', 'Peat Wisp Swarm'],
      lore: 'A towering pagan effigy of stag skull, twisted rowan branches, and necrotic moss animated by dark forest ley-lines.'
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
      'A tempest lashes the flooded stone viaduct spanning the Firth toward Edinburgh. Shipwrecked mariners and drowned dragoons rise from the surf beneath lightning-torn skies.',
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
      title: 'The Drowned Dragoon',
      maxHp: 48,
      width: 102,
      height: 112,
      colorPrimary: '#1e3a8a',
      colorSecondary: '#80d8ff',
      attacks: ['Skeletal Charger Gallop', 'Storm-Lance Lightning', 'Flintlock Pistol Spread'],
      lore: 'A drowned cavalry commander mounted on a bone-plated warhorse whose silver lance draws living lightning from the storm.'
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
      'At last Johnathan enters Edinburgh—only to find the capital overrun. Seven-story stone tenements burn under a swollen blood moon, plague cultists patrol the wynds, and an unholy emerald beam shoots skyward from St. Giles Cathedral.',
    mockupCaption:
      'In tattered priestly drawers after an armor break, Johnathan unleashes a vertical Consecrated Crucifix upward at Vaelgor swooping above the Royal Mile.',
    stageLength: 7020,
    checkpointX: 3510,
    bossArenaX: 6290,
    palette: {
      skyTop: '#160410',
      skyBottom: '#4a0b24',
      moonColor: '#ff4081',
      moonType: 'blood_moon',
      farColor: '#290817',
      midColor: '#3d0e22',
      nearColor: '#541530',
      groundTop: '#881337',
      groundFill: '#1b040d',
      accentColor: '#ff4081',
      fogColor: 'rgba(255, 64, 129, 0.16)',
      weatherType: 'ash'
    },
    parallaxTags: [
      '0.05x Giant Blood Moon & Cathedral Spire Beam',
      '0.15x Edinburgh Castle Rock & St. Giles Crown',
      '0.35x Towering 7-Story Old Town Tenements',
      '0.65x Gas Lamps, Iron Gates & Royal Carriages',
      '1.20x Blood-Red Cinders & Plague Mist'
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
      name: 'Vaelgor & The Red Bailiff',
      title: 'Winged Terror of the Tolbooth',
      maxHp: 53,
      width: 96,
      height: 108,
      colorPrimary: '#701a75',
      colorSecondary: '#ff4081',
      attacks: ['Winged Dive Swoop', 'Sonic Tolbooth Bell Ring', 'Roof Slate Hail'],
      lore: 'A stone cathedral gargoyle brought to life, carrying the corrupted Edinburgh Magistrate across the Royal Mile.'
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
    title: 'Abyssal Catacombs of Edinburgh Cathedral',
    subtitle: 'The Source of Evil Revealed',
    location: 'Deep Vaults Beneath St. Giles Cathedral',
    story:
      'Following the cursed light beam beneath the cathedral floor, Johnathan confronts the source of the plague: his own superior, Archbishop Malachi Sinclair, using an ancient necromantic crozier to command an army of the dead.',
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
      lore: 'Your own church superior—who conspired to forge an immortal undead parish across Scotland and rule from beneath Edinburgh Cathedral.'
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

window.GAME_CUTSCENES = {
  1: {
    pre: [
      {
        speaker: 'NARRATOR',
        mood: 'omen',
        cameraX: 0,
        showBoss: false,
        text: "Midnight, 1689. St. Cuthbert's bell tolls alone—and the churchyard dead claw free."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 180,
        showBoss: false,
        text: "Every grave is empty. God forgive us... this blight was summoned."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5150,
        showBoss: true,
        text: "Step aside, Angus! By the Cross, these dead return to rest!"
      },
      {
        speaker: 'ANGUS THE RISEN SEXTON',
        mood: 'confrontation',
        cameraX: 5150,
        showBoss: true,
        text: "None pass the lychgate alive, priest! My spade will bury you!"
      }
    ],
    post: [
      {
        speaker: 'NARRATOR',
        mood: 'victory',
        cameraX: 5200,
        showBoss: true,
        bossDefeated: true,
        text: "Angus turns to ash, dropping an Edinburgh-sealed dispatch."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'revelation',
        cameraX: 5300,
        showBoss: false,
        text: "Crossmoor Village is next. Hold fast—I'm coming!"
      }
    ]
  },
  2: {
    pre: [
      {
        speaker: 'NARRATOR',
        mood: 'omen',
        cameraX: 80,
        showBoss: false,
        text: "Black smoke chokes Crossmoor. Cobblestones glisten with plague and ash."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 260,
        showBoss: false,
        text: "The whole village has turned... and a butcher's bell rings ahead."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5400,
        showBoss: true,
        text: "Put down those cleavers, Haldane! Crossmoor's slaughter ends here!"
      },
      {
        speaker: 'MASTER HALDANE',
        mood: 'confrontation',
        cameraX: 5400,
        showBoss: true,
        text: "Fresh vestments for the cleaver! Let's see how holy your bones are!"
      }
    ],
    post: [
      {
        speaker: 'NARRATOR',
        mood: 'victory',
        cameraX: 5450,
        showBoss: true,
        bossDefeated: true,
        text: "Haldane's cleavers shatter. A survivor points north toward the Blackwood."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'revelation',
        cameraX: 5550,
        showBoss: false,
        text: "Through the Blackwood to Edinburgh. May my crucifix light the dark."
      }
    ]
  },
  3: {
    pre: [
      {
        speaker: 'NARRATOR',
        mood: 'omen',
        cameraX: 120,
        showBoss: false,
        text: "In the Caledonian Blackwood, gnarled pines twist and bog wisps drift."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 320,
        showBoss: false,
        text: "Pagan sorcery taints these woods. Stay sharp—something stalks the mist."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5650,
        showBoss: true,
        text: "Back to the ash, pagan effigy! You will not bar the northern pass!"
      },
      {
        speaker: 'MORHOLT',
        mood: 'confrontation',
        cameraX: 5650,
        showBoss: true,
        text: "BONE AND BRIAR! FLAME AND ANTLER! NONE CROSS THE HOLLOW WOOD!"
      }
    ],
    post: [
      {
        speaker: 'NARRATOR',
        mood: 'victory',
        cameraX: 5700,
        showBoss: true,
        bossDefeated: true,
        text: "The Wicker-Stag erupts in golden embers, opening the northern ridge."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'revelation',
        cameraX: 5800,
        showBoss: false,
        text: "The Firth Viaduct lies ahead—and beyond it, Edinburgh."
      }
    ]
  },
  4: {
    pre: [
      {
        speaker: 'NARRATOR',
        mood: 'omen',
        cameraX: 100,
        showBoss: false,
        text: "Gale-force rain lashes the Firth Viaduct above churning black waves."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 300,
        showBoss: false,
        text: "Drowned dragoons rising from the surf... Hold your footing, Johnathan!"
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5900,
        showBoss: true,
        text: "Stand down, Lord Hepburn! I am crossing this viaduct to Edinburgh!"
      },
      {
        speaker: 'LORD HEPBURN',
        mood: 'confrontation',
        cameraX: 5900,
        showBoss: true,
        text: "This bridge is sealed by the Abyssal Crown! Taste iron and saltwater!"
      }
    ],
    post: [
      {
        speaker: 'NARRATOR',
        mood: 'victory',
        cameraX: 5950,
        showBoss: true,
        bossDefeated: true,
        text: "Hepburn's spectral steed dissolves into seafoam beneath a blood-red moon."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'revelation',
        cameraX: 6050,
        showBoss: false,
        text: "Old Town Edinburgh burns. I must reach the Cathedral!"
      }
    ]
  },
  5: {
    pre: [
      {
        speaker: 'NARRATOR',
        mood: 'omen',
        cameraX: 120,
        showBoss: false,
        text: "The Royal Mile echoes with howling wraiths under a swollen blood moon."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 340,
        showBoss: false,
        text: "Every street climbs toward the Cathedral. Nothing will bar my way."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 6170,
        showBoss: true,
        text: "Out of my path, beast! The Cathedral sanctum awaits!"
      },
      {
        speaker: 'VAELGOR',
        mood: 'confrontation',
        cameraX: 6170,
        showBoss: true,
        text: "SHRIEK! NO MORTAL CROSS ENTERS THE CATHEDRAL SANCTUM!"
      }
    ],
    post: [
      {
        speaker: 'NARRATOR',
        mood: 'victory',
        cameraX: 6220,
        showBoss: true,
        bossDefeated: true,
        text: "Vaelgor shatters on the cobbles. The iron cathedral doors groan open."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'revelation',
        cameraX: 6320,
        showBoss: false,
        text: "That voice from below... Archbishop Malachi?! My own mentor!"
      }
    ]
  },
  6: {
    pre: [
      {
        speaker: 'NARRATOR',
        mood: 'omen',
        cameraX: 100,
        showBoss: false,
        text: "Deep beneath Edinburgh Cathedral, skull walls glow with emerald hellfire."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 320,
        showBoss: false,
        text: "Malachi awaits at the Ossuary Altar. This ends tonight."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 6360,
        showBoss: true,
        text: "End this blasphemy, Archbishop Malachi! Release the dead to rest!"
      },
      {
        speaker: 'ARCHBISHOP MALACHI',
        mood: 'confrontation',
        cameraX: 6360,
        showBoss: true,
        text: "Death is a disease, boy—and I have forged an empire of bone! Kneel!"
      }
    ],
    post: [
      {
        speaker: 'NARRATOR',
        mood: 'victory',
        cameraX: 6410,
        showBoss: true,
        bossDefeated: true,
        text: "Rosary light shatters Malachi's six-winged form. Emerald fire turns to gold."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'victory',
        cameraX: 6500,
        showBoss: false,
        text: "The bells of Edinburgh ring true once more. Dawn breaks—and the fallen rest in peace."
      },
      {
        speaker: 'NARRATOR',
        mood: 'victory',
        cameraX: 6560,
        showBoss: false,
        text: "Villagers emerge from shelter to cheer their saviour as sunlight warms Scotland's spires."
      },
      {
        speaker: 'NARRATOR',
        mood: 'revelation',
        cameraX: 120,
        showBoss: false,
        text: "Yet far to the north, an ancient seal cracks in the mist... Father Johnathan Blackwood will return!"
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
      storyText: 'Malachi raised me in Durham—then sent me north alone. St. Cuthbert\'s Kirk fell silent three nights ago.',
      text: 'Hold [D] or [→] to walk forward along the forest trail.',
      padText: 'Push Left Stick or D-Pad [→] to walk forward along the forest trail.',
      touchText: 'Hold D-Pad [→] to walk forward along the forest trail.'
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
