/* @layer bridge-wasm @kind constants */
import type { PathBird } from './path-view.type';

const SAVE_BYTES = 0x500;
const ROOM_TILE_BYTES = 0x2000;
const COVER_HEAD = 4;
const PATH_FIELD_EXPORTS = { field: 'WasmPathWalkField', grid: 'WasmPathWalkGrid' } as const;

const FORM_LINK = 2;

const ROOM_CHESTS: readonly number[] = [0, 1, 2, 3, 4, 5];
const TAG_BITS = 8;
const TAG_MASK = 0xff;

const LANDING_BITS: readonly number[] = Array.from({ length: 16 }, (_place, bit) => bit);
const NINTH_LANDING = 16;
const NO_BIRD: PathBird = { fromLight: [], fromDark: [], hearsRabbit: false };

export { COVER_HEAD, FORM_LINK, LANDING_BITS, NINTH_LANDING, NO_BIRD, PATH_FIELD_EXPORTS, ROOM_CHESTS, ROOM_TILE_BYTES, SAVE_BYTES, TAG_BITS, TAG_MASK };
