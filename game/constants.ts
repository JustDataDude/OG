/**
 * Central asset keys and paths for OG: Community Run.
 * Swap art by replacing files in public/game/ and updating paths here.
 */

const BASE = "/game";

export const SCENE_KEYS = {
  BOOT: "Boot",
  MENU: "Menu",
  LEVEL: "Level",
  UI: "UI",
} as const;

export const ATLAS_KEYS = {} as const;

export const IMAGE_KEYS = {
  OG: "og",
  HOARDER: "hoarder",
  BUZZER: "buzzer",
  TAXMAN: "taxman",
  CRATESLINGER: "crateslinger",
  CAPTAIN_GREED: "captain_greed",
  TOY: "toy",
  PLATFORM: "platform",
  HEART: "heart",
  HEART_EMPTY: "heart_empty",
  TOY_ICON: "toy_icon",
} as const;

export const AUDIO_KEYS = {
  MUSIC_LEVEL1: "music_level1",
  MUSIC_LEVEL2: "music_level2",
  MUSIC_LEVEL3: "music_level3",
  MUSIC_LEVEL4: "music_level4",
  MUSIC_BOSS: "music_boss",
  SFX_JUMP: "sfx_jump",
  SFX_PICKUP: "sfx_pickup",
  SFX_HIT: "sfx_hit",
  SFX_DONATE: "sfx_donate",
  SFX_BOSS_SLAM: "sfx_boss_slam",
  SFX_BOSS_VACUUM: "sfx_boss_vacuum",
  SFX_TOSS: "sfx_toss",
} as const;

export const ASSET_PATHS = {
  [IMAGE_KEYS.OG]: `${BASE}/sprites/og.png`,
  [IMAGE_KEYS.HOARDER]: `${BASE}/sprites/hoarder.png`,
  [IMAGE_KEYS.BUZZER]: `${BASE}/sprites/buzzer.png`,
  [IMAGE_KEYS.TAXMAN]: `${BASE}/sprites/taxman.png`,
  [IMAGE_KEYS.CRATESLINGER]: `${BASE}/sprites/crateslinger.png`,
  [IMAGE_KEYS.CAPTAIN_GREED]: `${BASE}/sprites/captain_greed.png`,
  [IMAGE_KEYS.TOY]: `${BASE}/sprites/toy.png`,
  [IMAGE_KEYS.PLATFORM]: `${BASE}/sprites/platform.png`,
  [IMAGE_KEYS.HEART]: `${BASE}/sprites/heart.png`,
  [IMAGE_KEYS.HEART_EMPTY]: `${BASE}/sprites/heart_empty.png`,
  [IMAGE_KEYS.TOY_ICON]: `${BASE}/sprites/toy_icon.png`,
  [AUDIO_KEYS.MUSIC_LEVEL1]: `${BASE}/audio/music_level1.ogg`,
  [AUDIO_KEYS.MUSIC_LEVEL2]: `${BASE}/audio/music_level2.ogg`,
  [AUDIO_KEYS.MUSIC_LEVEL3]: `${BASE}/audio/music_level3.ogg`,
  [AUDIO_KEYS.MUSIC_LEVEL4]: `${BASE}/audio/music_level4.ogg`,
  [AUDIO_KEYS.MUSIC_BOSS]: `${BASE}/audio/music_boss.ogg`,
  [AUDIO_KEYS.SFX_JUMP]: `${BASE}/audio/sfx_jump.ogg`,
  [AUDIO_KEYS.SFX_PICKUP]: `${BASE}/audio/sfx_pickup.ogg`,
  [AUDIO_KEYS.SFX_HIT]: `${BASE}/audio/sfx_hit.ogg`,
  [AUDIO_KEYS.SFX_DONATE]: `${BASE}/audio/sfx_donate.ogg`,
  [AUDIO_KEYS.SFX_BOSS_SLAM]: `${BASE}/audio/sfx_boss_slam.ogg`,
  [AUDIO_KEYS.SFX_BOSS_VACUUM]: `${BASE}/audio/sfx_boss_vacuum.ogg`,
  [AUDIO_KEYS.SFX_TOSS]: `${BASE}/audio/sfx_toss.ogg`,
} as const;

export const REGISTRY_KEYS = {
  HEALTH: "health",
  TOYS: "toys",
  WHOLESOME: "wholesome",
  LEVEL_INDEX: "levelIndex",
  TOY_TOSS_UNLOCKED: "toyTossUnlocked",
  MUTE: "mute",
  INPUT_PAUSED: "inputPaused",
} as const;

export const GAME = {
  WIDTH: 800,
  HEIGHT: 450,
  // Physics (match HTML "OG Saves the Day")
  GRAVITY: 1000,
  ACCEL: 1000,
  TURN_ACCEL: 2000,
  DRAG: 1200,
  MAX_SPEED: 210,
  MAX_FALL_SPEED: 600,
  AIR_CONTROL: 0.8,
  FALL_MULTIPLIER: 2.2,
  LOW_JUMP_MULTIPLIER: 4.0,
  JUMP_FORCE: -360,
  DOUBLE_JUMP_FORCE: -320,
  COYOTE_TIME_MS: 120,
  JUMP_BUFFER_MS: 150,
  INVULN_DURATION_MS: 2000,
  WHOLESOME_PER_TOY: 3,
  AURA_DURATION_MS: 2500,
  BOSS_HP: 18,
} as const;
