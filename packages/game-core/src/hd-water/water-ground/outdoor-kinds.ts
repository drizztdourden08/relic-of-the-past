/* @layer bridge-wasm @kind logic */
import { ENTRY_COUNT, OUTDOOR_COLORS, OUTDOOR_FALLS, OUTDOOR_ROW, WATER_CLASS } from './water-ground.constants';
import type { WaterKinds } from './water-ground.type';

const outdoorKinds = (): WaterKinds => {
  const classes = new Uint8Array(ENTRY_COUNT);
  for (const [color, kind] of OUTDOOR_COLORS) classes[(OUTDOOR_ROW << 4) | color] = WATER_CLASS[kind];
  return { classes, falls: OUTDOOR_FALLS };
};

export { outdoorKinds };
