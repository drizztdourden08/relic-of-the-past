/* @layer bridge-wasm @kind logic */
import type { LightScene, SceneLamp } from '../height-scene';
import { MOST_LAMPS } from './joined-land.constants';

const nearestLamps = (all: readonly SceneLamp[], { width, height }: Pick<LightScene, 'width' | 'height'>): SceneLamp[] => {
  const farOf = ({ x, y }: SceneLamp): number => Math.hypot(x - width / 2, y - height / 2);
  const near = all.filter(({ x, y, radius }) => x > -radius && y > -radius && x < width + radius && y < height + radius);
  return near.length <= MOST_LAMPS ? near : near.sort((one, other) => farOf(one) - farOf(other)).slice(0, MOST_LAMPS);
};

export { nearestLamps };
