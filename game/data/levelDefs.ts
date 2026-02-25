/**
 * Level definitions — base layout from "OG Saves the Day" HTML build.
 * Platforms stored as (left, top, width, height). First platform is ground; rest are floating.
 */

export type EnemyType = "hoarder" | "buzzer" | "taxman" | "crateslinger";

export interface EnemySpawn {
  type: EnemyType;
  x: number;
  y: number;
  params?: Record<string, unknown>;
}

export interface LevelDef {
  id: string;
  title: string;
  theme: string;
  /** Level width (world/camera bounds). */
  length: number;
  toyGoal: number;
  toySpawnCount: number;
  toyPositions: { x: number; y: number }[];
  enemies: EnemySpawn[];
  dropOff: { x: number; y: number; width: number; height: number };
  playerStart: { x: number; y: number };
  platforms: { x: number; y: number; width: number; height: number }[];
  hazards?: unknown[];
  narrative?: { billboard?: string; captainGreed?: string };
  boss?: boolean;
}

const GROUND_Y = 380;
const GROUND_H = 70;
const PLAYER_Y = 300;

/** Single row of toys, evenly spaced over [startX, endX]. */
function toyRow(startX: number, endX: number, y: number, count: number): { x: number; y: number }[] {
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i < count; i++) {
    const t = count <= 1 ? 0.5 : i / (count - 1);
    out.push({ x: startX + (endX - startX) * t, y });
  }
  return out;
}

/** Generate toy positions spread over the playable area (like HTML: 200 to length-300). */
function generateToyPositions(count: number, length: number, isBoss: boolean): { x: number; y: number }[] {
  const endX = isBoss ? length - 500 : length - 300;
  return toyRow(200, endX, PLAYER_Y - 40, count);
}

// --- Level 1: Neighborhood Starter (HTML base) ---
// platforms: (centerX, topY, w, h) -> (left, top, width, height)
const level1Platforms = [
  { x: 0, y: GROUND_Y, width: 2000, height: GROUND_H },
  { x: 200, y: 300, width: 200, height: 20 },
  { x: 525, y: 250, width: 150, height: 20 },
  { x: 850, y: 200, width: 100, height: 20 },
  { x: 1100, y: 280, width: 200, height: 20 },
];

// --- Level 2: School Supply Sprint ---
const level2Platforms = [
  { x: 0, y: GROUND_Y, width: 2500, height: GROUND_H },
  { x: 50, y: 280, width: 400, height: 40 },
  { x: 525, y: 220, width: 250, height: 20 },
  { x: 875, y: 260, width: 350, height: 20 },
  { x: 1325, y: 180, width: 250, height: 20 },
  { x: 1700, y: 240, width: 300, height: 20 },
];

// --- Level 3: Shelter & Streets ---
const level3Platforms = [
  { x: 0, y: GROUND_Y, width: 3000, height: GROUND_H },
  { x: 250, y: 280, width: 200, height: 20 },
  { x: 565, y: 210, width: 180, height: 20 },
  { x: 825, y: 260, width: 250, height: 20 },
  { x: 1150, y: 180, width: 300, height: 20 },
  { x: 1550, y: 240, width: 200, height: 20 },
  { x: 1840, y: 140, width: 220, height: 20 },
  { x: 2110, y: 220, width: 280, height: 20 },
  { x: 2550, y: 280, width: 200, height: 20 },
];

// --- Level 4: Warehouse of Hoarding ---
const level4Platforms = [
  { x: 0, y: GROUND_Y, width: 3500, height: GROUND_H },
  { x: 175, y: 280, width: 250, height: 20 },
  { x: 550, y: 210, width: 200, height: 20 },
  { x: 800, y: 140, width: 300, height: 20 },
  { x: 1150, y: 240, width: 400, height: 20 },
  { x: 1725, y: 180, width: 150, height: 20 },
  { x: 1950, y: 260, width: 300, height: 20 },
  { x: 2350, y: 120, width: 200, height: 20 },
  { x: 2610, y: 210, width: 180, height: 20 },
  { x: 2825, y: 150, width: 250, height: 20 },
  { x: 3100, y: 240, width: 200, height: 20 },
];

// --- Level 5: Greed Tower (boss) ---
const level5Platforms = [
  { x: 0, y: GROUND_Y, width: 3400, height: GROUND_H },
  { x: 110, y: 270, width: 180, height: 20 },
  { x: 360, y: 210, width: 180, height: 20 },
  { x: 620, y: 140, width: 160, height: 20 },
  { x: 860, y: 220, width: 180, height: 20 },
  { x: 1130, y: 280, width: 240, height: 20 },
  { x: 1460, y: 200, width: 180, height: 20 },
  { x: 1760, y: 120, width: 180, height: 20 },
  { x: 2100, y: 200, width: 100, height: 20 },
  { x: 2430, y: 180, width: 140, height: 20 },
  { x: 2930, y: 180, width: 140, height: 20 },
  { x: 2400, y: 300, width: 800, height: 40 }, // boss arena
];

export const LEVEL_DEFS: LevelDef[] = [
  {
    id: "level1",
    title: "Neighborhood Starter",
    theme: "neighborhood",
    length: 2000,
    toyGoal: 5,
    toySpawnCount: 10,
    toyPositions: generateToyPositions(10, 2000, false),
    playerStart: { x: 100, y: PLAYER_Y },
    platforms: level1Platforms,
    enemies: [
      { type: "hoarder", x: 400, y: 200 },
      { type: "hoarder", x: 800, y: 200 },
      { type: "buzzer", x: 1000, y: 100 },
      { type: "taxman", x: 1300, y: 320 },
    ],
    dropOff: { x: 1900, y: 280, width: 100, height: 100 },
    narrative: {
      billboard: "Captain Greed says: 'Giving is for losers.'",
      captainGreed: "We don't hoard. We help.",
    },
  },
  {
    id: "level2",
    title: "School Supply Sprint",
    theme: "school",
    length: 2500,
    toyGoal: 10,
    toySpawnCount: 15,
    toyPositions: generateToyPositions(15, 2500, false),
    playerStart: { x: 100, y: PLAYER_Y },
    platforms: level2Platforms,
    enemies: [
      { type: "taxman", x: 500, y: 320 },
      { type: "crateslinger", x: 750, y: 170 },
      { type: "buzzer", x: 1200, y: 150 },
      { type: "taxman", x: 1850, y: 320 },
    ],
    dropOff: { x: 2400, y: 280, width: 100, height: 100 },
  },
  {
    id: "level3",
    title: "Shelter & Streets",
    theme: "shelter",
    length: 3000,
    toyGoal: 15,
    toySpawnCount: 20,
    toyPositions: generateToyPositions(20, 3000, false),
    playerStart: { x: 100, y: PLAYER_Y },
    platforms: level3Platforms,
    enemies: [
      { type: "buzzer", x: 650, y: 100 },
      { type: "crateslinger", x: 1300, y: 130 },
      { type: "hoarder", x: 1650, y: 180 },
      { type: "buzzer", x: 2000, y: 60 },
      { type: "taxman", x: 2300, y: 320 },
      { type: "crateslinger", x: 2750, y: 220 },
    ],
    dropOff: { x: 2900, y: 280, width: 100, height: 100 },
  },
  {
    id: "level4",
    title: "Warehouse of Hoarding",
    theme: "warehouse",
    length: 3500,
    toyGoal: 20,
    toySpawnCount: 25,
    toyPositions: generateToyPositions(25, 3500, false),
    playerStart: { x: 100, y: PLAYER_Y },
    platforms: level4Platforms,
    enemies: [
      { type: "crateslinger", x: 300, y: 230 },
      { type: "hoarder", x: 650, y: 160 },
      { type: "buzzer", x: 950, y: 60 },
      { type: "taxman", x: 1100, y: 320 },
      { type: "crateslinger", x: 1350, y: 190 },
      { type: "buzzer", x: 1800, y: 100 },
      { type: "hoarder", x: 2100, y: 210 },
      { type: "taxman", x: 2400, y: 320 },
      { type: "crateslinger", x: 2450, y: 70 },
      { type: "buzzer", x: 2950, y: 70 },
      { type: "hoarder", x: 3200, y: 190 },
    ],
    dropOff: { x: 3400, y: 280, width: 100, height: 100 },
  },
  {
    id: "level5",
    title: "Greed Tower",
    theme: "tower",
    length: 3400,
    toyGoal: 25,
    toySpawnCount: 30,
    toyPositions: generateToyPositions(30, 3400, true),
    playerStart: { x: 100, y: PLAYER_Y },
    platforms: level5Platforms,
    enemies: [
      { type: "taxman", x: 450, y: 320 },
      { type: "buzzer", x: 700, y: 80 },
      { type: "crateslinger", x: 1250, y: 230 },
      { type: "taxman", x: 1700, y: 320 },
      { type: "buzzer", x: 1950, y: 100 },
    ],
    dropOff: { x: 3300, y: 280, width: 100, height: 100 },
    boss: true,
  },
];
