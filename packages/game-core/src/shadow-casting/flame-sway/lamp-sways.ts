/* @layer bridge-wasm @kind logic */
import { coalsNow } from '../../real-fire/coals';
import type { SceneLamp } from '../height-scene';
import { CALM, COAL_LIGHT, WINDOW_SHARE } from './flame-sway.constants';
import type { FlameNow, Sway } from './flame-sway.type';
import { phaseOf } from './phase-of';
import { swayOf } from './sway-of';

const nameOf = ({ x: ownX, y: ownY, at: [x, y] = [ownX, ownY], hours }: SceneLamp): string => (hours ? String(hours.seed) : `${x.toFixed(0)},${y.toFixed(0)}`);

const coalSway = (coals: string, flame: FlameNow): Sway => {
  const { glow, lift } = coalsNow(flame, phaseOf(coals));
  return { ...CALM, strength: COAL_LIGHT.least + COAL_LIGHT.breath * glow + lift };
};

const lampSways = (lamps: readonly SceneLamp[], flame: FlameNow): Sway[] => lamps.map((lamp) => {
  if (lamp.coals) return coalSway(lamp.coals, flame);
  return lamp.isFire ? swayOf(phaseOf(nameOf(lamp)), { time: flame.time, amount: lamp.isWindow ? flame.amount * WINDOW_SHARE : flame.amount }) : CALM;
});

export { lampSways };
