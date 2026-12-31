/* @layer bridge-wasm @kind logic */
import { DRY_INK } from '../ground-surfaces';
import { GROUND_INKS, INK, SHADE_INKS } from './ground-kinds.constants';
import type { PaletteFacts } from './ground-kinds.type';

const paletteFacts = (palette: Uint16Array, hasDry: boolean): PaletteFacts => {
  const grass = palette[INK.grass], dry = hasDry ? palette[DRY_INK.grass] : null;
  const shades = new Set([INK.edge, INK.blade, INK.leafDark].map((ink) => palette[ink]));
  const isShade = (color: number | undefined, ink: number): boolean => ink > 0 && color !== undefined && color !== grass && color !== dry && (SHADE_INKS.has(ink) || shades.has(color));
  const inks = Array.from({ length: GROUND_INKS }, (_, ink) => palette[ink]);
  return {
    hasDry,
    isDry: Uint8Array.from(inks, (color, ink) => (hasDry && (color === dry || ink === DRY_INK.edge) ? 1 : 0)),
    isGrass: Uint8Array.from(inks, (color) => (color === grass || color === dry ? 1 : 0)),
    isShade: Uint8Array.from(inks, (color, ink) => (isShade(color, ink) ? 1 : 0)),
  };
};

export { paletteFacts };
