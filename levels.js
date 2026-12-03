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
      'Rumors of rising dead draw young Father Johnathan north to St. Cuthbert’s Kirk, where the risen sexton Angus bars the churchyard gates.',
    stageLength: 5980,
    checkpointX: 2990,
    bossArenaX: 5330,
    palette: {
      skyBottom: '#162742',
      groundFill: '#0e1726',
      accentColor: '#4dd0e1'
    },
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
      title: 'Grave-Warden of St. Cuthbert’s',
      maxHp: 38,
      width: 78,
      height: 106,
      colorPrimary: '#475569',
      colorSecondary: '#4dd0e1',
      attacks: ['Spade-Bell Sweep', 'Gravestone Heave', 'Graveyard Leap'],
      lore: 'St. Cuthbert’s twisted sexton, guarding a strange pulsing stone beneath the kirk while the churchyard dead claw free.'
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
      'Escaped farmers speak of fire and blight gripping Crossmoor, where iron-masked Inquisitor Haldane seals the burning market square.',
    stageLength: 6240,
    checkpointX: 3120,
    bossArenaX: 5510,
    palette: {
      skyBottom: '#571b0d',
      groundFill: '#240b06',
      accentColor: '#ff8f00'
    },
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
      name: 'Inquisitor Haldane',
      title: 'The Pyre-Warden of Crossmoor',
      maxHp: 37,
      width: 84,
      height: 102,
      colorPrimary: '#7f1d1d',
      colorSecondary: '#ff8f00',
      attacks: ['Whirling Pyre-Cleaver', 'Quarantine Fire-Pitch', 'Iron-Clad Bull Charge'],
      lore: 'Crossmoor’s ruthless iron-masked quarantine warden, burning the parish around a second dark Seal.'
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
      'Thickening hordes of the dead choke the Caledonian Blackwood, where the ancient antlered cairn-beast Morholt bars the northern pass.',
    stageLength: 6500,
    checkpointX: 3250,
    bossArenaX: 5770,
    palette: {
      skyBottom: '#0f362c',
      groundFill: '#071a15',
      accentColor: '#69f0ae'
    },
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
      title: 'The Blackwood Cairn-Warden',
      maxHp: 43,
      width: 90,
      height: 120,
      colorPrimary: '#365314',
      colorSecondary: '#69f0ae',
      attacks: ['Antler Trampler Charge', 'Thorn-Root Eruption', 'Peat Wisp Swarm'],
      lore: 'Towering wicker-and-bone colossus bound to the Third Seal deep within the Caledonian moors.'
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
      'Drowned legions swarm the storm-lashed Firth Viaduct, where spectral dragoon Lord Hepburn guards the bridge toward the capital.',
    stageLength: 6760,
    checkpointX: 3380,
    bossArenaX: 6030,
    palette: {
      skyBottom: '#152e52',
      groundFill: '#081326',
      accentColor: '#80d8ff'
    },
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
      title: 'Warden of the Firth Crossing',
      maxHp: 48,
      width: 102,
      height: 112,
      colorPrimary: '#1e3a8a',
      colorSecondary: '#80d8ff',
      attacks: ['Bridge Cavalry Gallop', 'Storm-Lance Lightning', 'Flintlock Pistol Spread'],
      lore: 'Spectral border commander holding the Firth viaduct at lance-point, guarding the Fourth Seal above the storm-blackened waters.'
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
      'Old Town Edinburgh burns beneath a blood moon as the dead overrun the Royal Mile and winged stone fiend Vaelgor descends from the spires.',
    stageLength: 7020,
    checkpointX: 3510,
    bossArenaX: 6290,
    palette: {
      skyBottom: '#521520',
      groundFill: '#120b0e',
      accentColor: '#f59e0b'
    },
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
      name: 'Vaelgor',
      title: 'Scourge of the High Kirk Spires',
      maxHp: 53,
      width: 96,
      height: 108,
      colorPrimary: '#701a75',
      colorSecondary: '#ff4081',
      attacks: ['Winged Dive Swoop', 'Sonic Tolbooth Bell Ring', 'Roof Slate Hail'],
      lore: 'Towering stone gargoyle torn loose from Edinburgh’s high gables, guarding the Fifth Seal above the Royal Mile.'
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
      'At the gates of St. Giles Cathedral, Knight-Preceptor Callum locks out the fleeing faithful and defends the threshold with steel and shield.',
    stageLength: 6900,
    checkpointX: 3450,
    bossArenaX: 6150,
    palette: {
      skyBottom: '#172554',
      groundFill: '#090e1c',
      accentColor: '#fbbf24'
    },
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
      title: 'Captain of the Sanctum Guard',
      maxHp: 58,
      width: 88,
      height: 112,
      colorPrimary: '#1e3a8a',
      colorSecondary: '#fbbf24',
      attacks: ['Sanctuary Mace Cleave', 'Throwing Cross-Iron', 'Bell-Warden Charge'],
      lore: 'Steadfast Captain of the Cathedral Guard holding the Sixth Seal at St. Giles—not out of malice, but desperate to keep what sleeps below from waking.'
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
      'Beneath the shattered Sixth Seal, a forgotten stair opens into an abyssal ossuary below St. Giles—where the true source of the blight awaits.',
    stageLength: 7280,
    checkpointX: 3640,
    bossArenaX: 6500,
    palette: {
      skyBottom: '#1c0b36',
      groundFill: '#080312',
      accentColor: '#00e676'
    },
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
    text: "Come forth, my son. Trouble has fallen upon the northern shires."
  },
  {
    speaker: 'ARCHBISHOP MALACHI',
    mood: 'omen',
    text: "Dark forces stir in the parish kirks—word says they raise the dead."
  },
  {
    speaker: 'ARCHBISHOP MALACHI',
    mood: 'omen',
    text: "Ride north from St. Cuthbert's, investigate this blight, and purge it."
  },
  {
    speaker: 'FATHER JOHNATHAN',
    mood: 'omen',
    text: "You took me in after the fire, Holy Father. I will go."
  },
  {
    speaker: 'FATHER JOHNATHAN',
    mood: 'revelation',
    text: "By Rosary and Cross, I will uncover what dark hand wakes the dead!"
  },
  {
    speaker: '',
    mood: 'omen',
    silent: true,
    text: ''
  },
  {
    speaker: 'ARCHBISHOP MALACHI',
    mood: 'omen',
    text: "The north grows grim... Heaven watch over him."
  },
  {
    speaker: 'ARCHBISHOP MALACHI',
    mood: 'omen',
    text: "Step forth, Murdoch."
  },
  {
    speaker: 'DEACON MURDOCH',
    mood: 'omen',
    text: "The doors are shut, Your Grace. He rides straight for St. Cuthbert's."
  },
  {
    speaker: 'DEACON MURDOCH',
    mood: 'omen',
    text: "You send the boy alone into the teeth of the dead?"
  },
  {
    speaker: 'ARCHBISHOP MALACHI',
    mood: 'omen',
    text: "Only the pure can survive what waits ahead. Let his faith be tested."
  },
  {
    speaker: 'DEACON MURDOCH',
    mood: 'omen',
    text: "And if St. Cuthbert's is only the beginning?"
  },
  {
    speaker: 'ARCHBISHOP MALACHI',
    mood: 'omen',
    text: "God spare him. Keep quiet watch by my altar tonight."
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
        text: "St. Cuthbert's is overrun. Even the dead claw free of their graves."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5150,
        showBoss: true,
        text: "Hold, sexton! Why do the dead walk your churchyard?"
      },
      {
        speaker: 'ANGUS THE RISEN SEXTON',
        mood: 'confrontation',
        cameraX: 5150,
        showBoss: true,
        text: "Stay back, priest! None pass this kirk—leave the stones be!"
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5150,
        showBoss: true,
        text: "Your own graves burst open around you! Stand aside!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'revelation',
        cameraX: 5300,
        showBoss: false,
        sealDrop: true,
        text: "A dark Seal humming beneath the altar... It reeks of foul sorcery."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'victory',
        cameraX: 5300,
        showBoss: false,
        sealShattered: true,
        text: "Shattered! If cursed stones like this wake the dead, I must ride north."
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
        text: "Crossmoor burns, and the blight only thickens. Who locks these streets?"
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5400,
        showBoss: true,
        text: "You cage your own folk in ash and flame, Haldane! Let them out!"
      },
      {
        speaker: 'INQUISITOR HALDANE',
        mood: 'confrontation',
        cameraX: 5400,
        showBoss: true,
        text: "Fire cleanses what rot touches! None pass—and none touch this stone!"
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5400,
        showBoss: true,
        text: "Another cursed relic! Step away from the square!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'revelation',
        cameraX: 5550,
        showBoss: false,
        sealDrop: true,
        text: "A second dark Seal—twin to the foul stone at St. Cuthbert's."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'victory',
        cameraX: 5550,
        showBoss: false,
        sealShattered: true,
        text: "Two destroyed. Whoever planted these across the north, I will hunt them down."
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
        text: "More corpses choke the roads than before... The dead are multiplying."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5650,
        showBoss: true,
        text: "Foul beast of the cairn! You guard another of those cursed Seals!"
      },
      {
        speaker: 'MORHOLT',
        mood: 'confrontation',
        cameraX: 5650,
        showBoss: true,
        text: "NONE PASS THE CAIRN! THE ANCIENT STONE MUST NOT BREAK!"
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5650,
        showBoss: true,
        text: "Your woods crawl with the risen dead! By the Cross, it falls!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'revelation',
        cameraX: 5800,
        showBoss: false,
        sealDrop: true,
        text: "Three Seals now—yet the undead grow thicker and fiercer every mile."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'victory',
        cameraX: 5800,
        showBoss: false,
        sealShattered: true,
        text: "More Seals must cluster further north... closer to whoever forged them."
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
        text: "The sea wind reeks of graves. Armed dead hold the Firth crossing."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5900,
        showBoss: true,
        text: "Lower your lance, Hepburn! Let me pass toward Edinburgh!"
      },
      {
        speaker: 'LORD HEPBURN',
        mood: 'confrontation',
        cameraX: 5900,
        showBoss: true,
        text: "Three stones shattered behind you, priest... You know not what you unbind!"
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5900,
        showBoss: true,
        text: "Lies! Those dark Seals fuel this blight—and yours falls next!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'revelation',
        cameraX: 6050,
        showBoss: false,
        sealDrop: true,
        text: "'What you unbind...' Why guard a cursed stone as though it were a gate?"
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'victory',
        cameraX: 6050,
        showBoss: false,
        sealShattered: true,
        text: "Ravings of the damned. Still... the road to Edinburgh lies open."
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
        text: "Edinburgh itself drowns in the dead. Even the capital's bells are silent."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 6170,
        showBoss: true,
        text: "A stone fiend torn loose from the spires! Clear the Royal Mile!"
      },
      {
        speaker: 'VAELGOR',
        mood: 'confrontation',
        cameraX: 6170,
        showBoss: true,
        text: "RAAARGH! TURN BACK FROM ST. GILES, MORTAL!"
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 6170,
        showBoss: true,
        text: "Nothing bars me from the Cathedral now!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'victory',
        cameraX: 6320,
        showBoss: false,
        sealShattered: true,
        text: "Five cursed Seals shattered. Only St. Giles lies ahead—I must reach Malachi."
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
        text: "Cathedral knights bar their own sanctuary? Why lock out the faithful?"
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 6150,
        showBoss: true,
        text: "Preceptor Callum! The city falls—lower your mace and open the gates!"
      },
      {
        speaker: 'KNIGHT-PRECEPTOR CALLUM',
        mood: 'confrontation',
        cameraX: 6150,
        showBoss: true,
        text: "Five wards broken across the shires! None touch the Sixth Seal!"
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 6150,
        showBoss: true,
        text: "Wards?! Those cursed stones have raised half the graves in Scotland!"
      },
      {
        speaker: 'KNIGHT-PRECEPTOR CALLUM',
        mood: 'confrontation',
        cameraX: 6150,
        showBoss: true,
        text: "Look beneath your feet, priest! The dead answer something BELOW St. Giles—not our Seals!"
      }
    ],
    post: [
      {
        speaker: 'KNIGHT-PRECEPTOR CALLUM',
        mood: 'confrontation',
        cameraX: 6220,
        showBoss: true,
        bossDefeated: true,
        sealShattered: true,
        text: "No... the Sixth Seal... broken... Whatever slept below just woke..."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'revelation',
        cameraX: 6220,
        showBoss: false,
        sealShattered: true,
        text: "A dying knight's fear... or were these Seals never raising the dead at all?"
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 6220,
        showBoss: false,
        sealShattered: true,
        text: "A hidden stair yawns beneath the altar. Whatever waits down there, I end it now."
      }
    ]
  },
  7: {
    pre: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 0,
        showBoss: false,
        text: "An ossuary buried beneath St. Giles... Who commands the dead from here?"
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 6360,
        showBoss: true,
        text: "Archbishop Malachi?! This altar... the blight... ALL of this is yours?!"
      },
      {
        speaker: 'ARCHBISHOP MALACHI',
        mood: 'confrontation',
        cameraX: 6360,
        showBoss: true,
        text: "Six consecrated Seals barred my vault. Dark sorcery could never touch them."
      },
      {
        speaker: 'ARCHBISHOP MALACHI',
        mood: 'confrontation',
        cameraX: 6360,
        showBoss: true,
        text: "So I stained the shires with blight—and sent a faithful priest to shatter my chains."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'confrontation',
        cameraX: 6360,
        showBoss: true,
        text: "You used me?! You drowned Scotland in corpses for throne and dark power?!"
      },
      {
        speaker: 'ARCHBISHOP MALACHI',
        mood: 'confrontation',
        cameraX: 6360,
        showBoss: true,
        text: "Think what you will, Johnathan. All six locks are broken—now kneel!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'victory',
        cameraX: 6500,
        showBoss: true,
        bossDefeated: true,
        text: "It's over. Without his Crozier, the dead sink back into quiet rest."
      },
      {
        speaker: 'DEACON MURDOCH',
        mood: 'revelation',
        cameraX: 6540,
        showBoss: true,
        bossDefeated: true,
        showMurdoch: true,
        text: "Lower your cross, Johnathan. There is no more fight left in this vault."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 6540,
        showBoss: true,
        bossDefeated: true,
        showMurdoch: true,
        text: "Murdoch? Did you serve this madness too?"
      },
      {
        speaker: 'DEACON MURDOCH',
        mood: 'revelation',
        cameraX: 6540,
        showBoss: true,
        bossDefeated: true,
        showMurdoch: true,
        text: "I kept watch by his altar, as he asked. Yet I never wanted this for him—or you."
      },
      {
        speaker: 'DEACON MURDOCH',
        mood: 'revelation',
        cameraX: 6540,
        showBoss: true,
        bossDefeated: true,
        showMurdoch: true,
        text: "He wanted no crown, Johnathan. The same fire that took your parents took his wife and young son."
      },
      {
        speaker: 'DEACON MURDOCH',
        mood: 'revelation',
        cameraX: 6540,
        showBoss: true,
        bossDefeated: true,
        showMurdoch: true,
        text: "He pulled you from those ashes... and spent twenty years trying to pull them back."
      },
      {
        speaker: 'DEACON MURDOCH',
        mood: 'revelation',
        cameraX: 6560,
        showBoss: false,
        showMurdoch: true,
        text: "Your mother's cross, Johnathan. He kept it in his sleeve until the end."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 6560,
        showBoss: false,
        showMurdoch: true,
        text: "May they rest, then... all of them."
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
    skyBottom: '#144439',
    groundFill: '#0b1914',
    accentColor: '#69f0ae'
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
      text: 'Press [SPACE] to Jump onto the platform!',
      padText: 'Press [✕] to Jump onto the platform!',
      touchText: 'Tap [JUMP] to Jump onto the platform!'
    },
    {
      id: 'doublejump',
      triggerX: 1650,
      pause: true,
      speaker: 'Training',
      text: 'Tap [SPACE] twice midair to Double Jump!',
      padText: 'Tap [✕] twice midair to Double Jump!',
      touchText: 'Tap [JUMP] twice midair to Double Jump!'
    },
    {
      id: 'kneel',
      triggerX: 2040,
      pause: true,
      speaker: 'Father Johnathan',
      text: 'Hold [S] or [↓] to Kneel (or +[SPACE] on a ledge to drop).',
      padText: 'Hold [↓] to Kneel (or +[✕] on a ledge to drop).',
      touchText: 'Hold D-Pad [↓] to Kneel (or +[JUMP] on a ledge to drop).'
    },
    {
      id: 'equip_crucifix',
      triggerX: 2480,
      pause: true,
      speaker: 'Father Johnathan',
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
      text: 'Press [E] to unleash Spirit Smite!',
      padText: 'Press [△] to unleash Spirit Smite!',
      touchText: 'Tap [SMITE] to unleash Spirit Smite!'
    }
  ]
};
