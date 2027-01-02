/* @layer bridge-wasm @kind logic */
import { CHANNEL_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { CHANNEL_SHIFTS, FORGE_COLORS, WATER_ROW_START } from './water-ground.constants';

const isFiery = (palette: Uint16Array): boolean => FORGE_COLORS.every((color) => {
  const [red = 0, green = 0, blue = 0] = CHANNEL_SHIFTS.map((shift) => ((palette[WATER_ROW_START + color] ?? 0) >> shift) & CHANNEL_MASK);
  return red > green && red > blue;
});

export { isFiery };
