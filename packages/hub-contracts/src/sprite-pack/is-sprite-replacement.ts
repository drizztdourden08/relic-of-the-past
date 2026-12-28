/* @layer shared-storage @kind logic */
import { isRecord } from '../validation/is-record';
import { isSpriteCredit } from './is-sprite-credit';
import {
  MAX_REPLACEMENT_CELLS, MAX_REPLACEMENT_PALETTES, SPRITE_COLOR_RE, SPRITE_PALETTE_COLORS, SPRITE_PART_KEY_RE, SPRITE_SHEET_RE,
  SPRITE_TARGET_RE,
} from './sprite-pack.constants';
import type { SpriteReplacement } from './sprite-pack.type';

const matches = (value: unknown, pattern: RegExp): boolean => typeof value === 'string' && pattern.test(value);

const isColorList = (value: unknown): boolean =>
  Array.isArray(value) && value.length === SPRITE_PALETTE_COLORS && value.every((color) => matches(color, SPRITE_COLOR_RE));

const isPaletteMap = (value: unknown): boolean => {
  if (!isRecord(value)) return false;
  const entries = Object.entries(value);
  return entries.length <= MAX_REPLACEMENT_PALETTES
    && entries.every(([key, colors]) => SPRITE_PART_KEY_RE.test(key) && isColorList(colors));
};

const isCellList = (value: unknown): boolean =>
  Array.isArray(value) && value.length <= MAX_REPLACEMENT_CELLS && value.every((cell) => matches(cell, SPRITE_PART_KEY_RE));

const isSpriteReplacement = (value: unknown): value is SpriteReplacement => {
  if (!isRecord(value)) return false;
  const { target, sheet, cells, palettes, credit } = value;
  const drawn = sheet === undefined ? Array.isArray(cells) && cells.length === 0 : matches(sheet, SPRITE_SHEET_RE);
  const credited = credit === undefined || isSpriteCredit(credit);
  return matches(target, SPRITE_TARGET_RE) && drawn && credited && isCellList(cells) && isPaletteMap(palettes);
};

export { isSpriteReplacement };
