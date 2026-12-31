/* @layer bridge-wasm @kind constants */
import type { FireTone } from '../real-fire.type';

const FLAME_HOT: FireTone = [0.84, 0.68, 0.2];
const FLAME_WARM: FireTone = [0.68, 0.48, 0.32];
const CAMP_AREA = 0x80;
const CAMP_PLACE = [408, 71] as const;
const COAL_ROWS = [-5, 4, 13] as const;
const CANDLES: ReadonlyMap<number, readonly (readonly [x: number, y: number])[]> = new Map([[0x122, [[108, 369], [148, 369]]]]);

export { CAMP_AREA, CAMP_PLACE, CANDLES, COAL_ROWS, FLAME_HOT, FLAME_WARM };
