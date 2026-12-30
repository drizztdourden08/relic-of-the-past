/* @layer bridge-wasm @kind logic */
import { ENTRY_COUNT, WATER_CLASS, WATER_ROW_START } from './water-ground.constants';
import type { WaterColors, WaterKinds } from './water-ground.type';

const kindsOf = (colors: WaterColors, tones: WaterKinds['tones']): WaterKinds => {
  const classes = new Uint8Array(ENTRY_COUNT);
  for (const [color, kind] of colors) classes[WATER_ROW_START + color] = WATER_CLASS[kind];
  return { classes, tones };
};

export { kindsOf };
