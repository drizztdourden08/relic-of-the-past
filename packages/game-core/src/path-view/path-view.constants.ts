/* @layer bridge-wasm @kind constants */
import type { PathBird } from './path-view.type';

const SAVE_BYTES = 0x500;
const COVER_HEAD = 4;
const PATH_FIELD_EXPORTS = { field: 'WasmPathWalkField', grid: 'WasmPathWalkGrid' } as const;

const FORM_LINK = 2;

const LANDING_BITS: readonly number[] = Array.from({ length: 16 }, (_place, bit) => bit);
const NO_BIRD: PathBird = { fromLight: [], fromDark: [], hearsRabbit: false };

export { COVER_HEAD, FORM_LINK, LANDING_BITS, NO_BIRD, PATH_FIELD_EXPORTS, SAVE_BYTES };
