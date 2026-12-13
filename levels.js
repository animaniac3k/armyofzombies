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
      'Hellish rot splits the churchyard earth as bloated grave-ooze Marrow-Maw bars St. Cuthbert’s Kirk.',
    stageLength: 7750,
    checkpointX: 3680,
    bossCheckpointX: 6720,
    bossArenaX: 7100,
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
        zone: 'both',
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
        zone: 'early',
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
        zone: 'early',
        score: 140
      },
      {
        type: 'tomb_hands',
        name: 'Grabbing Tomb-Hand',
        hp: 2,
        speed: 0,
        width: 34,
        height: 30,
        behavior: 'ground_grab',
        zone: 'late',
        score: 210
      },
      {
        type: 'crypt_hound',
        name: 'Barrow Blight-Hound',
        hp: 2,
        speed: 110,
        width: 38,
        height: 28,
        behavior: 'lunge_charge',
        zone: 'late',
        score: 195
      }
    ],
    subBoss: {
      name: 'Malgrath',
      title: 'Crypt Wing-Fiend',
      kind: 'winged_fiend',
      maxHp: 14,
      width: 58,
      height: 66,
      colorPrimary: '#1e3a8a',
      colorSecondary: '#4dd0e1'
    },
    boss: {
      name: 'Marrow-Maw',
      title: 'The Grave-Ooze of St. Cuthbert’s',
      maxHp: 38,
      width: 84,
      height: 108,
      colorPrimary: '#0f766e',
      colorSecondary: '#2dd4bf',
      attacks: ['Ectoplasm Surge', 'Bone-Shrapnel Volley', 'Kirk-Bell Slam'],
      lore: 'St. Cuthbert’s fallen sexton and buried dead fused by hellish slime into a shambling churchyard abomination.'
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
{ x: 3250, y: 270, w: 140, h: 16 },
{ x: 3960, y: 280, w: 140, h: 16 },
{ x: 4340, y: 235, w: 145, h: 16 },
{ x: 4770, y: 245, w: 150, h: 16 },
{ x: 5100, y: 245, w: 140, h: 16 },
{ x: 5440, y: 285, w: 150, h: 16 },
{ x: 5790, y: 285, w: 140, h: 16 },
{ x: 6130, y: 235, w: 150, h: 16 },
{ x: 6490, y: 280, w: 140, h: 16 },
{ x: 6800, y: 245, w: 120, h: 16 },
{ x: 7220, y: 285, w: 130, h: 16 }
    ],
    pits: [
{ x: 730, w: 72 },
{ x: 1590, w: 120 },
{ x: 2810, w: 170 },
{ x: 5280, w: 95 },
{ x: 5660, w: 82 },
{ x: 6360, w: 78 }
    ],
    bridges: [
{ x: 1590, w: 120 },
{ x: 2810, w: 170, brokenGap: { offset: 56, w: 58 } }
    ],
    chests: [
{ x: 600, y: 245, reward: 'holywater' },
{ x: 1810, y: 235, reward: 'armor' },
{ x: 2400, y: 250, reward: 'crucifix' },
{ x: 5150, y: 245, reward: 'crucifix' },
{ x: 5510, y: 285, reward: 'holywater' },
{ x: 6190, y: 235, reward: 'armor' }
    ]
  },

  {
    id: 2,
    roman: 'II',
    title: 'The Plagued Village of Crossmoor',
    subtitle: 'Flames Over the Border Hamlet',
    location: 'Crossmoor Parish, Northumberland',
    story:
      'Flames and sulfur choke Crossmoor while the bloated Pustule-Abbot gloats over the plagued market square.',
    stageLength: 8070,
    checkpointX: 3740,
    bossCheckpointX: 6960,
    bossArenaX: 7340,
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
        zone: 'both',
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
        zone: 'early',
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
        zone: 'early',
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
        zone: 'both',
        score: 140
      },
      {
        type: 'tomb_hands',
        name: 'Charred Grave-Hand',
        hp: 2,
        speed: 0,
        width: 34,
        height: 30,
        behavior: 'ground_grab',
        zone: 'late',
        score: 220
      },
      {
        type: 'plague_censer',
        name: 'Pyre Censer-Monk',
        hp: 3,
        speed: 50,
        width: 30,
        height: 48,
        behavior: 'hazard_lob',
        zone: 'late',
        score: 240
      }
    ],
    subBoss: {
      name: 'Pyre-Breaker Morvath',
      title: 'Executioner of Crossmoor',
      kind: 'ossuary_brute',
      maxHp: 16,
      width: 60,
      height: 76,
      colorPrimary: '#7f1d1d',
      colorSecondary: '#f97316'
    },
    boss: {
      name: 'The Pustule-Abbot',
      title: 'Plague-Fiend of Crossmoor',
      maxHp: 37,
      width: 88,
      height: 106,
      colorPrimary: '#7f1d1d',
      colorSecondary: '#f59e0b',
      attacks: ['Plague-Cleaver Arc', 'Sulfur Bile-Volley', 'Belly-Maw Charge'],
      lore: 'Crossmoor’s warped parish cleric swollen into a sulfur-oozing plague demon with a second tooth-lined maw across his belly.'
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
{ x: 3320, y: 270, w: 140, h: 16 },
{ x: 4030, y: 280, w: 140, h: 16 },
{ x: 4440, y: 235, w: 150, h: 16 },
{ x: 4920, y: 235, w: 150, h: 16 },
{ x: 5180, y: 240, w: 150, h: 16 },
{ x: 5610, y: 240, w: 150, h: 16 },
{ x: 5960, y: 290, w: 140, h: 16 },
{ x: 6310, y: 235, w: 150, h: 16 },
{ x: 6680, y: 280, w: 140, h: 16 },
{ x: 7000, y: 240, w: 120, h: 16 },
{ x: 7460, y: 280, w: 140, h: 16 }
    ],
    pits: [
{ x: 780, w: 65 },
{ x: 1640, w: 145 },
{ x: 2980, w: 72 },
{ x: 5360, w: 92 },
{ x: 5790, w: 155 },
{ x: 6550, w: 75 }
    ],
    bridges: [
{ x: 1640, w: 145 },
{ x: 5790, w: 155, brokenGap: { offset: 50, w: 55 } }
    ],
    chests: [
{ x: 640, y: 235, reward: 'armor' },
{ x: 1250, y: 245, reward: 'crucifix' },
{ x: 2210, y: 280, reward: 'holywater' },
{ x: 5230, y: 240, reward: 'armor' },
{ x: 5680, y: 240, reward: 'holywater' },
{ x: 6390, y: 235, reward: 'armor' }
    ]
  },

  {
    id: 3,
    roman: 'III',
    title: 'The Caledonian Blackwood & Moors',
    subtitle: 'Flight North Toward Edinburgh',
    location: 'Scottish Borders Wilderness',
    story:
      'The Antlered War-Wraith stalks the Blackwood moors, driving thickening hordes across the border trail.',
    stageLength: 8410,
    checkpointX: 3910,
    bossCheckpointX: 7360,
    bossArenaX: 7680,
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
        zone: 'both',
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
        zone: 'early',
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
        zone: 'both',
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
        zone: 'early',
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
        zone: 'early',
        score: 190
      },
      {
        type: 'mire_roots',
        name: 'Strangling Bog-Hand',
        hp: 2,
        speed: 0,
        width: 34,
        height: 30,
        behavior: 'ground_grab',
        zone: 'late',
        score: 230
      },
      {
        type: 'moor_imp',
        name: 'Cairn Night-Fiend',
        hp: 2,
        speed: 105,
        width: 34,
        height: 30,
        behavior: 'hover_strafe',
        zone: 'late',
        score: 230
      }
    ],
    subBoss: {
      name: 'Wicker-Wing Skarn',
      title: 'Moorland Demon-Stalker',
      kind: 'winged_fiend',
      maxHp: 18,
      width: 60,
      height: 68,
      colorPrimary: '#14532d',
      colorSecondary: '#69f0ae'
    },
    boss: {
      name: 'The Antlered War-Wraith',
      title: 'Hell-Warden of the Blackwood',
      maxHp: 43,
      width: 92,
      height: 120,
      colorPrimary: '#14532d',
      colorSecondary: '#69f0ae',
      attacks: ['Hell-Claymore Cleave', 'Emerald Pyre Fan', 'Antlered Charge'],
      lore: 'Towering skeletal Highland war-demon crowned with iron-chained elk antlers and blazing green hellfire.'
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
{ x: 3480, y: 270, w: 140, h: 16 },
{ x: 4220, y: 280, w: 140, h: 16 },
{ x: 4650, y: 235, w: 150, h: 16 },
{ x: 5170, y: 235, w: 150, h: 16 },
{ x: 5440, y: 235, w: 150, h: 16 },
{ x: 5890, y: 230, w: 150, h: 16 },
{ x: 6270, y: 280, w: 140, h: 16 },
{ x: 6620, y: 235, w: 150, h: 16 },
{ x: 6990, y: 275, w: 140, h: 16 },
{ x: 7340, y: 230, w: 130, h: 16 },
{ x: 7810, y: 275, w: 140, h: 16 }
    ],
    pits: [
{ x: 820, w: 68 },
{ x: 1370, w: 115 },
{ x: 2390, w: 68 },
{ x: 3150, w: 70 },
{ x: 5620, w: 100 },
{ x: 6070, w: 185 },
{ x: 7240, w: 70 }
    ],
    bridges: [
{ x: 1370, w: 115 },
{ x: 6070, w: 185, brokenGap: { offset: 60, w: 62 } }
    ],
    chests: [
{ x: 680, y: 235, reward: 'armor' },
{ x: 1270, y: 225, reward: 'goldcross' },
{ x: 2260, y: 275, reward: 'holywater' },
{ x: 5490, y: 235, reward: 'goldcross' },
{ x: 5960, y: 230, reward: 'sword' },
{ x: 6690, y: 235, reward: 'armor' }
    ]
  },

  {
    id: 4,
    roman: 'IV',
    title: 'The Storm-Lashed Firth Viaduct',
    subtitle: 'Coastal Siege Before the Capital',
    location: 'Firth of Forth Viaduct & Sea Keep',
    story:
      'Storm-lashed Kraken-Maw clings to the Firth Viaduct as abyssal horrors surge toward Edinburgh.',
    stageLength: 8770,
    checkpointX: 4040,
    bossCheckpointX: 7680,
    bossArenaX: 8040,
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
        zone: 'early',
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
        zone: 'both',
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
        zone: 'early',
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
        zone: 'both',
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
        zone: 'both',
        score: 240
      },
      {
        type: 'abyssal_claws',
        name: 'Drowned Reef-Hand',
        hp: 3,
        speed: 0,
        width: 34,
        height: 30,
        behavior: 'ground_grab',
        zone: 'late',
        score: 250
      },
      {
        type: 'bastion_halberdier',
        name: 'Storm-Keep Halberdier',
        hp: 4,
        speed: 86,
        width: 34,
        height: 50,
        behavior: 'lunge_charge',
        zone: 'late',
        score: 270
      }
    ],
    subBoss: {
      name: 'Drowned Bastion-Fiend',
      title: 'Warden of the Sea Keep',
      kind: 'ossuary_brute',
      maxHp: 20,
      width: 62,
      height: 78,
      colorPrimary: '#1e3a8a',
      colorSecondary: '#80d8ff'
    },
    boss: {
      name: 'Kraken-Maw',
      title: 'Leviathan of the Firth Viaduct',
      maxHp: 48,
      width: 96,
      height: 112,
      colorPrimary: '#312e81',
      colorSecondary: '#38bdf8',
      attacks: ['Tentacle Surge', 'Abyssal Lightning Fan', 'Ship-Mast Storm Bolt'],
      lore: 'Barnacle-shelled crustacean-cephalopod demon clinging to the Firth bridge with sucker tentacles and a storm-charged mast.'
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
{ x: 3610, y: 270, w: 140, h: 16 },
{ x: 4380, y: 280, w: 140, h: 16 },
{ x: 4860, y: 235, w: 150, h: 16 },
{ x: 5400, y: 235, w: 150, h: 16 },
{ x: 5680, y: 235, w: 150, h: 16 },
{ x: 6140, y: 230, w: 160, h: 16 },
{ x: 6530, y: 280, w: 140, h: 16 },
{ x: 6910, y: 235, w: 150, h: 16 },
{ x: 7300, y: 275, w: 140, h: 16 },
{ x: 7670, y: 235, w: 130, h: 16 },
{ x: 8170, y: 275, w: 140, h: 16 }
    ],
    pits: [
{ x: 810, w: 70 },
{ x: 1410, w: 120 },
{ x: 2450, w: 70 },
{ x: 3145, w: 205 },
{ x: 5860, w: 105 },
{ x: 6420, w: 74 },
{ x: 7550, w: 72 }
    ],
    bridges: [
{ x: 1410, w: 120 },
{ x: 3145, w: 205, brokenGap: { offset: 70, w: 64 } }
    ],
    chests: [
{ x: 680, y: 235, reward: 'goldcross' },
{ x: 1310, y: 230, reward: 'armor' },
{ x: 2310, y: 275, reward: 'sword' },
{ x: 5730, y: 235, reward: 'sword' },
{ x: 6220, y: 230, reward: 'holywater' },
{ x: 6990, y: 235, reward: 'armor' }
    ]
  },

  {
    id: 5,
    roman: 'V',
    title: 'Plague-Stricken Old Town Edinburgh',
    subtitle: 'The Royal Mile Under a Blood Moon',
    location: 'Old Town & St. Giles Precinct, Edinburgh',
    story:
      'Winged spire-flayer Vaelgor circles burning Old Town while Hell’s legion closes around St. Giles.',
    stageLength: 9110,
    checkpointX: 4170,
    bossCheckpointX: 8000,
    bossArenaX: 8380,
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
        zone: 'both',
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
        zone: 'early',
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
        zone: 'both',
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
        zone: 'early',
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
        zone: 'early',
        score: 230
      },
      {
        type: 'plague_censer',
        name: 'Blight-Censer Acolyte',
        hp: 3,
        speed: 56,
        width: 30,
        height: 48,
        behavior: 'hazard_lob',
        zone: 'late',
        score: 270
      },
      {
        type: 'spire_fiend',
        name: 'Blood-Moon Belfry Imp',
        hp: 3,
        speed: 118,
        width: 34,
        height: 30,
        behavior: 'hover_strafe',
        zone: 'late',
        score: 265
      }
    ],
    subBoss: {
      name: 'Gorgoroth of the Belfry',
      title: 'Blood-Moon Spire Demon',
      kind: 'winged_fiend',
      maxHp: 22,
      width: 62,
      height: 70,
      colorPrimary: '#581c87',
      colorSecondary: '#ff4081'
    },
    boss: {
      name: 'Vaelgor',
      title: 'The Spire-Flayer of Old Town',
      maxHp: 53,
      width: 96,
      height: 110,
      colorPrimary: '#881337',
      colorSecondary: '#ff4081',
      attacks: ['Spire-Flayer Dive', 'Brimstone Sonic Shriek', 'Crimson Talon Hail'],
      lore: 'Winged cathedral terror of flayed crimson sinew and cracked obsidian plates, circling burning Edinburgh.'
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
{ x: 3740, y: 270, w: 140, h: 16 },
{ x: 4520, y: 280, w: 140, h: 16 },
{ x: 5040, y: 230, w: 150, h: 16 },
{ x: 5610, y: 230, w: 150, h: 16 },
{ x: 5940, y: 230, w: 150, h: 16 },
{ x: 6380, y: 225, w: 150, h: 16 },
{ x: 6780, y: 285, w: 140, h: 16 },
{ x: 7170, y: 230, w: 160, h: 16 },
{ x: 7580, y: 275, w: 140, h: 16 },
{ x: 7970, y: 230, w: 140, h: 16 },
{ x: 8510, y: 270, w: 150, h: 16 }
    ],
    pits: [
{ x: 830, w: 66 },
{ x: 1440, w: 115 },
{ x: 2520, w: 72 },
{ x: 3410, w: 72 },
{ x: 6120, w: 105 },
{ x: 6565, w: 195 },
{ x: 7850, w: 74 }
    ],
    bridges: [
{ x: 1440, w: 115 },
{ x: 6565, w: 195, brokenGap: { offset: 68, w: 58 } }
    ],
    chests: [
{ x: 680, y: 235, reward: 'armor' },
{ x: 1330, y: 225, reward: 'sword' },
{ x: 2370, y: 275, reward: 'armor' },
{ x: 5990, y: 230, reward: 'daggers' },
{ x: 6460, y: 225, reward: 'daggers' },
{ x: 7250, y: 230, reward: 'armor' }
    ]
  },

  {
    id: 6,
    roman: 'VI',
    title: 'St. Giles Cathedral Gates & Bell-Cloister',
    subtitle: 'Stand Before the Sanctuary Threshold',
    location: 'Outer Cloister of St. Giles Cathedral',
    story:
      'Lord-General Abaddon guards the shattered gates of St. Giles at the threshold of the half-open Pit.',
    stageLength: 8950,
    checkpointX: 4180,
    bossCheckpointX: 7980,
    bossArenaX: 8200,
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
        zone: 'both',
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
        zone: 'early',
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
        zone: 'both',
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
        zone: 'early',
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
        zone: 'early',
        score: 225
      },
      {
        type: 'tomb_hands',
        name: 'Nave Ossuary Hand',
        hp: 3,
        speed: 0,
        width: 34,
        height: 30,
        behavior: 'ground_grab',
        zone: 'late',
        score: 280
      },
      {
        type: 'sanctum_charger',
        name: 'Sanctum Pike-Knight',
        hp: 4,
        speed: 92,
        width: 34,
        height: 50,
        behavior: 'lunge_charge',
        zone: 'late',
        score: 290
      }
    ],
    subBoss: {
      name: 'Sanctum Iron-Gorgon',
      title: 'Gatekeeper of the Nave',
      kind: 'ossuary_brute',
      maxHp: 24,
      width: 62,
      height: 80,
      colorPrimary: '#1e293b',
      colorSecondary: '#fbbf24'
    },
    boss: {
      name: 'Lord-General Abaddon',
      title: 'Champion of the Abyssal Gate',
      maxHp: 58,
      width: 92,
      height: 116,
      colorPrimary: '#1e3a8a',
      colorSecondary: '#fbbf24',
      attacks: ['Hellfire Morningstar Slam', 'Spinning Gate-Cross', 'Armored Vanguard Charge'],
      lore: 'Fallen Cathedral champion forged in hellfire—broken golden halo spiked onto horned iron armor guarding the threshold below St. Giles.'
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
{ x: 3750, y: 270, w: 140, h: 16 },
{ x: 4530, y: 280, w: 140, h: 16 },
{ x: 5040, y: 235, w: 150, h: 16 },
{ x: 5580, y: 235, w: 150, h: 16 },
{ x: 5860, y: 235, w: 150, h: 16 },
{ x: 6370, y: 230, w: 150, h: 16 },
{ x: 6770, y: 280, w: 150, h: 16 },
{ x: 7170, y: 230, w: 150, h: 16 },
{ x: 7580, y: 275, w: 150, h: 16 },
{ x: 7960, y: 235, w: 140, h: 16 },
{ x: 8370, y: 275, w: 150, h: 16 }
    ],
    pits: [
{ x: 810, w: 66 },
{ x: 1420, w: 72 },
{ x: 2450, w: 130 },
{ x: 3420, w: 74 },
{ x: 6040, w: 105 },
{ x: 6560, w: 200 },
{ x: 7860, w: 74 }
    ],
    bridges: [
{ x: 2450, w: 130 },
{ x: 6560, w: 200, brokenGap: { offset: 70, w: 58 } }
    ],
    chests: [
{ x: 650, y: 240, reward: 'armor' },
{ x: 1290, y: 230, reward: 'daggers' },
{ x: 2330, y: 275, reward: 'armor' },
{ x: 5910, y: 235, reward: 'armor' },
{ x: 6440, y: 230, reward: 'sword' },
{ x: 7240, y: 230, reward: 'armor' }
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
      'Below St. Giles’s altar, the half-open Gates of Hell yawn wide before Archbishop Malachi’s forbidden dais.',
    stageLength: 9440,
    checkpointX: 4270,
    bossCheckpointX: 8280,
    bossArenaX: 8660,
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
        zone: 'early',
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
        zone: 'both',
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
        zone: 'both',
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
        zone: 'both',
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
        zone: 'early',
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
        zone: 'early',
        score: 230
      },
      {
        type: 'abyssal_claws',
        name: 'Ossuary Abyss-Hand',
        hp: 3,
        speed: 0,
        width: 34,
        height: 30,
        behavior: 'ground_grab',
        zone: 'late',
        score: 300
      },
      {
        type: 'spire_fiend',
        name: 'Seraphic Bone-Imp',
        hp: 3,
        speed: 122,
        width: 34,
        height: 30,
        behavior: 'hover_strafe',
        zone: 'late',
        score: 295
      }
    ],
    subBoss: {
      name: 'Azaziel',
      title: 'Ossuary Wing-Warden',
      kind: 'winged_fiend',
      maxHp: 26,
      width: 64,
      height: 72,
      colorPrimary: '#3b0764',
      colorSecondary: '#00e676'
    },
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
{ x: 3840, y: 270, w: 140, h: 16 },
{ x: 4640, y: 280, w: 150, h: 16 },
{ x: 5180, y: 235, w: 150, h: 16 },
{ x: 5770, y: 235, w: 160, h: 16 },
{ x: 6140, y: 235, w: 150, h: 16 },
{ x: 6580, y: 230, w: 150, h: 16 },
{ x: 7000, y: 280, w: 150, h: 16 },
{ x: 7410, y: 230, w: 150, h: 16 },
{ x: 7830, y: 275, w: 150, h: 16 },
{ x: 8240, y: 230, w: 150, h: 16 },
{ x: 8790, y: 275, w: 150, h: 16 }
    ],
    pits: [
{ x: 820, w: 68 },
{ x: 1440, w: 72 },
{ x: 2425, w: 135 },
{ x: 3500, w: 76 },
{ x: 6320, w: 110 },
{ x: 6765, w: 215 },
{ x: 8130, w: 78 }
    ],
    bridges: [
{ x: 2425, w: 135 },
{ x: 6765, w: 215, brokenGap: { offset: 75, w: 64 } }
    ],
    chests: [
{ x: 670, y: 240, reward: 'armor' },
{ x: 1310, y: 230, reward: 'daggers' },
{ x: 2320, y: 275, reward: 'armor' },
{ x: 6190, y: 235, reward: 'daggers' },
{ x: 6660, y: 230, reward: 'sword' },
{ x: 7490, y: 230, reward: 'armor' }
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
    text: "You send the boy alone into the teeth of the dead?"
  },
  {
    speaker: 'ARCHBISHOP MALACHI',
    mood: 'omen',
    text: "Only the pure can survive what waits ahead. Let his faith be tested."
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
        text: "St. Cuthbert's has fallen. Hellish rot bubbles right up out of the churchyard graves."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5150,
        showBoss: true,
        text: "Back to the earth, abomination!"
      },
      {
        speaker: 'MARROW-MAW',
        mood: 'confrontation',
        cameraX: 5150,
        showBoss: true,
        text: "GRRAAARGKH!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'victory',
        cameraX: 6920,
        showBoss: false,
        text: "St. Cuthbert's rests quiet again. Now north to Crossmoor."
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
        text: "Crossmoor burns in sulfur fog. Even the parish dead march in the ash."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5400,
        showBoss: true,
        text: "Answer for these dead, plague-fiend!"
      },
      {
        speaker: 'THE PUSTULE-ABBOT',
        mood: 'confrontation',
        cameraX: 5400,
        showBoss: true,
        text: "BWRAAARGKH!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'victory',
        cameraX: 7160,
        showBoss: false,
        text: "Crossmoor's cauldron is broken. The trail leads into the Blackwood."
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
        text: "The dead grow thicker every mile north... Something darker claims the Blackwood."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5650,
        showBoss: true,
        text: "Stand clear of the northern road, wraith!"
      },
      {
        speaker: 'THE ANTLERED WAR-WRAITH',
        mood: 'confrontation',
        cameraX: 5650,
        showBoss: true,
        text: "SKREEEAGKH!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'victory',
        cameraX: 7500,
        showBoss: false,
        text: "The Blackwood clears. Nothing bars the Firth Viaduct now."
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
        text: "Storm-waves lash the Firth Viaduct—and the sea itself breeds nightmares."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 5900,
        showBoss: true,
        text: "Back to the deep! Nothing keeps me from Edinburgh!"
      },
      {
        speaker: 'KRAKEN-MAW',
        mood: 'confrontation',
        cameraX: 5900,
        showBoss: true,
        text: "GLRAAARGKH!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'victory',
        cameraX: 7860,
        showBoss: false,
        text: "Back into the black sea with you. Edinburgh lies ahead."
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
        text: "Old Town burns under a blood moon. St. Giles stands right beyond the smoke."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 6170,
        showBoss: true,
        text: "Winged fiend! Clear the Royal Mile!"
      },
      {
        speaker: 'VAELGOR',
        mood: 'confrontation',
        cameraX: 6170,
        showBoss: true,
        text: "KRRRAAAKH!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'victory',
        cameraX: 8200,
        showBoss: false,
        text: "The Royal Mile is won. St. Giles's gates stand just ahead."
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
        text: "Brimstone pours through St. Giles's doors. The heart of this nightmare waits inside."
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 6150,
        showBoss: true,
        text: "Step aside, hell-spawn—I will shut the Pit!"
      },
      {
        speaker: 'LORD-GENERAL ABADDON',
        mood: 'confrontation',
        cameraX: 6150,
        showBoss: true,
        text: "RAAAARGKH!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'victory',
        cameraX: 8020,
        showBoss: false,
        text: "The gate falls—and a stair opens beneath the high altar..."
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
        text: "A stair yawns beneath the high altar... Who commands the dead from below?"
      }
    ],
    boss: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'omen',
        cameraX: 6360,
        showBoss: true,
        text: "Archbishop Malachi?! The Gates of Hell... ALL of these monsters spilled from YOUR altar?!"
      },
      {
        speaker: 'ARCHBISHOP MALACHI',
        mood: 'confrontation',
        cameraX: 6360,
        showBoss: true,
        text: "Half-open, Johnathan. Dark sorcery could push the Gates of Hell no wider."
      },
      {
        speaker: 'ARCHBISHOP MALACHI',
        mood: 'confrontation',
        cameraX: 6360,
        showBoss: true,
        text: "The Pit demanded a pure, unbroken servant of God tested in blood—so I loosed six trials and drew you straight here."
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'confrontation',
        cameraX: 6360,
        showBoss: true,
        text: "You unleashed monsters across Scotland and left whole parishes to rot—just to use me?!"
      },
      {
        speaker: 'ARCHBISHOP MALACHI',
        mood: 'confrontation',
        cameraX: 6360,
        showBoss: true,
        text: "The beasts and ashes on the road were mere cinders beneath the work. All that mattered was tearing this Gate wide!"
      },
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'confrontation',
        cameraX: 6360,
        showBoss: true,
        text: "You'd drown the living in Hell for your own selfish will! I'll close that Gate myself!"
      },
      {
        speaker: 'ARCHBISHOP MALACHI',
        mood: 'confrontation',
        cameraX: 6360,
        showBoss: true,
        text: "Test your faith one last time, boy. Death obeys me tonight—now kneel!"
      }
    ],
    post: [
      {
        speaker: 'FATHER JOHNATHAN',
        mood: 'victory',
        cameraX: 6500,
        showBoss: true,
        bossDefeated: true,
        text: "It's done. With his Crozier broken, the Gate seals shut and the dead fall still."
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
        text: "Murdoch? Did you help him loose Hell upon the shires?"
      },
      {
        speaker: 'DEACON MURDOCH',
        mood: 'revelation',
        cameraX: 6540,
        showBoss: true,
        bossDefeated: true,
        showMurdoch: true,
        text: "I kept watch by his altar, as he asked. Yet I never wanted this for him—or for you."
      },
      {
        speaker: 'DEACON MURDOCH',
        mood: 'revelation',
        cameraX: 6540,
        showBoss: true,
        bossDefeated: true,
        showMurdoch: true,
        text: "He sought no crown in Hell, Johnathan. The same fire that took your parents took his wife and young son."
      },
      {
        speaker: 'DEACON MURDOCH',
        mood: 'revelation',
        cameraX: 6540,
        showBoss: true,
        bossDefeated: true,
        showMurdoch: true,
        text: "He pulled you from those ashes... and spent twenty years trying to tear open death to pull them back."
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
    skyBottom: '#0c1f35',
    groundFill: '#0b101b',
    accentColor: '#67e8f9'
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
