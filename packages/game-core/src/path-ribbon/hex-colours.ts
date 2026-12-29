/* @layer bridge-wasm @kind logic */
import { FULL_BYTE, HEX_COLOUR, PALE_SHARE, RIBBON_COLOURS } from './path-ribbon.constants';
import type { RibbonRgb } from './path-ribbon.type';

const shareOf = (hex = '0'): number => parseInt(hex, 16) / FULL_BYTE;

const paler = (share: number): number => share + (1 - share) * PALE_SHARE;

const hexColours = (hex: string): readonly [deep: RibbonRgb, pale: RibbonRgb] => {
  const found = HEX_COLOUR.exec(hex);
  if (!found) return RIBBON_COLOURS.gold;
  const [, red, green, blue] = found;
  const deep: RibbonRgb = [shareOf(red), shareOf(green), shareOf(blue)];
  return [deep, [paler(deep[0]), paler(deep[1]), paler(deep[2])]];
};

export { hexColours };
