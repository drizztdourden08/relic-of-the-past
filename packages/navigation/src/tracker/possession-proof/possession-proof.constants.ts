/* @layer bridge-wasm @kind constants */
import type { CheckId } from '@rotp/game-data';

const INDOORS_RAM = 0x1b;
const ROOM_RAM = 0xa0;
const AREA_RAM = 0x40a;
const FIRST_SPECIAL_AREA = 0x80;
const WORLD_SCREENS = 0x40;
const SCREENS_PER_ROW = 8;

const OUTDOOR_AREA_OF: Readonly<Partial<Record<CheckId, number>>> = {
  'check-070': 0x03,
  'check-077': 0x4f,
  'check-078': 0x6a,
  'check-080': 0x30,
};

export { AREA_RAM, FIRST_SPECIAL_AREA, OUTDOOR_AREA_OF, INDOORS_RAM, ROOM_RAM, SCREENS_PER_ROW, WORLD_SCREENS };
