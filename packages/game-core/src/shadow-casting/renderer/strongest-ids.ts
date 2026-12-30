/* @layer bridge-wasm @kind logic */
import { STAY_BONUS } from './renderer.constants';
import type { ReachedLight } from './frame-light.type';

const strongestIds = (reached: readonly ReachedLight[], limit: number, isKept: (id: string) => boolean): Set<string> => {
  const worth = ({ light, weight }: ReachedLight): number => weight * (isKept(light.id) ? STAY_BONUS : 1);
  return new Set([...reached].sort((one, other) => worth(other) - worth(one)).slice(0, limit).map(({ light }) => light.id));
};

export { strongestIds };
