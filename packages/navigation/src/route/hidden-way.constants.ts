/* @layer bridge-wasm @kind constants */
import type { HiddenWay } from './leg-marks.type';
import { BOMBED_FLOOR, HANDS, NEED_PREFIX } from './route.constants';

const COVERS: readonly string[] = [HANDS, 'rock', 'dark-rock'];
const COVERED_WAYS: readonly string[] = ['hole', 'warp'];
const PUSHED_GRAVE = 'grave';

const DOOR_OPENERS: Readonly<Record<string, HiddenWay>> = { bombable: 'bomb', breakable: 'break' };

const eventWays = (way: HiddenWay, ...events: number[]): [string, HiddenWay][] => events.map((event) => [`${NEED_PREFIX.event}check-${event}`, way]);

const NEED_OPENERS: Readonly<Record<string, HiddenWay>> = {
  [BOMBED_FLOOR]: 'bomb',
  [PUSHED_GRAVE]: 'push',
  ...Object.fromEntries([
    ...COVERS.map((cover): [string, HiddenWay] => [cover, 'lift']),
    ...eventWays('bomb', 618, 619, 620, 621, 622, 623, 624),
    ...eventWays('run', 325, 610, 611, 612, 625),
    ...eventWays('lift', 613, 614, 615, 616, 617),
    ...eventWays('hammer', 327, 334),
    ...eventWays('burn', 343),
  ]),
};

export { COVERED_WAYS, COVERS, DOOR_OPENERS, NEED_OPENERS, PUSHED_GRAVE };
