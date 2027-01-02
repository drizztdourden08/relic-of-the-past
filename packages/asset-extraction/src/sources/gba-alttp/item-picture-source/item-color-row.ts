/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  FIRST_MENU_ROW, HUD_COLOR_GROUPS, HUD_GROUP_COLORS, HUD_GROUP_STRIDE, MENU_COLOR_ROWS, ROW_COLORS,
} from './item-picture-source.constants';

const colorAddress = (row: number, color: number): number => {
  if (row >= FIRST_MENU_ROW) return MENU_COLOR_ROWS + ((row - FIRST_MENU_ROW) * ROW_COLORS + color) * 2;
  const group = row * (ROW_COLORS / HUD_GROUP_COLORS) + Math.floor(color / HUD_GROUP_COLORS);
  return HUD_COLOR_GROUPS + group * HUD_GROUP_STRIDE + (color % HUD_GROUP_COLORS) * 2;
};

const itemColorRow = (rom: GbaRomReader, row: number): number[] =>
  Array.from({ length: ROW_COLORS }, (_, color) => (color === 0 ? 0 : rom.romWord(colorAddress(row, color))));

export { itemColorRow };
