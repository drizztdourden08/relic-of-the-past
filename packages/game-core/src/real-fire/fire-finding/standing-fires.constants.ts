/* @layer bridge-wasm @kind constants */
import { CAMP } from '../real-fire.constants';
import type { FireSpot, FireTone } from '../real-fire.type';

const FLAME_HOT: FireTone = [0.84, 0.68, 0.2];
const FLAME_WARM: FireTone = [0.68, 0.48, 0.32];
const TONES = { hot: FLAME_HOT, warm: FLAME_WARM };
const CAMP_AREA = 0x80;
const CAMP_FIRES: readonly FireSpot[] = [{
  id: '408,71', beat: '408,71', x: 408, y: 76, way: 'up', shape: CAMP, box: [376, 26, 440, 94], bed: [400, 65, 416, 79], slot: null, foot: 75, hot: FLAME_HOT, warm: FLAME_WARM,
}];
const CANDLES: ReadonlyMap<number, readonly (readonly [x: number, y: number])[]> = new Map([[0x122, [[108, 369], [148, 369]]]]);

export { CAMP_AREA, CAMP_FIRES, CANDLES, TONES };
