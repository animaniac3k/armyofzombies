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
    speed: 520,
    damage: 1,
    maxOnScreen: 3,
    description: 'Fast spinning silver-iron cross. Fires horizontally, straight up, or diagonally downward in midair.'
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
    description: 'Close-range consecrated broadsword slash that cleaves undead lines and shatters enemy projectiles.'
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
    maxOnScreen: 5,
    description: 'Rapid twin silver blades launched in tandem—ideal for flying harpies and nimble bosses.'
  },
  shovel: {
    id: 'shovel',
    name: "Gravedigger's Iron Shovel",
    shortName: 'SHOVEL',
    color: '#94a3b8',
    accent: '#fbbf24',
    cooldown: 0.36,
    speed: 0,
    damage: 3.0,
    maxOnScreen: 1,
    description: 'Rare heavy iron spade that smashes undead skulls and deflects projectiles.'
  },
  shield: {
    id: 'shield',
    name: 'Templar Sanctum Shield',
    shortName: 'SHIELD',
    color: '#fbbf24',
    accent: '#f8fafc',
    cooldown: 0.10,
    speed: 0,
    damage: 1.2,
    maxOnScreen: 1,
    description: 'Sanctified heater shield. Hold to block enemy projectiles and bash foes at close range.'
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
    mockupConfig: {
      cameraX: 280,
      playerX: 215,
      playerY: 282,
      playerArmor: 'iron',
      playerWeapon: 'crucifix',
      playerState: 'jump',
      playerAim: 'right',
      bossX: 645,
      bossY: 260,
      bossPhase: 1,
      enemies: [
        { type: 'grave_zombie', x: 380, y: 322, dir: -1, frame: 0.4 },
        { type: 'crypt_skeleton', x: 475, y: 236, dir: -1, frame: 0.8 },
        { type: 'night_crow', x: 490, y: 145, dir: -1, frame: 0.2 }
      ],
      projectiles: [
        { weapon: 'crucifix', x: 310, y: 270, vx: 1, vy: 0, rot: 0.8 },
        { weapon: 'crucifix', x: 430, y: 265, vx: 1, vy: 0, rot: 2.3 },
        { weapon: 'enemy_bone', x: 405, y: 215, vx: -1, vy: -0.4, rot: 1.1 }
      ],
      chest: { x: 135, y: 334, opened: false }
    },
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
        speed: 55,
        width: 30,
        height: 46,
        behavior: 'lurch',
        score: 100
      },
      {
        type: 'crypt_skeleton',
        name: 'Crypt Bone-Thrower',
        hp: 2,
        speed: 45,
        width: 28,
        height: 48,
        behavior: 'throw_arc',
        score: 180
      },
      {
        type: 'night_crow',
        name: 'Carrion Night-Crow',
        hp: 1,
        speed: 130,
        width: 32,
        height: 24,
        behavior: 'swoop',
        score: 140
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
      name: 'Angus the Risen Sexton',
      title: 'The Gravedigger Goliath',
      maxHp: 32,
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
{ x: 1620, w: 80 },
{ x: 2870, w: 75 },
{ x: 3890, w: 82 },
{ x: 4590, w: 78 }
    ],
    chests: [
{ x: 600, y: 245, reward: 'holywater' },
{ x: 1810, y: 235, reward: 'armor' },
{ x: 2400, y: 250, reward: 'sword' },
{ x: 3740, y: 240, reward: 'daggers' },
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
    mockupConfig: {
      cameraX: 340,
      playerX: 205,
      playerY: 318,
      playerArmor: 'iron',
      playerWeapon: 'holywater',
      playerState: 'attack',
      playerAim: 'right',
      bossX: 640,
      bossY: 250,
      bossPhase: 1,
      enemies: [
        { type: 'frenzied_villager', x: 350, y: 318, dir: -1, frame: 0.5 },
        { type: 'plague_hound', x: 445, y: 334, dir: -1, frame: 0.7 },
        { type: 'apothecary_bomber', x: 515, y: 232, dir: -1, frame: 0.3 }
      ],
      projectiles: [
        { weapon: 'holywater', x: 290, y: 270, vx: 1, vy: -0.35, rot: 0.5 },
        { weapon: 'holyfire', x: 390, y: 356, vx: 0, vy: 0, rot: 0 },
        { weapon: 'enemy_cleaver', x: 550, y: 295, vx: -1, vy: 0, rot: 2.0 }
      ],
      chest: { x: 115, y: 334, opened: true }
    },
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
        type: 'frenzied_villager',
        name: 'Infected Pitchfork Villager',
        hp: 2,
        speed: 95,
        width: 30,
        height: 46,
        behavior: 'sprint',
        score: 130
      },
      {
        type: 'plague_hound',
        name: 'Rabid Plague-Hound',
        hp: 2,
        speed: 140,
        width: 38,
        height: 28,
        behavior: 'leap',
        score: 160
      },
      {
        type: 'apothecary_bomber',
        name: 'Mad Apothecary',
        hp: 3,
        speed: 40,
        width: 30,
        height: 48,
        behavior: 'lob_fire',
        score: 210
      },
      {
        type: 'village_woman',
        name: 'Zombified Village Woman',
        hp: 2,
        speed: 88,
        width: 28,
        height: 46,
        behavior: 'lurch',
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
{ x: 1690, w: 75 },
{ x: 2980, w: 72 },
{ x: 4000, w: 78 },
{ x: 4720, w: 75 }
    ],
    chests: [
{ x: 640, y: 235, reward: 'armor' },
{ x: 1250, y: 245, reward: 'sword' },
{ x: 2210, y: 280, reward: 'daggers' },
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
    mockupConfig: {
      cameraX: 400,
      playerX: 220,
      playerY: 226,
      playerArmor: 'golden',
      playerWeapon: 'sword',
      playerState: 'doublejump',
      playerAim: 'down',
      bossX: 642,
      bossY: 224,
      bossPhase: 1,
      enemies: [
        { type: 'moss_clansman', x: 370, y: 318, dir: -1, frame: 0.2 },
        { type: 'briar_stalker', x: 470, y: 232, dir: -1, frame: 0.6 },
        { type: 'bog_wisp', x: 520, y: 155, dir: -1, frame: 0.9 }
      ],
      projectiles: [
        { weapon: 'sword', x: 310, y: 265, vx: 1, vy: 0.45, rot: 1.5 },
        { weapon: 'enemy_wisp', x: 440, y: 175, vx: -1, vy: 0.2, rot: 0 }
      ],
      chest: { x: 145, y: 334, opened: false }
    },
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
        speed: 65,
        width: 32,
        height: 48,
        behavior: 'shield_march',
        score: 170
      },
      {
        type: 'briar_stalker',
        name: 'Briar-Stalker',
        hp: 2,
        speed: 110,
        width: 30,
        height: 44,
        behavior: 'leap',
        score: 190
      },
      {
        type: 'bog_wisp',
        name: 'Bog Will-o’-Wisp',
        hp: 2,
        speed: 85,
        width: 24,
        height: 24,
        behavior: 'homing_wisp',
        score: 150
      },
      {
        type: 'crypt_bat',
        name: 'Blackwood Blood-Bat',
        hp: 2,
        speed: 150,
        width: 30,
        height: 24,
        behavior: 'swoop',
        score: 165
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
{ x: 1400, w: 65 },
{ x: 2390, w: 68 },
{ x: 3150, w: 70 },
{ x: 4240, w: 72 },
{ x: 5330, w: 70 }
    ],
    chests: [
{ x: 680, y: 235, reward: 'armor' },
{ x: 1270, y: 225, reward: 'daggers' },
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
    mockupConfig: {
      cameraX: 460,
      playerX: 215,
      playerY: 318,
      playerArmor: 'golden',
      playerWeapon: 'daggers',
      playerState: 'dodge',
      playerAim: 'up',
      bossX: 635,
      bossY: 238,
      bossPhase: 1,
      enemies: [
        { type: 'drowned_pikeman', x: 375, y: 318, dir: -1, frame: 0.4 },
        { type: 'sea_harpy', x: 455, y: 150, dir: -1, frame: 0.5 },
        { type: 'dragoon_musketeer', x: 525, y: 232, dir: -1, frame: 0.8 }
      ],
      projectiles: [
        { weapon: 'daggers', x: 255, y: 265, vx: 0.25, vy: -1, rot: -1.3 },
        { weapon: 'daggers', x: 295, y: 280, vx: 1, vy: -0.25, rot: -0.25 },
        { weapon: 'enemy_musket', x: 440, y: 245, vx: -1, vy: 0, rot: 0 }
      ],
      chest: { x: 120, y: 334, opened: false }
    },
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
        type: 'drowned_pikeman',
        name: 'Drowned Sea-Pikeman',
        hp: 3,
        speed: 75,
        width: 32,
        height: 48,
        behavior: 'lurch',
        score: 180
      },
      {
        type: 'sea_harpy',
        name: 'Gargoyle Sea-Harpy',
        hp: 2,
        speed: 145,
        width: 36,
        height: 30,
        behavior: 'swoop',
        score: 210
      },
      {
        type: 'dragoon_musketeer',
        name: 'Risen Dragoon Musketeer',
        hp: 3,
        speed: 55,
        width: 32,
        height: 48,
        behavior: 'musket_shot',
        score: 240
      },
      {
        type: 'risen_knight',
        name: 'Zombified Bridge Knight',
        hp: 4,
        speed: 72,
        width: 34,
        height: 50,
        behavior: 'shield_march',
        score: 250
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
{ x: 1440, w: 72 },
{ x: 2450, w: 70 },
{ x: 3280, w: 72 },
{ x: 4410, w: 74 },
{ x: 5540, w: 72 }
    ],
    chests: [
{ x: 680, y: 235, reward: 'daggers' },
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
    mockupConfig: {
      cameraX: 520,
      playerX: 230,
      playerY: 318,
      playerArmor: 'drawers',
      playerWeapon: 'crucifix',
      playerState: 'attack',
      playerAim: 'up',
      bossX: 605,
      bossY: 165,
      bossPhase: 1,
      enemies: [
        { type: 'royal_halberdier', x: 375, y: 318, dir: -1, frame: 0.4 },
        { type: 'plague_cultist', x: 475, y: 232, dir: -1, frame: 0.7 },
        { type: 'roof_gargoyle', x: 500, y: 155, dir: -1, frame: 0.3 }
      ],
      projectiles: [
        { weapon: 'crucifix', x: 235, y: 245, vx: 0, vy: -1, rot: 1.7 },
        { weapon: 'crucifix', x: 315, y: 290, vx: 1, vy: 0, rot: 0.4 },
        { weapon: 'enemy_sonic', x: 530, y: 215, vx: -1, vy: 0.5, rot: 0 }
      ],
      chest: { x: 140, y: 334, opened: false }
    },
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
        type: 'royal_halberdier',
        name: 'Infected Royal Halberdier',
        hp: 4,
        speed: 82,
        width: 34,
        height: 50,
        behavior: 'shield_march',
        score: 220
      },
      {
        type: 'plague_cultist',
        name: 'Plague-Doctor Cultist',
        hp: 3,
        speed: 60,
        width: 30,
        height: 48,
        behavior: 'cult_bolt',
        score: 260
      },
      {
        type: 'roof_gargoyle',
        name: 'Scuttling Roof-Gargoyle',
        hp: 2,
        speed: 150,
        width: 36,
        height: 30,
        behavior: 'swoop',
        score: 230
      },
      {
        type: 'village_woman',
        name: 'Plague-Stricken Townsfolk',
        hp: 3,
        speed: 96,
        width: 28,
        height: 46,
        behavior: 'sprint',
        score: 210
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
{ x: 1480, w: 70 },
{ x: 2520, w: 72 },
{ x: 3410, w: 72 },
{ x: 4580, w: 74 },
{ x: 5760, w: 74 }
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
    mockupConfig: {
      cameraX: 580,
      playerX: 215,
      playerY: 276,
      playerArmor: 'golden',
      playerWeapon: 'sword',
      playerState: 'smite',
      playerAim: 'right',
      bossX: 635,
      bossY: 200,
      bossPhase: 2,
      enemies: [
        { type: 'skeletal_prelate', x: 375, y: 318, dir: -1, frame: 0.5 },
        { type: 'bone_golem', x: 465, y: 298, dir: -1, frame: 0.7 },
        { type: 'wraith_deacon', x: 505, y: 155, dir: -1, frame: 0.2 }
      ],
      projectiles: [
        { weapon: 'sword', x: 315, y: 268, vx: 1, vy: 0, rot: 1.9 },
        { weapon: 'enemy_hellfire', x: 530, y: 270, vx: -1, vy: 0.1, rot: 0 }
      ],
      chest: { x: 120, y: 334, opened: true }
    },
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
        type: 'skeletal_prelate',
        name: 'Skeletal Prelate',
        hp: 3,
        speed: 75,
        width: 32,
        height: 50,
        behavior: 'cult_bolt',
        score: 260
      },
      {
        type: 'bone_golem',
        name: 'Ossuary Bone-Golem',
        hp: 5,
        speed: 50,
        width: 44,
        height: 62,
        behavior: 'golem_smash',
        score: 340
      },
      {
        type: 'wraith_deacon',
        name: 'Wraith Deacon',
        hp: 2,
        speed: 125,
        width: 30,
        height: 36,
        behavior: 'homing_wisp',
        score: 250
      },
      {
        type: 'risen_knight',
        name: 'Cathedral Crypt Knight',
        hp: 5,
        speed: 78,
        width: 34,
        height: 50,
        behavior: 'shield_march',
        score: 300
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
{ x: 2470, w: 78 },
{ x: 3500, w: 76 },
{ x: 4720, w: 78 },
{ x: 5970, w: 78 }
    ],
    chests: [
{ x: 670, y: 240, reward: 'armor' },
{ x: 1310, y: 230, reward: 'daggers' },
{ x: 2320, y: 275, reward: 'armor' },
{ x: 4500, y: 230, reward: 'holywater' },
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
  stageLength: 800,
  checkpointX: 90,
  bossArenaX: 740,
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
      speed: 26,
      width: 30,
      height: 46,
      behavior: 'lurch',
      score: 100
    }
  ],
  boss: {
    name: 'Forest Gate',
    title: 'Road to St. Cuthbert\'s Kirk',
    maxHp: 1,
    width: 60,
    height: 90
  },
  platforms: [
    { x: 430, y: 300, w: 135, h: 16 },
    { x: 560, y: 235, w: 145, h: 16 }
  ],
  pits: [],
  chests: [
    { x: 632, y: 235, reward: 'holywater' }
  ],
  trainingSteps: [
    {
      id: 'move',
      kind: 'action',
      speaker: 'TRAINING',
      text: 'Hold [A / D] or [← / →] to walk forward.',
      storySpeaker: 'FATHER JOHNATHAN',
      storyText: 'Malachi raised me in Durham—then sent me north alone.'
    },
    {
      id: 'jump',
      kind: 'action',
      speaker: 'TRAINING',
      text: 'Press [SPACE] (or ✕) to Jump.',
      storySpeaker: 'FATHER JOHNATHAN',
      storyText: 'St. Cuthbert\'s Kirk fell silent three nights ago.'
    },
    {
      id: 'doublejump',
      kind: 'action',
      speaker: 'TRAINING',
      text: 'Tap [SPACE] twice midair to Double Jump!',
      storySpeaker: 'FATHER JOHNATHAN',
      storyText: 'No cliff or ruin will bar my pilgrimage.'
    },
    {
      id: 'attack',
      kind: 'action',
      speaker: 'TRAINING',
      text: 'Press [J / Z] (or □) to strike with your Fists!',
      storySpeaker: 'FATHER JOHNATHAN',
      storyText: 'Even the woodland dead stir in this cursed mist.'
    },
    {
      id: 'aim_up',
      kind: 'action',
      speaker: 'TRAINING',
      text: 'Hold [W / ↑] + Attack to fire straight up!',
      storySpeaker: 'FATHER JOHNATHAN',
      storyText: 'Crows and harpies strike from above—watch the skies.'
    },
    {
      id: 'chest',
      kind: 'action',
      speaker: 'TRAINING',
      text: 'Leap onto the ridge and open the Relic Chest!',
      storySpeaker: 'FATHER JOHNATHAN',
      storyText: 'Beware wild chests—some hide cursed traps.'
    },
    {
      id: 'weapon',
      kind: 'action',
      speaker: 'TRAINING',
      text: 'Press [Q] (or R1) to switch Relic Weapons!',
      storySpeaker: 'FATHER JOHNATHAN',
      storyText: 'A consecrated relic is a priest\'s true shield.'
    },
    {
      id: 'kneel',
      kind: 'action',
      speaker: 'TRAINING',
      text: 'Hold [S / ↓] to Kneel (or +[SPACE] to drop).',
      storySpeaker: 'FATHER JOHNATHAN',
      storyText: 'Keep low when bone and fire cross the path.'
    },
    {
      id: 'dodge',
      kind: 'action',
      speaker: 'TRAINING',
      text: 'Tap [SHIFT / X] (or ○ / L1) to Dodge Roll!',
      storySpeaker: 'FATHER JOHNATHAN',
      storyText: 'Swift footwork outpaces the fastest hound.'
    },
    {
      id: 'smite',
      kind: 'action',
      speaker: 'TRAINING',
      text: 'Press [E] (or △) to unleash Rosary Smite!',
      storySpeaker: 'FATHER JOHNATHAN',
      storyText: 'Beyond the North Gate lies the Kirk. God guide my hand!'
    }
  ]
};
