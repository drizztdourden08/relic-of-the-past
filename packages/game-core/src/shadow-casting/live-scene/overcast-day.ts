/* @layer bridge-wasm @kind logic */
import type { RoomDay } from '../renderer/renderer.type';
import { OVERCAST_STEPS } from './live-scene.constants';
import { mixedColor } from './mixed-color';

const overcastDay = (clear: RoomDay, grey: RoomDay, gloom: number): RoomDay => {
  const share = Math.round(gloom * OVERCAST_STEPS) / OVERCAST_STEPS;
  if (share <= 0) return clear;
  return {
    ...clear, sun: mixedColor(clear.sun, grey.sun, share), sky: mixedColor(clear.sky, grey.sky, share), pane: mixedColor(clear.pane, grey.pane, share),
    door: mixedColor(clear.door, grey.door, share),
  };
};

export { overcastDay };
