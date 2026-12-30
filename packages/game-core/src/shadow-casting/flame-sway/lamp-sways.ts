/* @layer bridge-wasm @kind logic */
import type { SceneLamp } from '../height-scene';
import { CALM, WINDOW_SHARE } from './flame-sway.constants';
import type { FlameNow, Sway } from './flame-sway.type';
import { phaseOf } from './phase-of';
import { swayOf } from './sway-of';

const nameOf = ({ x, y, hours }: SceneLamp): string => (hours ? String(hours.seed) : `${x.toFixed(0)},${y.toFixed(0)}`);

const lampSways = (lamps: readonly SceneLamp[], { amount, time }: FlameNow): Sway[] => lamps.map((lamp) =>
  (lamp.isFire ? swayOf(phaseOf(nameOf(lamp)), { time, amount: lamp.isWindow ? amount * WINDOW_SHARE : amount }) : CALM));

export { lampSways };
