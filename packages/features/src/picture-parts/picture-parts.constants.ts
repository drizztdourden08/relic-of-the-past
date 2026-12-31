/* @layer shared-features @kind constants */
const PART_GROUPS = {
  sunShadows: 'light',
  figureShadows: 'light',
  feetLine: 'light',
  litWindows: 'light',
  litDoorways: 'light',
  roomLight: 'light',
  roomWindows: 'light',
  roomCorners: 'light',
  addedLamps: 'light',
  carriedLamps: 'light',
  magicLight: 'light',
  swordGlow: 'light',
  realFire: 'light',
  darkWorldColors: 'light',
  airLight: 'light',
  groundGrass: 'ground',
  groundMoves: 'ground',
  groundShades: 'ground',
  groundStone: 'ground',
  groundFloors: 'ground',
  groundWalls: 'ground',
  groundSpikes: 'ground',
  waterOpen: 'water',
  waterFalls: 'water',
  waterPools: 'water',
  waterWake: 'water',
  waterSplashes: 'water',
  rain: 'weather',
  fog: 'weather',
  treetops: 'weather',
  cloudShadows: 'weather',
  wetGround: 'weather',
  lightning: 'weather',
  groveRays: 'weather',
  wind: 'seasons',
  leaves: 'seasons',
  winter: 'seasons',
  darkWinter: 'seasons',
} as const;

const GROUP_MASTERS = { light: 'postProcessingShadows', ground: 'hdGround', water: 'hdWater', weather: 'hdWeather', seasons: 'seasons' } as const;

const PICTURE_PARTS_KEY = 'pictureParts';
const PICTURE_PRESET_KEY = 'picturePreset';

export { GROUP_MASTERS, PART_GROUPS, PICTURE_PARTS_KEY, PICTURE_PRESET_KEY };
