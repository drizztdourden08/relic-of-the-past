/* @layer bridge-wasm @kind logic */
import { RUBBLE } from './height-scene.constants';

const isRubble = (entries: Uint8Array, width: number, at: number): boolean => {
  if (!RUBBLE.ink.has(entries[at] ?? 0)) return false;
  let deep = 0;
  for (let up = 1; up < RUBBLE.below + RUBBLE.deep; up += 1) {
    deep = entries[at - up * width] === RUBBLE.hole ? deep + 1 : 0;
    if (deep === RUBBLE.deep) return true;
  }
  return false;
};

export { isRubble };
