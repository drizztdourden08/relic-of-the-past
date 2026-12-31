/* @layer bridge-wasm @kind logic */
import { GROUND_INKS, INK, SHADE_INKS } from './ground-kinds.constants';
import type { PaletteFacts } from './ground-kinds.type';

const paletteFacts = (palette: Uint16Array): PaletteFacts => {
  const grass = palette[INK.grass];
  const shades = new Set([INK.edge, INK.blade, INK.leafDark].map((ink) => palette[ink]));
  const isShade = (color: number | undefined, ink: number): boolean => ink > 0 && color !== grass && (SHADE_INKS.has(ink) || shades.has(color));
  const inks = Array.from({ length: GROUND_INKS }, (_, ink) => palette[ink]);
  return {
    isGrass: Uint8Array.from(inks, (color) => (color === grass ? 1 : 0)),
    isShade: Uint8Array.from(inks, (color, ink) => (isShade(color, ink) ? 1 : 0)),
  };
};

export { paletteFacts };
