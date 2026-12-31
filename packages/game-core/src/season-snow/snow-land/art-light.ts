/* @layer bridge-wasm @kind logic */
import { GRASS_INK, LIGHT_SHARES } from './snow-land.constants';
import { valueAt } from './value-at';

const lightOfColor = (color: number): number => {
  const { red, green, blue, full } = LIGHT_SHARES;
  return ((color & full) * red + ((color >> 5) & full) * green + ((color >> 10) & full) * blue) / full;
};

const artLight = (entries: Uint8Array, palette: Uint16Array): Float32Array => {
  const lights = Float32Array.from(palette, lightOfColor);
  return Float32Array.from(entries, (entry) => valueAt(lights, entry === 0 ? GRASS_INK : entry));
};

export { artLight };
