/* @layer bridge-wasm @kind constants */
import type { BakeRule } from './ground-bake.type';

const GROWTH_READS = ['kind', 'field', 'land'] as const;
const SURFACE_READS = [...GROWTH_READS, 'close'] as const;
const WALL_STAGES: readonly BakeRule[] = [
  { pass: 'calm', to: 'rock', reads: [], part: 'hasWalls', writes: 'r' },
  { pass: 'bend', to: 'bent', reads: ['rock'], part: 'hasWalls', writes: 'rg' },
  { pass: 'settle', to: 'rock', reads: ['bent'], part: 'hasWalls', writes: 'ba' },
  { pass: 'tone', to: 'bent', reads: ['rock'], part: 'hasWalls', writes: 'b' },
  { pass: 'joinFirst', to: 'rock', reads: ['bent'], part: 'hasWalls', writes: 'g' },
  { pass: 'joinLast', to: 'bent', reads: ['rock'], part: 'hasWalls', writes: 'a' },
];
const BAKE_RULES: readonly BakeRule[] = [
  { pass: 'sort', to: 'kind', reads: [] },
  { pass: 'field', to: 'field', reads: ['kind'] },
  { pass: 'land', to: 'land', reads: ['kind', 'field'] },
  { pass: 'close', to: 'close', reads: ['kind'] },
  ...WALL_STAGES,
  { pass: 'flat', to: 'baked', reads: GROWTH_READS, part: 'hasGrass' },
  { pass: 'cliff', to: 'baked', reads: ['rock', 'bent'], part: 'hasWalls' },
  { pass: 'tuft', to: 'baked', reads: GROWTH_READS, part: 'hasGrass' },
  { pass: 'sand', to: 'baked', reads: SURFACE_READS, part: 'hasStone' },
  { pass: 'stone', to: 'baked', reads: SURFACE_READS, part: 'hasStone' },
  { pass: 'high', to: 'baked', reads: GROWTH_READS, part: 'hasGrass' },
  { pass: 'foot', to: 'baked', reads: GROWTH_READS, part: 'hasGrass' },
  { pass: 'shore', to: 'baked', reads: SURFACE_READS, part: 'hasGrass' },
  { pass: 'flat', to: 'under', reads: GROWTH_READS, part: 'hasGrass' },
  { pass: 'cliff', to: 'under', reads: ['rock', 'bent'], part: 'hasWalls' },
  { pass: 'sand', to: 'under', reads: SURFACE_READS, part: 'hasStone' },
  { pass: 'stone', to: 'under', reads: SURFACE_READS, part: 'hasStone' },
  { pass: 'foot', to: 'under', reads: GROWTH_READS, part: 'hasGrass', isAside: true, writes: 'b' },
  { pass: 'shore', to: 'under', reads: SURFACE_READS, part: 'hasGrass' },
];
const ROOM_RULES: readonly BakeRule[] = [
  { pass: 'sort', to: 'kind', reads: [] },
  { pass: 'field', to: 'field', reads: ['kind'] },
  { pass: 'land', to: 'land', reads: ['kind', 'field'] },
  { pass: 'close', to: 'close', reads: ['kind'], part: 'hasFloors' },
  { pass: 'flat', to: 'baked', reads: GROWTH_READS, part: 'hasFloors' },
  { pass: 'sand', to: 'baked', reads: SURFACE_READS, part: 'hasFloors' },
  { pass: 'floor', to: 'baked', reads: SURFACE_READS, part: 'hasFloors' },
  ...WALL_STAGES,
  { pass: 'roomWall', to: 'baked', reads: ['bent'], part: 'hasWalls' },
];
const BAND_ROWS = 256;
const BANDS_PER_PICTURE = 2;
const UNSEEN_ROUNDS = 3;
const KEPT_BAKES = 4;
const REACH_PX = 24;
const TONES_ACROSS = 256;
const TONE_ROWS = 4;
const CHANNELS = ['r', 'g', 'b', 'a'] as const;

export { BAKE_RULES, BAND_ROWS, BANDS_PER_PICTURE, CHANNELS, KEPT_BAKES, REACH_PX, ROOM_RULES, TONE_ROWS, TONES_ACROSS, UNSEEN_ROUNDS };
