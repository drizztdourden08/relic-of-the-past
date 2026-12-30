/* @layer bridge-wasm @kind logic */
import { likeWater } from './like-water';
import { ENTRY_COUNT, OUTDOOR_LOOK, ROOM_LOOK, WATER_CLASS, WATER_ROW_START } from './water-ground.constants';
import type { WaterKinds } from './water-ground.type';

const kindsOf = (where: 'outdoors' | 'room', palette: Uint16Array): WaterKinds => {
  const { colors, tones } = where === 'room' ? ROOM_LOOK : OUTDOOR_LOOK;
  const classes = new Uint8Array(ENTRY_COUNT);
  for (const [color, kind] of colors) classes[WATER_ROW_START + color] = WATER_CLASS[kind];
  return { classes: likeWater(classes, palette), tones };
};

export { kindsOf };
