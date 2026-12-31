/* @layer bridge-wasm @kind constants */
import type { BakeRule } from './ground-bake.type';

const GROWTH_READS = ['kind', 'field', 'land'] as const;
const SURFACE_READS = [...GROWTH_READS, 'close'] as const;
const BAKE_RULES: readonly BakeRule[] = [
  { pass: 'sort', to: 'kind', reads: [] },
  { pass: 'field', to: 'field', reads: ['kind'] },
  { pass: 'land', to: 'land', reads: ['kind', 'field'] },
  { pass: 'close', to: 'close', reads: ['kind'] },
  { pass: 'flat', to: 'baked', reads: GROWTH_READS, part: 'hasGrass' },
  { pass: 'tuft', to: 'baked', reads: GROWTH_READS, part: 'hasGrass' },
  { pass: 'sand', to: 'baked', reads: SURFACE_READS, part: 'hasStone' },
  { pass: 'stone', to: 'baked', reads: SURFACE_READS, part: 'hasStone' },
  { pass: 'high', to: 'baked', reads: GROWTH_READS, part: 'hasGrass' },
  { pass: 'foot', to: 'baked', reads: GROWTH_READS, part: 'hasGrass' },
  { pass: 'shore', to: 'baked', reads: SURFACE_READS, part: 'hasGrass' },
  { pass: 'flat', to: 'under', reads: GROWTH_READS, part: 'hasGrass' },
  { pass: 'sand', to: 'under', reads: SURFACE_READS, part: 'hasStone' },
  { pass: 'stone', to: 'under', reads: SURFACE_READS, part: 'hasStone' },
  { pass: 'foot', to: 'under', reads: GROWTH_READS, part: 'hasGrass', isAside: true },
  { pass: 'shore', to: 'under', reads: SURFACE_READS, part: 'hasGrass' },
];
const ROOM_RULES: readonly BakeRule[] = [
  { pass: 'sort', to: 'kind', reads: [] },
  { pass: 'field', to: 'field', reads: ['kind'] },
  { pass: 'land', to: 'land', reads: ['kind', 'field'] },
  { pass: 'close', to: 'close', reads: ['kind'], part: 'hasStone' },
  { pass: 'flat', to: 'baked', reads: GROWTH_READS, part: 'hasGrass' },
  { pass: 'sand', to: 'baked', reads: SURFACE_READS, part: 'hasStone' },
  { pass: 'floor', to: 'baked', reads: SURFACE_READS, part: 'hasStone' },
];
const BAND_ROWS = 256;
const BANDS_PER_PICTURE = 2;
const KEPT_BAKES = 4;
const REACH_PX = 24;
const TONES_ACROSS = 256;
const TONE_ROWS = 4;

export { BAKE_RULES, BAND_ROWS, BANDS_PER_PICTURE, KEPT_BAKES, REACH_PX, ROOM_RULES, TONE_ROWS, TONES_ACROSS };
