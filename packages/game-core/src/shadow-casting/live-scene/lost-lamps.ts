/* @layer bridge-wasm @kind logic */
import type { LightScene, SceneLamp } from '../height-scene';

const lostLamps = (before: LightScene | null, now: LightScene): SceneLamp[] => {
  const left = new Set(now.lamps.map(({ x, y }) => `${String(x)},${String(y)}`));
  return (before?.lamps ?? []).filter(({ x, y, isFire }) => isFire && !left.has(`${String(x)},${String(y)}`));
};

export { lostLamps };
