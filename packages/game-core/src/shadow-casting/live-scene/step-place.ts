/* @layer bridge-wasm @kind logic */
import { HURRY_MS, REBUILD_MS } from './live-scene.constants';
import type { ComingPlace } from './live-scene.type';

const patienceOf = (isHurry: boolean, isRebuilt: boolean): number => {
  if (isHurry) return HURRY_MS;
  return isRebuilt ? REBUILD_MS : 0;
};

const stepPlace = (coming: ComingPlace, { isHurry, isRebuilt }: { isHurry: boolean; isRebuilt: boolean }): void => {
  const from = performance.now(), patience = patienceOf(isHurry, isRebuilt);
  do coming.scene = coming.next(); while (!coming.scene && performance.now() - from < patience);
};

export { stepPlace };
