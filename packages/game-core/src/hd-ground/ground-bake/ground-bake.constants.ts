/* @layer bridge-wasm @kind constants */
import type { BakeRule } from './ground-bake.type';

const GROWTH_READS = ['kind', 'field', 'land'] as const;
const BAKE_RULES: readonly BakeRule[] = [
  { pass: 'sort', to: 'kind', reads: [] },
  { pass: 'field', to: 'field', reads: ['kind'] },
  { pass: 'land', to: 'land', reads: ['kind', 'field'] },
  { pass: 'flat', to: 'baked', reads: GROWTH_READS },
  { pass: 'tuft', to: 'baked', reads: GROWTH_READS },
  { pass: 'high', to: 'baked', reads: GROWTH_READS },
  { pass: 'foot', to: 'baked', reads: GROWTH_READS },
  { pass: 'flat', to: 'under', reads: GROWTH_READS },
  { pass: 'foot', to: 'under', reads: GROWTH_READS, isAside: true },
];
const BAND_ROWS = 256;
const BANDS_PER_PICTURE = 2;
const KEPT_BAKES = 4;
const REACH_PX = 24;
const TONES_ACROSS = 256;
const TONE_ROWS = 1;

export { BAKE_RULES, BAND_ROWS, BANDS_PER_PICTURE, KEPT_BAKES, REACH_PX, TONE_ROWS, TONES_ACROSS };
