/* @layer bridge-wasm @kind constants */
import { CAMP } from '../real-fire.constants';
import type { FireSpot, FireTone } from '../real-fire.type';

const FLAME_HOT: FireTone = [0.84, 0.68, 0.2];
const FLAME_WARM: FireTone = [0.68, 0.48, 0.32];
const TONES = { hot: FLAME_HOT, warm: FLAME_WARM };
const CAMP_AREA = 0x80;
const CAMP_FIRES: readonly FireSpot[] = [{
  id: '408,71', beat: '408,71', x: 408, y: 76, way: 'up', shape: CAMP, boxes: [[366, 10, 450, 80]], bed: [400, 65, 416, 79], foot: 75, hot: FLAME_HOT, warm: FLAME_WARM,
}];
const COAL_FIRES = [[-2.5, -4], [2.5, 3], [-1, 12]] as const;
const CANDLES: ReadonlyMap<number, readonly (readonly [x: number, y: number])[]> = new Map([[0x122, [[108, 369], [148, 369]]]]);

export { CAMP_AREA, CAMP_FIRES, CANDLES, COAL_FIRES, FLAME_HOT, FLAME_WARM, TONES };
